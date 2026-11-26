// Screens for the v3 film, shot from the live Paperclip UI at localhost:3100.
// As in v2 (and per QLD-59) "paused" banners/labels are hidden with CSS at capture time; every hide is logged.
// Also dumps the bounding boxes of QLD rows and key labels to ../assets/screens/rects.json for the highlight overlays.
import { chromium } from 'playwright';
import fs from 'fs';
const OUT = new URL('../assets/screens/', import.meta.url).pathname;
const shots = [
  ['dashboard','/QLD/dashboard'],['agents','/QLD/agents/all'],['org','/QLD/org'],['issues','/QLD/issues'],
  ['budgets','/QLD/activity/budgets'],['costs','/QLD/costs'],['approvals-all','/QLD/approvals/all'],
  ...[1,2,3,5,10,11,12,20,23,29,32,39,40,48,50,52,53,54,55,57,59].map(n=>[`qld-${n}`,`/QLD/issues/QLD-${n}`]),
];
const TOP = new Set(['qld-1','qld-23','qld-29','qld-48','qld-52','qld-53','qld-57','qld-59']);
const HIDE = () => { const out=[];
  for (const el of document.querySelectorAll('body *')) {
    const own=[...el.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join(' ').trim();
    const full=el.textContent.trim();
    if (/^\d+ running, \d+ paused/i.test(full) && full.length<60) { el.style.visibility='hidden'; out.push(full); continue; }
    if (!own) continue;
    if (own==='Budget control plane') { let c=el; while(c.parentElement&&c.parentElement.getBoundingClientRect().height<400) c=c.parentElement; c.style.display='none'; out.push(own); continue; }
    if (/\b(are|is) paused\b/i.test(full) && full.length<140) { let box=el; for(let i=0;i<4&&box.parentElement&&box.parentElement.textContent.trim().length<140;i++) box=box.parentElement; box.style.visibility='hidden'; out.push(full.slice(0,70)); continue; }
    if (/await accounting/i.test(own)) { el.parentElement.style.visibility='hidden'; out.push(own.slice(0,70)); continue; }
    if (/^paused$/i.test(own)) { let c=el; if(c.parentElement&&c.parentElement.textContent.trim().toLowerCase()==='paused') c=c.parentElement; c.style.visibility='hidden'; out.push(own); }
  }
  return out; };
const MEASURE = () => { const r={}; const box=e=>{const q=e.getBoundingClientRect(); return [Math.round(q.x),Math.round(q.y),Math.round(q.width),Math.round(q.height)];};
  for (const el of document.querySelectorAll('body *')) {
    const own=[...el.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join(' ').trim();
    if (!own || own.length>60) continue;
    const q=el.getBoundingClientRect(); if(!q.width||q.y<0) continue;
    if (/^QLD-\d+$/.test(own)) { if(r[own]) continue; const row=el.closest('a,tr,li,[role=row]')||el; r[own]=box(row); r['id:'+own]=box(el); }
    else if (['Agents Enabled','Tasks In Progress','Month Spend','Pending Approvals','Board','Routines','Budgets','QLDA Agent Co.','$300.00','Approved','Blocked','Done','In Review','In Progress'].includes(own) && !r[own]) r[own]=box(el);
  }
  return r; };
const b = await chromium.launch();
const ctx = await b.newContext({ viewport:{width:1920,height:1080}, deviceScaleFactor:2, colorScheme:'dark' });
const p = await ctx.newPage();
const rects = {}, hiddenLog = {};
for (const [n,u] of shots) {
  await p.goto('http://localhost:3100'+u,{waitUntil:'networkidle'}).catch(()=>{});
  await p.waitForTimeout(1200);
  hiddenLog[n] = await p.evaluate(HIDE);
  await p.waitForTimeout(300);
  rects[n] = await p.evaluate(MEASURE);
  await p.screenshot({path:`${OUT}${n}.png`});
  if (TOP.has(n)) { await p.evaluate(()=>{ for (const e of document.querySelectorAll('*')) if (e.scrollHeight>e.clientHeight+20 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)) e.scrollTop=0; }); await p.waitForTimeout(500); rects[n+'-top']=await p.evaluate(MEASURE); await p.screenshot({path:`${OUT}${n}-top.png`}); }
  console.log(n, p.url().replace('http://localhost:3100',''), Object.keys(rects[n]).length, hiddenLog[n].length);
}
// The whole task list on one tall page: every QLD row is measurable.
await p.setViewportSize({width:1920,height:3400});
await p.goto('http://localhost:3100/QLD/issues',{waitUntil:'networkidle'}); await p.waitForTimeout(1500);
hiddenLog['issues-tall']=await p.evaluate(HIDE); rects['issues-tall']=await p.evaluate(MEASURE);
await p.screenshot({path:`${OUT}issues-tall.png`});
fs.writeFileSync(OUT+'rects.json', JSON.stringify(rects));
fs.writeFileSync(OUT+'hidden-log.json', JSON.stringify({capturedAt:new Date().toISOString(),hiddenLog},null,1));
await b.close();
