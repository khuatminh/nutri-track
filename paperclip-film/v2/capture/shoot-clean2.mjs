import { chromium } from 'playwright';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport:{width:1920,height:1080}, deviceScaleFactor:2, colorScheme:'dark' });
const p = await ctx.newPage();
const card = (txt)=>`(()=>{ const el=[...document.querySelectorAll('body *')].find(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()===${JSON.stringify(txt)})); if(!el) return null; let c=el; for(let i=0;i<6&&c.parentElement;i++){ const cs=getComputedStyle(c); if(parseFloat(cs.borderTopWidth)>0&&cs.borderStyle!=='none') break; c=c.parentElement;} const r=c.getBoundingClientRect(); return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]; })()`;
const hideText = (re, mode) => `(()=>{ let n=0; for (const el of document.querySelectorAll('body *')) { const own=[...el.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join(' '); if (new RegExp(${JSON.stringify(re)},'i').test(own)) { let box=el; for (let i=0;i<5&&box.parentElement;i++){ const cs=getComputedStyle(box); if (parseFloat(cs.borderTopWidth)>0 && cs.borderStyle!=='none') break; box=box.parentElement; } box.style.display=${JSON.stringify(mode)}==='none'?'none':box.style.display; if(${JSON.stringify(mode)}!=='none') box.style.visibility='hidden'; n++; } } return n; })()`;
// dashboard
await p.goto('http://localhost:3100/QLD/dashboard',{waitUntil:'networkidle'}); await p.waitForTimeout(1200);
console.log('banner', await p.evaluate(hideText('are paused','none')));
console.log('sub', await p.evaluate(`(()=>{let n=0; for(const el of document.querySelectorAll('body *')){ if(el.children.length===0 && /\\d+ running, \\d+ paused/i.test(el.parentElement?.textContent||'') && /running|paused|errors|,/.test(el.textContent)){} } const t=[...document.querySelectorAll('body *')].filter(e=>/^\\s*0 running, 19 paused, 0 errors\\s*$/.test(e.textContent)); t.forEach(e=>{e.style.visibility='hidden';n++}); return n;})()`));
await p.waitForTimeout(300);
console.log('dash agents', await p.evaluate(card('Agents Enabled')), 'spend', await p.evaluate(card('Month Spend')), 'routines', await p.evaluate(`(()=>{const e=[...document.querySelectorAll('a')].find(a=>a.textContent.trim()==='Routines'); const r=e.getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round);})()`), 'board', await p.evaluate(`(()=>{const e=[...document.querySelectorAll('body *')].filter(a=>a.children.length===0&&a.textContent.trim()==='Board').pop(); const r=e.parentElement.getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round);})()`));
await p.screenshot({path:'../assets/screens/dashboard.png'});
// budgets
await p.goto('http://localhost:3100/QLD/activity/budgets',{waitUntil:'networkidle'}); await p.waitForTimeout(1200);
console.log('plane', await p.evaluate(`(()=>{const h=[...document.querySelectorAll('body *')].find(e=>e.children.length===0&&e.textContent.trim()==='Budget control plane'); let c=h; for(let i=0;i<6;i++){ c=c.parentElement; if(c.getBoundingClientRect().height>150) break;} c.style.display='none'; return c.getBoundingClientRect().height;})()`));
console.log('red', await p.evaluate(hideText('await accounting','hidden')));
await p.waitForTimeout(300);
console.log('org', await p.evaluate(card('QLDA Agent Co.')), 'budgetbox', await p.evaluate(card('$300.00')));
await p.screenshot({path:'../assets/screens/budgets.png'});
await b.close();
