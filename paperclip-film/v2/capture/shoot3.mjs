import { chromium } from 'playwright';
const b = await chromium.launch(); const ctx = await b.newContext({ viewport:{width:1920,height:1080}, deviceScaleFactor:2, colorScheme:'dark' }); const p = await ctx.newPage();
await p.goto('http://localhost:3100/QLD/approvals/all',{waitUntil:'networkidle'}); await p.waitForTimeout(1200); await p.screenshot({path:'../assets/screens/approvals-all.png'}); console.log(p.url()); await b.close();
