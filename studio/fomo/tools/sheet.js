// Two readable stills of EVERY shot (30 % and 85 %):  node tools/sheet.js PAGEDIR OUTDIR
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const [dir, out] = process.argv.slice(2); const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => { console.log('PAGE ERROR', String(e).slice(0, 400)); process.exitCode = 1; });
  await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await p.waitForTimeout(1500);
  const T = await p.evaluate(() => window.SHOT_TIMES), D = await p.evaluate(() => Number(document.getElementById('root').dataset.duration));
  if (!T) { console.log('scene did not start'); process.exit(1); }
  T.forEach((t, i) => { if (i && t <= T[i - 1]) console.log('SHOT ORDER WRONG at', i, t); });
  fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  for (let i = 0; i < T.length; i++) for (const k of [.3, .85]) { const t = T[i] + ((T[i + 1] ?? D) - T[i]) * k; await p.evaluate((q) => window.dispatchEvent(new CustomEvent('hf-seek', { detail: { time: q } })), t); await p.screenshot({ path: path.join(out, `t_${t.toFixed(2).padStart(6, '0')}.png`) }); }
  console.log(T.length, 'shots'); await b.close(); srv.close();
});
