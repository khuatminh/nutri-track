// Records sim3d for act 6. The proxy MUST run with DRYRUN=1 so the drag & drop writes nothing to Paperclip.
// Unlike v2 the "Phát lại lịch sử" pill, the date line and the mode toggle stay visible: replay is labelled as replay.
import { chromium } from 'playwright';
import fs from 'fs';
const b = await chromium.launch({ args:['--use-gl=angle','--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport:{width:1920,height:1080}, recordVideo:{dir:'raw', size:{width:1920,height:1080}} });
const p = await ctx.newPage(); const T0=Date.now(); const marks={}; const mark=n=>marks[n]=+((Date.now()-T0)/1000).toFixed(2);
await p.goto('http://localhost:8799/', {waitUntil:'load'});
await p.addStyleTag({content:'#hint{visibility:hidden!important}'});
await p.waitForFunction(()=>window.__sim?.DATA?.ok && window.__sim.DATA.runs.length, null, {timeout:30000});
await p.waitForTimeout(2000);
// Busiest real moment of the run history.
const peak = await p.evaluate(()=>{ const s=window.__sim; s.setMode('replay');
  const T=x=>new Date(x).getTime(); const rs=s.DATA.runs.filter(r=>r.startedAt);
  let best={t:0,n:0}; for(const r of rs){ const t=T(r.startedAt)+20000; const n=rs.filter(q=>T(q.startedAt)<=t&&(!q.finishedAt||T(q.finishedAt)>t)).length; if(n>best.n) best={t,n}; }
  const R=s.replay; R.vt=best.t-60000; R.speed=8; return {...best,t0:R.t0,t1:R.t1}; });
console.log('peak',peak,new Date(peak.t).toString());
await p.waitForTimeout(4500);
mark('iso'); await p.evaluate(()=>{ const c=window.__sim.controls; c.autoRotate=true; c.autoRotateSpeed=1.0; }); await p.waitForTimeout(9000);
await p.evaluate(()=>{ window.__sim.controls.autoRotate=false; });
mark('tour'); await p.click('#tour'); await p.waitForTimeout(13000); await p.click('#tour');
await p.click('[data-cam="iso"]'); await p.waitForTimeout(2000);
// Day → night in Auto: the replay clock runs through a real afternoon/evening at high speed, so the sky follows run timestamps.
const dusk = await p.evaluate(()=>{ const R=window.__sim.replay; const d=new Date(peak_t()); d.setHours(15,30,0,0); const v=Math.max(R.t0,d.getTime()); R.vt=v; R.speed=2400; return new Date(v).toString(); function peak_t(){return R.t0+ (R.t1-R.t0)*0.1;} });
console.log('dusk from',dusk);
mark('dusk'); await p.waitForTimeout(9000);
const atEnd = await p.evaluate(()=>{ const R=window.__sim.replay; if(!R) return null; const out=new Date(R.vt).toString(); R.vt=peak_t(); R.speed=8; return out; function peak_t(){return R.t0+(R.t1-R.t0)*0.55;} });
console.log('dusk to',atEnd); mark('duskEnd');
await p.click('[data-cam="iso"]'); await p.waitForTimeout(1000);
// Zoom on engineering, then a dry-run drag of the first issue onto an agent.
await p.evaluate(()=>{ const s=window.__sim; const zz=[...Object.values(s.ZONES)].find(z=>/Kỹ thuật/.test(z.name||z.label||'')); if(zz) s.selectZone(zz); });
await p.waitForTimeout(4500);
const tries=[];
for (const off of [0.9,0.6,1.2,0.3]) { await p.evaluate(o=>window.__OFF=o, off); const cc = await p.evaluate(()=>{ const s=window.__sim; const out=[]; s.agents.forEach(e=>{ if(!e.root.visible) return; const v=e.root.position.clone(); v.y+=window.__OFF; v.project(s.camera); const x=(v.x+1)/2*innerWidth, y=(1-v.y)/2*innerHeight; if(x>450&&x<1650&&y>150&&y<1000) out.push({x,y,d:Math.hypot(x-innerWidth*0.55,y-innerHeight*0.5),name:e.data.name}); }); return out.sort((a,b)=>a.d-b.d); }); tries.push(...cc.slice(0,2)); }
let tgt=null;
for (const c of tries) {
  mark('drag'); await p.dragAndDrop('#isslist .iss', '#stage canvas', { targetPosition:{x:c.x,y:c.y}, steps:25 }).catch(()=>{});
  await p.waitForTimeout(900);
  const btn = p.locator('#c-ok');
  if (await btn.count() && await btn.first().isVisible()) { tgt=c; mark('modal'); await p.waitForTimeout(1200); await btn.first().click(); mark('confirm'); console.log('confirmed',c.name); break; }
  console.log('miss',c.name);
}
await p.waitForTimeout(3000);
// History scrub, full range, label visible.
await p.click('[data-cam="iso"]'); await p.waitForTimeout(1200);
mark('history'); await p.evaluate(()=>{ const s=window.__sim; s.setMode('live'); s.setMode('replay'); s.replay.speed=(s.replay.t1-s.replay.t0)/12000; }); await p.waitForTimeout(9000);
mark('end');
fs.writeFileSync('../assets/sim3d/marks.json', JSON.stringify({marks,tgt,peak},null,1));
await ctx.close(); await b.close(); console.log(marks);
