#!/usr/bin/env node
// Renders a pitch config to MP4 (or stills). Usage:
//   node render.mjs <config.json> -o out.mp4 [--audio track.wav|none] [--fps 30|60] [--workers 4] [--crf 14] [--from a --to b]
//   node render.mjs <config.json> --stills 40,110,320 -o dir/        one PNG per frame number (30 fps timeline)
//   node render.mjs <config.json> --sheet sheet.png                  contact sheet of the 20 key moments
//   node render.mjs <config.json> --check                            validates the config only
import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import os from 'node:os';
import { loadConfig, serve, launchChrome, openPage, needFfmpeg, die, SKILL_DIR } from './lib.mjs';
import { validate } from './validate.mjs';

const argv = process.argv.slice(2), opt = {}, pos = [];
for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a === '--check') opt.check = true; else if (a.startsWith('-')) opt[a.replace(/^-+/, '')] = argv[++i]; else pos.push(a); }
const file = pos[0]; if (!file) die('Uso: node render.mjs <config.json> -o saida.mp4');
const config = loadConfig(file), problems = validate(config, path.dirname(path.resolve(file)));
problems.warnings.forEach(w => console.error(`⚠ ${w}`));
if (problems.errors.length) die('Config incompleto:\n  - ' + problems.errors.join('\n  - '));
if (opt.check) { console.log('✓ config ok'); process.exit(0); }
needFfmpeg();

const KEY = [10, 50, 98, 135, 153, 200, 216, 245, 276, 323, 350, 380, 390, 418, 445, 462, 500, 560, 624, 710];
const { server, origin } = await serve(file, config), chrome = await launchChrome();
const finish = async code => { await chrome.close(); server.close(); process.exit(code); };
process.on('SIGINT', () => finish(130));
const boot = async () => {
  const p = await openPage(chrome, `${origin}/engine/index.html`);
  for (let i = 0; i < 300; i++) { if (await p.evaluate('window.ready===true').catch(() => false)) return p; await new Promise(r => setTimeout(r, 50)); }
  die('O motor não inicializou. Veja os erros acima.');
};

try {
  if (opt.stills || opt.sheet) {
    const frames = opt.stills ? opt.stills.split(',').map(Number) : KEY, p = await boot();
    const dir = opt.sheet ? fs.mkdtempSync(path.join(os.tmpdir(), 'pitch-sheet-')) : (opt.o || 'stills'); fs.mkdirSync(dir, { recursive: true });
    for (const [i, f] of frames.entries()) { await p.evaluate(`seek(${f})`); fs.writeFileSync(path.join(dir, opt.sheet ? `${String(i).padStart(3, '0')}.png` : `f${String(f).padStart(4, '0')}.png`), await p.shot()); }
    if (opt.sheet) {
      const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(dir, '%03d.png'), '-vf', 'scale=480:-1,pad=iw+6:ih+6:3:3:color=0x888888,tile=4x5', '-frames:v', '1', opt.sheet], { stdio: 'inherit' });
      fs.rmSync(dir, { recursive: true, force: true }); if (r.status) die('Falha ao montar a folha de contato.');
    }
    console.log(`✓ ${frames.length} quadros → ${opt.sheet || dir}`); await finish(0);
  }

  const out = opt.o || 'pitch.mp4', fps = +(opt.fps || 30), first = await boot(), total = await first.evaluate('TOTAL');
  const from = +(opt.from || 0), to = Math.min(total, +(opt.to || total)), step = 30 / fps, list = []; for (let f = from; f < to - 1e-6; f += step) list.push(+f.toFixed(4));
  let tmpAudio; let audio = opt.audio || config.audio?.file?.replace(/^\/project\//, ''); if (audio && audio !== 'none' && !path.isAbsolute(audio) && !fs.existsSync(audio)) audio = path.join(path.dirname(path.resolve(file)), audio);
  if (!audio) { // no track supplied: synthesise the house soundtrack
    audio = path.join(os.tmpdir(), `pitch-track-${process.pid}.wav`); tmpAudio = audio; const r = spawnSync(process.execPath, [path.join(SKILL_DIR, 'scripts', 'soundtrack.mjs'), '-o', audio, '--config', file], { stdio: 'inherit' }); if (r.status) die('Falha ao gerar a trilha.');
  }
  if (audio !== 'none' && !fs.existsSync(audio)) die(`Áudio não encontrado: ${audio}`);
  const args = ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-'];
  if (audio !== 'none') args.push('-ss', String(from / 30), '-i', audio);
  args.push('-map', '0:v', ...(audio !== 'none' ? ['-map', '1:a:0', '-c:a', 'aac', '-b:a', '256k', '-t', String(list.length / fps)] : []),
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(opt.crf || 14), '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', out);
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] }), done = new Promise(r => ff.on('close', r)); ff.stdin.on('error', () => {});
  const n = Math.max(1, Math.min(list.length, +(opt.workers || Math.min(6, Math.max(2, Math.floor(os.cpus().length / 2))))));
  const pages = [first]; while (pages.length < n) pages.push(await boot());
  const ready = new Map(); let next = 0, write = 0, t0 = Date.now(), wake = null;
  const worker = async p => {
    while (next < list.length) {
      const i = next++; while (i - write > 48) await new Promise(r => setTimeout(r, 10)); // bound memory
      await p.evaluate(`seek(${list[i]})`); ready.set(i, await p.shot()); wake?.();
    }
  };
  const writer = (async () => {
    while (write < list.length) {
      const b = ready.get(write); if (!b) { await new Promise(r => { wake = r; setTimeout(r, 200); }); continue; }
      ready.delete(write); if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r));
      if (++write % 60 === 0 || write === list.length) process.stderr.write(`\r  ${write}/${list.length} quadros  ${(write / ((Date.now() - t0) / 1000)).toFixed(1)} fps   `);
    }
    ff.stdin.end();
  })();
  await Promise.all([...pages.map(worker), writer]); const code = await done; process.stderr.write('\n');
  if (tmpAudio) fs.rmSync(tmpAudio, { force: true });
  if (code) die('ffmpeg falhou.');
  console.log(`✓ ${out}  (${(list.length / fps).toFixed(2)}s, ${fps} fps, ${(fs.statSync(out).size / 1e6).toFixed(1)} MB, ${((Date.now() - t0) / 1000).toFixed(0)}s de render)`);
  await finish(0);
} catch (e) { console.error(e); await finish(1); }
