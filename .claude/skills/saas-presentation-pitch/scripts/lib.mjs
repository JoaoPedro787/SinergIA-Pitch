// Shared helpers: static server, headless Chrome over CDP, process utils. No npm dependencies (Node >= 22).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const SKILL_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const ENGINE_DIR = path.join(SKILL_DIR, 'assets', 'engine');

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.gif': 'image/gif', '.wav': 'audio/wav' };

export function die(msg) { console.error(`\n✖ ${msg}\n`); process.exit(1); }

export function loadConfig(file) {
  if (!file || !fs.existsSync(file)) die(`Config não encontrado: ${file}`);
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { die(`JSON inválido em ${file}: ${e.message}`); }
}

// /engine/* -> skill engine, /project/* -> folder that contains the config, /config.json -> the config
export function serve(configPath, config) {
  const project = path.dirname(path.resolve(configPath));
  const roots = { engine: ENGINE_DIR, project };
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (url === '/config.json') { res.writeHead(200, { 'content-type': MIME['.json'] }); return res.end(JSON.stringify(config)); }
    const [, root, ...rest] = url.split('/');
    const base = roots[root];
    const file = base && path.resolve(base, rest.join('/'));
    if (!file || !(file + path.sep).startsWith(base + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      if (url !== '/favicon.ico') console.error(`  404 ${url}`);
      res.writeHead(404); return res.end();
    }
    res.writeHead(200, { 'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(r => server.listen(0, '127.0.0.1', () => r({ server, origin: `http://127.0.0.1:${server.address().port}` })));
}

export function findChrome() {
  const onPath = ['google-chrome-stable', 'google-chrome', 'chromium', 'chromium-browser', 'chrome', 'microsoft-edge', 'brave-browser', 'brave'];
  const fixed = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'];
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for (const p of fixed) if (fs.existsSync(p)) return p;
  for (const dir of (process.env.PATH || '').split(path.delimiter)) for (const n of onPath) { const p = path.join(dir, n); if (fs.existsSync(p)) return p; }
  die('Chrome/Chromium não encontrado. Instale ou defina CHROME_PATH.');
}

export function needFfmpeg() {
  for (const b of ['ffmpeg', 'ffprobe']) if (spawnSync(b, ['-version']).status !== 0) die(`${b} não encontrado no PATH.`);
}

export async function launchChrome() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pitch-chrome-'));
  const proc = spawn(findChrome(), ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--no-default-browser-check',
    '--hide-scrollbars', '--mute-audio', '--force-color-profile=srgb', '--font-render-hinting=none', '--disable-lcd-text', '--force-device-scale-factor=1',
    '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', 'about:blank'], { stdio: 'ignore' });
  const portFile = path.join(dir, 'DevToolsActivePort');
  for (let i = 0; i < 200 && !fs.existsSync(portFile); i++) await new Promise(r => setTimeout(r, 50));
  if (!fs.existsSync(portFile)) die('O Chrome não abriu a porta de depuração.');
  await new Promise(r => setTimeout(r, 100));
  const [port, wsPath] = fs.readFileSync(portFile, 'utf8').trim().split('\n');
  const ws = new WebSocket(`ws://127.0.0.1:${port}${wsPath}`);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  let id = 0; const pending = new Map(); const listeners = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.no(new Error(m.error.message)) : p.ok(m.result); }
    else listeners.forEach(l => l(m));
  };
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => { const i = ++id; pending.set(i, { ok, no }); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
  const close = async () => {
    try { await send('Browser.close'); } catch {}
    ws.close(); await new Promise(r => setTimeout(r, 300)); proc.kill();
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  };
  return { send, close, on: l => listeners.push(l) };
}

export async function openPage(chrome, url, { width = 1920, height = 1080 } = {}) {
  const { targetId } = await chrome.send('Target.createTarget', { url: 'about:blank', newWindow: true });
  const { sessionId } = await chrome.send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => chrome.send(m, p, sessionId);
  await s('Page.enable'); await s('Runtime.enable');
  chrome.on(m => {
    if (m.sessionId !== sessionId) return;
    if (m.method === 'Runtime.exceptionThrown') console.error('  [página]', m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) console.error('  [console]', m.params.args.map(a => a.value ?? a.description).join(' '));
  });
  await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await s('Page.navigate', { url });
  const evaluate = async expr => {
    const r = await s('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  const shot = async (format = 'png', quality) => {
    const r = await s('Page.captureScreenshot', { format, quality, optimizeForSpeed: true, captureBeyondViewport: false });
    return Buffer.from(r.data, 'base64');
  };
  return { evaluate, shot, send: s };
}
