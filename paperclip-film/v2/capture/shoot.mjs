import { chromium } from 'playwright';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport:{width:1920,height:1080}, deviceScaleFactor:2, colorScheme:'dark' });
const p = await ctx.newPage();
const shots = [
 ['dashboard','/QLD/dashboard'],['agents','/QLD/agents/all'],['agent-ceo','/QLD/agents/ceo'],
 ['org','/QLD/org'],['issues','/QLD/issues'],['qld-1','/QLD/issues/QLD-1'],['qld-10','/QLD/issues/QLD-10'],
 ['qld-29','/QLD/issues/QLD-29'],['qld-48','/QLD/issues/QLD-48'],['qld-23','/QLD/issues/QLD-23'],
 ['costs','/QLD/costs'],['approvals','/QLD/approvals'],['routines','/QLD/routines'],['live','/QLD/dashboard/live'],['activity','/QLD/activity'],
];
for (const [n,u] of shots) {
  try { await p.goto('http://localhost:3100'+u,{waitUntil:'networkidle',timeout:20000}); await p.waitForTimeout(1200);
    await p.screenshot({path:`../assets/screens/${n}.png`}); console.log('ok',n,p.url()); } catch(e){ console.log('fail',n,e.message.slice(0,80)); }
}
await b.close();
