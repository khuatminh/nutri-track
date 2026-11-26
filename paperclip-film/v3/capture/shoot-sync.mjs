// Hồi Sync (thêm 19/11/2026): chụp task QLD-77, task tạo trên Jira có nhãn agent:ceo và được plugin giao cho CEO,
// cùng danh sách task của project "Sync Test". Không ẩn gì; ghi bounding box vài nhãn cho khung highlight.
import { chromium } from 'playwright';
import fs from 'fs';
const OUT = new URL('../assets/screens/', import.meta.url).pathname;
const shots = [['qld-77', '/QLD/issues/QLD-77'], ['sync-test', '/QLD/projects/df42b440-6b53-4bc3-8739-395c03c1d40f/issues']];
const MEASURE = () => { const r = {};
  for (const el of document.querySelectorAll('body *')) {
    const own = [...el.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent).join(' ').trim();
    if (!own || own.length > 70) continue;
    const q = el.getBoundingClientRect(); if (!q.width || q.y < 0) continue;
    if (!r[own]) r[own] = [Math.round(q.x), Math.round(q.y), Math.round(q.width), Math.round(q.height)];
  }
  return r; };
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2, colorScheme: 'dark' })).newPage();
const rects = {};
for (const [n, u] of shots) {
  await p.goto('http://localhost:3100' + u, { waitUntil: 'networkidle' }).catch(() => {});
  await p.waitForTimeout(1500);
  rects[n] = await p.evaluate(MEASURE);
  await p.screenshot({ path: `${OUT}${n}.png` });
  console.log(n, p.url().replace('http://localhost:3100', ''));
}
fs.writeFileSync(OUT + 'rects-sync.json', JSON.stringify({ capturedAt: new Date().toISOString(), rects }));
await b.close();
