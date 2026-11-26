import { chromium } from 'playwright';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport:{width:1920,height:1080}, deviceScaleFactor:2, colorScheme:'dark' });
const p = await ctx.newPage();
const shots = [['dashboard','/QLD/dashboard'],['issues','/QLD/issues'],['qld-10','/QLD/issues/QLD-10'],['qld-29','/QLD/issues/QLD-29'],['qld-48','/QLD/issues/QLD-48'],['budgets','/QLD/activity/budgets'],['approvals-all','/QLD/approvals/all']];
for (const [n,u] of shots) {
  await p.goto('http://localhost:3100'+u,{waitUntil:'networkidle'}); await p.waitForTimeout(1200);
  const hidden = await p.evaluate(()=>{
    const out=[]; const all=[...document.querySelectorAll('body *')];
    for (const el of all) {
      const own=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ');
      if (/\b(are|is) paused\b/i.test(own)) {
        let box=el; for (let i=0;i<5&&box.parentElement;i++){ const cs=getComputedStyle(box); if (parseFloat(cs.borderTopWidth)>0 && cs.borderStyle!=='none') break; box=box.parentElement; }
        box.style.visibility='hidden'; out.push(own.trim().slice(0,60));
      }
      if (/^\s*\d+ running, \d+ paused/i.test(own)) { el.style.visibility='hidden'; out.push(own.trim()); }
    }
    return out; });
  await p.screenshot({path:`../assets/screens/${n}.png`}); console.log(n, JSON.stringify(hidden));
}
await b.close();
