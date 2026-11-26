import { chromium } from 'playwright';
import fs from 'fs';
const b = await chromium.launch({ args:['--use-gl=angle','--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport:{width:1920,height:1080}, recordVideo:{dir:'raw', size:{width:1920,height:1080}} });
const p = await ctx.newPage(); const T0=Date.now(); const marks={}; const mark=n=>marks[n]=+((Date.now()-T0)/1000).toFixed(2);
await p.goto('http://localhost:8799/', {waitUntil:'load'});
await p.addStyleTag({content:'#conn,#hint,#date{visibility:hidden!important}'});
await p.waitForFunction(()=>window.__sim?.DATA?.ok && window.__sim.DATA.runs.length, null, {timeout:30000});
await p.waitForTimeout(2000);
const peak = await p.evaluate(()=>{ const s=window.__sim; s.setMode('replay');
  const T=x=>new Date(x).getTime(); const rs=s.DATA.runs.filter(r=>r.startedAt);
  let best={t:0,n:0}; for(const r of rs){ const t=T(r.startedAt)+20000; const n=rs.filter(q=>T(q.startedAt)<=t&&(!q.finishedAt||T(q.finishedAt)>t)).length; if(n>best.n) best={t,n}; }
  const R=s.replay; R.vt=best.t-60000; R.speed=8;
  document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode==='live'));
  return best; });
console.log('peak',peak, new Date(peak.t).toISOString());
await p.waitForTimeout(4500);
mark('iso'); await p.evaluate(()=>{ const c=window.__sim.controls; c.autoRotate=true; c.autoRotateSpeed=1.0; }); await p.waitForTimeout(10000);
await p.evaluate(()=>{ window.__sim.controls.autoRotate=false; });
mark('tour'); await p.click('#tour'); await p.waitForTimeout(13000); await p.click('#tour');
await p.click('[data-cam="iso"]'); await p.waitForTimeout(2000);
// zoom into engineering zone
const z = await p.evaluate(()=>{ const s=window.__sim; const zz=[...Object.values(s.ZONES)].find(z=>/Kỹ thuật/.test(z.name||z.label||'')); if(zz) s.selectZone(zz); return !!zz; });
await p.waitForTimeout(4500);
const cands = await p.evaluate(()=>{ const s=window.__sim; const out=[];
  s.agents.forEach(e=>{ if(!e.root.visible) return; const v=e.root.position.clone(); v.y+=window.__OFF||0.5; v.project(s.camera); const x=(v.x+1)/2*innerWidth, y=(1-v.y)/2*innerHeight;
    if(x>450&&x<1650&&y>150&&y<1000) out.push({x,y,d:Math.hypot(x-innerWidth*0.55,y-innerHeight*0.5),name:e.data.name}); }); return out.sort((a,b)=>a.d-b.d); });
let tgt=null;
const tries=[]; for (const off of [0.9,0.6,1.2,0.3]) { const cs=await p.evaluate((o)=>{window.__OFF=o; return null;},off); }
for (const off of [0.9,0.6,1.2,0.3]) { await p.evaluate(o=>window.__OFF=o, off); const cc = await p.evaluate(()=>{ const s=window.__sim; const out=[]; s.agents.forEach(e=>{ if(!e.root.visible) return; const v=e.root.position.clone(); v.y+=window.__OFF; v.project(s.camera); const x=(v.x+1)/2*innerWidth, y=(1-v.y)/2*innerHeight; if(x>450&&x<1650&&y>150&&y<1000) out.push({x,y,d:Math.hypot(x-innerWidth*0.55,y-innerHeight*0.5),name:e.data.name}); }); return out.sort((a,b)=>a.d-b.d); }); tries.push(...cc.slice(0,2)); }
for (const c of tries) {
  mark('drag'); await p.dragAndDrop('#isslist .iss', '#stage canvas', { targetPosition:{x:c.x,y:c.y}, steps:25 }).catch(()=>{});
  await p.waitForTimeout(900);
  const btn = p.locator('#c-ok');
  if (await btn.count() && await btn.first().isVisible()) { tgt=c; mark('modal'); await p.waitForTimeout(1200); await btn.first().click(); console.log('confirmed',c.name); break; }
  console.log('miss',c.name);
}
await p.waitForTimeout(3500); mark('end');
fs.writeFileSync('../assets/sim3d/marks.json', JSON.stringify({marks,tgt,peak},null,1));
await ctx.close(); await b.close(); console.log(marks);
