import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1920,height:1080}, deviceScaleFactor:1 });
await p.goto('http://localhost:3100/', {waitUntil:'networkidle'}); console.log('URL', p.url());
const links = await p.$$eval('a[href]', as => [...new Set(as.map(a=>a.getAttribute('href')))]);
console.log(links.join('\n')); await b.close();
