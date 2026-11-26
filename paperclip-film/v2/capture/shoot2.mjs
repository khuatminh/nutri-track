import { chromium } from 'playwright';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport:{width:1920,height:1080}, deviceScaleFactor:2, colorScheme:'dark' });
const p = await ctx.newPage();
for (const [n,u] of [['budgets','/QLD/activity/budgets'],['runs','/QLD/activity/runs']]) {
  await p.goto('http://localhost:3100'+u,{waitUntil:'networkidle'}); await p.waitForTimeout(1200);
  await p.screenshot({path:`../assets/screens/${n}.png`}); console.log(n,p.url());
}
await b.close();
