// Render scripts/og/og-template.html to public/assets/og.png (2400 x 1260) with headless Chrome.
// Usage: node scripts/og/og.mjs [path/to/chrome]
// Then downscale to 1200 x 630 as public/assets/og-card.jpg (see README).
import { spawn } from 'node:child_process';
import { writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const url = pathToFileURL(join(here, 'og-template.html')).href;
const chrome = process.argv[2] || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const port = 9334, profile = join(tmpdir(), 'waku-og-' + Date.now());
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) { try { target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json(); } catch { await sleep(200); } }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 2, mobile: false });
await send('Page.navigate', { url });
await sleep(1500);
await send('Runtime.evaluate', { expression: 'Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode().catch(() => {}))])', awaitPromise: true });
await sleep(300);
const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
const out = join(here, '..', '..', 'public', 'assets', 'og.png');
writeFileSync(out, Buffer.from(shot.data, 'base64'));
console.log('wrote', out);
ws.close(); proc.kill();
try { rmSync(profile, { recursive: true, force: true }); } catch {}
process.exit(0);
