// Render a three.js reel page (artemnovitckii kit style: renderAt(t) via the 'hf-seek' event) to frames / MP4.
//   node render3d.js <dir with index.html> <duration s> <out.mp4> [--snap 1,2.5,4] [--fps 30] [--audio a.wav]
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const [dir, durS, out] = process.argv.slice(2);
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const fps = Number(arg('--fps', 30)), snap = arg('--snap'), audio = arg('--audio');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f.endsWith('/') ? f + 'index.html' : f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
(async () => {
  await new Promise((ok) => srv.listen(0, ok));
  const port = srv.address().port;
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errs = []; page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(`http://127.0.0.1:${port}/index.html`);
  await page.waitForFunction(() => document.fonts && document.fonts.status === 'loaded', null, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(800);
  if (errs.length) console.error('page errors:', errs.slice(0, 5).join('\n'));
  const seek = (t) => page.evaluate((tt) => { window.dispatchEvent(new CustomEvent('hf-seek', { detail: { time: tt } })); }, t);
  if (snap) {
    fs.mkdirSync(out, { recursive: true });
    for (const t of snap.split(',').map(Number)) { await seek(t); await page.screenshot({ path: path.join(out, `t_${t.toFixed(2)}.png`) }); console.log('snap', t); }
  } else {
    const n = Math.round(Number(durS) * fps), tmp = out.replace(/\.mp4$/, '') + '.silent.mp4';
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    const t0 = Date.now();
    for (let i = 0; i < n; i++) {
      await seek(i / fps);
      const png = await page.screenshot({ type: 'png' });
      if (!ff.stdin.write(png)) await new Promise((ok) => ff.stdin.once('drain', ok));
      if (i % 30 === 0) console.log(`${i}/${n} frames  ${((i + 1) / ((Date.now() - t0) / 1000)).toFixed(1)} fps`);
    }
    ff.stdin.end(); await new Promise((ok) => ff.on('close', ok));
    if (audio) { await new Promise((ok, no) => spawn('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', out], { stdio: 'inherit' }).on('close', (c) => c ? no(c) : ok())); fs.unlinkSync(tmp); }
    else fs.renameSync(tmp, out);
    console.log('wrote', out);
  }
  if (errs.length) console.error('page errors:', errs.slice(0, 5).join('\n'));
  await browser.close(); srv.close();
})();
