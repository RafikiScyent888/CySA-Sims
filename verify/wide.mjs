// wide.mjs SITE PAGE...: at phone width (390), the elements that reach past the right edge (the outermost of each overflowing branch)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const [ROOT, ...PAGES] = process.argv.slice(2);
const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html'; fs.readFile(path.join(ROOT, rel), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': rel.endsWith('.html') ? 'text/html' : rel.endsWith('.js') ? 'text/javascript' : rel.endsWith('.css') ? 'text/css' : 'application/octet-stream' }); r.end(e ? '' : b); }); }).listen(0);
const pw = await import('/opt/node22/lib/node_modules/playwright/index.mjs'); const { chromium } = pw.default || pw;
const B = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--headless=new', '--no-sandbox'] });
for (const P of PAGES) { const p = await B.newPage({ viewport: { width: 390, height: 844 } }); await p.goto('http://127.0.0.1:' + srv.address().port + '/' + P.split('/').map(encodeURIComponent).join('/')); await p.waitForTimeout(400);
  const r = await p.evaluate(() => { const W = document.documentElement.clientWidth; const out = [];
    const lab = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
    for (const e of document.querySelectorAll('body *')) { const b = e.getBoundingClientRect(); if (b.right <= W + 1 || b.width === 0) continue; const s = getComputedStyle(e); if (s.position === 'fixed') continue;
      let a = e.parentElement, scrolls = false; while (a && a !== document.body) { const t = getComputedStyle(a); if (/(auto|scroll|hidden|clip)/.test(t.overflowX)) { scrolls = true; break; } a = a.parentElement; }
      if (scrolls) continue; const par = e.parentElement.getBoundingClientRect(); if (par.right > W + 1 && e.parentElement !== document.body) continue;
      out.push(`${lab(e)} right ${Math.round(b.right)} width ${Math.round(b.width)} (${s.display}${s.minWidth !== 'auto' && s.minWidth !== '0px' ? ' min-width ' + s.minWidth : ''}${/px/.test(s.width) ? '' : ''}) "${(e.innerText || '').trim().slice(0, 30).replace(/\s+/g, ' ')}"`); }
    return { sw: document.documentElement.scrollWidth - W, out: out.slice(0, 8) }; });
  console.log(`== ${P}: +${r.sw}px`); r.out.forEach(l => console.log('   ' + l)); await p.close(); }
await B.close(); srv.close();
