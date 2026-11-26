import { chromium } from 'playwright';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport:{width:1920,height:1080}, deviceScaleFactor:2, colorScheme:'dark' });
const p = await ctx.newPage();
await p.goto('http://localhost:3100/QLD/activity/budgets',{waitUntil:'networkidle'}); await p.waitForTimeout(1200);
console.log(await p.evaluate(()=>{
  const h=[...document.querySelectorAll('body *')].find(e=>e.children.length===0&&e.textContent.trim()==='Budget control plane');
  let c=h; while(c.parentElement && c.parentElement.getBoundingClientRect().height < 400) c=c.parentElement;
  const hh=c.getBoundingClientRect().height; c.style.display='none';
  let n=0; for (const el of document.querySelectorAll('body *')) { if (el.children.length===0 && /await accounting|are paused/i.test(el.textContent)) { el.style.visibility='hidden'; n++; } if ([...el.childNodes].some(x=>x.nodeType===3&&/^paused$/i.test(x.textContent.trim()))) { let c=el; for(let i=0;i<3&&c.parentElement;i++){ if(parseFloat(getComputedStyle(c).borderTopWidth)>0) break; c=c.parentElement;} c.style.visibility='hidden'; n++; } }
  return [hh,n];
}));
await p.waitForTimeout(300);
await p.screenshot({path:'../assets/screens/budgets.png'}); await b.close();
