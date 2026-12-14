#!/usr/bin/env node
// Trilha original do SinergIA, estendida e presa às pausas de src/lib/pausas.ts. Adaptada de saas-presentation-pitch/scripts/soundtrack.mjs.
// Synthesises the original house soundtrack + sound design, locked to the picture.
//   node soundtrack.mjs -o track.wav [--config pitch.json] [--no-music] [--no-sfx] [--key 0] [--music licensed.mp3]
// Structure measured on the reference: 145 BPM, 8-beat loops, every section change lands on a scene cut.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { cortado, novo, PAUSAS } from '../src/lib/pausas.ts';

const argv = process.argv.slice(2), arg = n => { const i = argv.indexOf(n); return i < 0 ? null : argv[i + 1]; }, has = n => argv.includes(n);
const out = arg('-o') || 'track.wav', cfg = arg('--config') ? (JSON.parse(fs.readFileSync(arg('--config'), 'utf8')).audio || {}) : {};
const KEY = +(arg('--key') ?? cfg.key ?? 0), doMusic = !has('--no-music') && cfg.music !== false, doSfx = !has('--no-sfx') && cfg.sfx !== false, licensed = arg('--music') ?? (cfg.bed ? path.resolve(path.dirname(arg('--config')), cfg.bed) : null);
const SR = 44100, EXTRA = (novo(1234) - 837) / 30, DUR = 27.95 + EXTRA, N = Math.ceil(DUR * SR), TAU = Math.PI * 2;
const bus = () => [new Float32Array(N), new Float32Array(N)];
let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32) * 2 - 1;
const hz = m => 440 * 2 ** ((m + KEY - 69) / 12), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const put = (b, i, v, pan = 0) => { if (i >= 0 && i < N) { b[0][i] += v * Math.cos((pan + 1) * Math.PI / 4) * 1.414; b[1][i] += v * Math.sin((pan + 1) * Math.PI / 4) * 1.414; } };
const env = (t, a, d) => (t < 0 ? 0 : t < a ? t / a : Math.exp(-(t - a) / d));
class SVF { constructor() { this.l = this.b = 0; } run(x, fc, q, mode) { const f = 2 * Math.sin(Math.PI * Math.min(fc, 9500) / SR); let h; for (let k = 0; k < 2; k++) { h = x - this.l - q * this.b; this.b += f * .5 * h * 1; this.l += f * .5 * this.b; } return mode === 'lp' ? this.l : mode === 'bp' ? this.b : h; } }
const saw = (p, dt) => { p -= Math.floor(p); let v = 2 * p - 1; if (p < dt) { const t = p / dt; v -= t + t - t * t - 1; } else if (p > 1 - dt) { const t = (p - 1) / dt; v -= t * t + t + t + 1; } return v; };

// ── grid
const BEAT = 60 / 145, T0 = .18, at = b => T0 + b * BEAT;
const drums = bus(), bass = bus(), keys = bus(), fx = bus(), amb = bus();

function kick(t, g = 1) { let p = 0; const s = t * SR | 0; for (let i = 0; i < .34 * SR; i++) { const u = i / SR, f = 47 + 150 * Math.exp(-u / .022) + 500 * Math.exp(-u / .004); p += f / SR; put(drums, s + i, g * (Math.tanh(1.7 * Math.sin(TAU * p) * env(u, .001, .13)) * .92 + rnd() * .22 * Math.exp(-u / .003))); } }
function clap(t, g = 1) { const s = t * SR | 0, a = new SVF(), b = new SVF(), n = new SVF(); let p = 0; for (let i = 0; i < .26 * SR; i++) { const u = i / SR, e = [0, .011, .021].reduce((v, d) => v + (u >= d ? Math.exp(-(u - d) / .006) * .55 : 0), 0) + (u >= .026 ? Math.exp(-(u - .026) / .07) : 0); p += (185 + 90 * Math.exp(-u / .01)) / SR; const r = rnd(); put(drums, s + i, g * (a.run(r, 1750, .6, 'bp') * .75 * e + n.run(r, 5200, .9, 'hp') * .11 * e + b.run(Math.sin(TAU * p), 900, 1, 'lp') * .55 * Math.exp(-u / .045)), .04); } }
function hat(t, g = 1, d = .028, pan = .25) { const s = t * SR | 0, a = new SVF(); for (let i = 0; i < d * 7 * SR; i++) { const u = i / SR; put(drums, s + i, g * .15 * a.run(rnd(), 9000, .8, 'hp') * Math.exp(-u / d), pan); } }
function rim(t, g = 1) { const s = t * SR | 0; for (let i = 0; i < .07 * SR; i++) { const u = i / SR; put(drums, s + i, g * .5 * (Math.sin(TAU * 820 * u) + .7 * Math.sin(TAU * 1730 * u)) * Math.exp(-u / .011) + g * rnd() * .18 * Math.exp(-u / .004), -.15); } }

// plucky, slightly overdriven stab: two detuned saws + square body through a closing low-pass
function stab(t, notes, len, g = 1, bright = 1, thin = 0) {
  const s = t * SR | 0, L = (len + .12) * SR | 0, flt = [[new SVF(), new SVF()], [new SVF(), new SVF()]], hp = [new SVF(), new SVF()];
  const V = notes.flatMap((m, k) => [-.07, .06].map((d, j) => ({ f: hz(m + d), p: (k * .37 + j * .51) % 1, c: j })));
  for (let i = 0; i < L; i++) {
    const u = i / SR, e = env(u, .004, len * 2.6) * (u > len ? Math.exp(-(u - len) / .022) : 1), fc = (650 + 3600 * bright * Math.exp(-u / .11) + 700 * bright) * (thin ? 1.25 : 1), x = [0, 0];
    for (const v of V) { v.p += v.f / SR; x[v.c] += saw(v.p, v.f / SR) * .6 + (v.p % 1 < .5 ? .25 : -.25); }
    const air = rnd() * (1.1 + 2.2 * Math.exp(-u / .03)) * (thin ? .5 : 1); x[0] += air; x[1] += rnd() * .5 + air * .6; // pick noise + breath: keeps the stabs from sounding like a plain synth
    for (let c = 0; c < 2; c++) { let y = Math.tanh(1.5 * flt[c][1].run(flt[c][0].run(x[c] / Math.sqrt(notes.length) * .7, fc, .75, 'lp'), fc * 1.4, 1, 'lp')); if (thin) y -= hp[c].run(y, 210, 1, 'lp'); if (s + i < N) keys[c][s + i] += y * e * g * .34; }
  }
}
function bassNote(t, m, len, g = 1) { const s = t * SR | 0, a = new SVF(); let p = 0, q = 0; const f = hz(m); for (let i = 0; i < (len + .05) * SR; i++) { const u = i / SR; p += f / SR; q += f / SR; const e = env(u, .005, len * 2.2) * (u > len ? Math.exp(-(u - len) / .015) : 1); put(bass, s + i, g * Math.tanh(1.4 * (Math.sin(TAU * p) * .62 + Math.sin(TAU * 2 * p) * .42 + a.run(saw(q, f / SR), 420 + 900 * Math.exp(-u / .07), .8, 'lp') * .75)) * e * .55); } }

// ── harmony: an original I – IV – (hole) – bVII – turnaround riff in B, two bars long
const CH = { B: [59, 63, 66, 71], E: [59, 64, 68, 71], D: [57, 62, 66, 69], A: [57, 61, 64, 69], Fs: [58, 61, 66, 70] }, ROOT = { B: 35, E: 28, D: 38, A: 33, Fs: 30 };
// [beat, chord, length in beats]
const RIFF = turn => [[0, 'B', .68], [.75, 'B', .9], [1.75, 'E', .68], [2.5, 'E', 1.15], [5.5, 'D', .92], [6.5, turn, .68], [7.25, turn, .68]];
// Seções, em batidas: cada uma recomeça o riff. fino = sem graves; leve = sem bateria nem baixo (cena do bem-estar).
// Os vãos entre seções são silêncios que preparam as viradas. Os inícios vêm dos cortes, já contando as pausas de leitura.
const B = f => Math.round((novo(f) - T0 * 30) / (BEAT * 30)); // batida em que cai um quadro da coreografia
const C = { flash: B(142), revela: B(206), arremesso: B(353), agentes: B(403), integrado: B(602), bem: B(838), chega: B(1036), fim: B(1197.2) };
// Cenas cortadas (src/lib/pausas.ts, CORTES) levam junto as seções e os efeitos delas.
const PASTA = !cortado(300), BEM = !cortado(900);
const SECOES = [
  { de: 0, ate: C.revela, tipo: 'intro' },
  ...(PASTA ? [{ de: C.revela, ate: C.arremesso, tipo: 'fino' }, { de: C.agentes - PAUSAS.portal.batidas, ate: C.agentes - 1.1, tipo: 'fino' }] // anexo aceito no portal
    : [{ de: C.revela, ate: C.agentes - 1.1, tipo: 'fino' }]), // a revelação vai direto para os agentes
  { de: C.agentes, ate: C.integrado, tipo: 'cheio' }, { de: C.integrado, ate: C.bem, tipo: 'cheio' },
  ...(BEM ? [{ de: C.bem - (C.bem - C.integrado) % 8, ate: C.chega - 2, tipo: 'leve', apos: C.bem }] : []), { de: C.chega, ate: C.fim, tipo: 'cheio' },
];
const FLASH = [C.flash, C.flash + 2], kicks = [];
if (doMusic && !licensed) {
  for (const { de, ate, tipo, apos = de } of SECOES) for (let b0 = de, k = 0; b0 < ate; b0 += 8, k++) {
    const toca = b => b >= apos && b < ate && !(b >= FLASH[0] && b < FLASH[1]);
    RIFF(k % 2 ? 'E' : 'A').forEach(([b, c, l]) => {
      const b1 = b0 + b; if (!toca(b1)) return;
      if (tipo === 'leve') return stab(at(b1), CH[c], l * BEAT * 1.5, 1.25, .55, 1);
      const intro = tipo === 'intro', full = tipo === 'cheio';
      stab(at(b1), CH[c], l * BEAT, intro ? 2.35 : full ? 1.02 : 1.2, intro ? .8 : full ? 1.2 : 1.1, full ? 0 : 1);
      if (full) { stab(at(b1), CH[c].map(n => n + 12).slice(1, 3), l * BEAT, .4, 1.6, 1); bassNote(at(b1), ROOT[c], l * BEAT * 1.05); }
    });
    if (tipo === 'intro') continue;
    // groove: one bar of K S KK S, one bar of syncopated answer around a hole
    for (let b = 0; b < 8; b += .5) if (toca(b0 + b)) hat(at(b0 + b), (b % 1 ? .95 : .5) * (tipo === 'leve' ? .4 : 1), b % 2 === 1.5 ? .06 : .024);
    if (tipo === 'leve') continue;
    [0, 2, 2.5, 4.5, 5.5, 6.5].filter(b => toca(b0 + b)).forEach(b => { kick(at(b0 + b), b % 1 ? .86 : 1); kicks.push(at(b0 + b)); });
    [1, 3, 5, 7].filter(b => toca(b0 + b)).forEach(b => clap(at(b0 + b), .95)); if (toca(b0 + 4)) rim(at(b0 + 4), .9);
    if (tipo === 'cheio') for (let b = .25; b < 8; b += .5) if (toca(b0 + b)) hat(at(b0 + b), .26, .014, -.3);
  }
  // tonic ring-out under the logo
  for (const [m, g] of [[59, 1], [63, .9], [66, .9], [71, .8], [75, .4]]) stab(at(C.fim), [m], 1.5, g * .62, 1.1, 0); bassNote(at(C.fim), 47, 1.5, 1.1);
  kick(at(C.fim), .45); clap(at(C.fim), .4); [.6, 1.1].forEach((b, i) => rim(at(C.flash + b), .7 - i * .12)); clap(at(C.flash + 2.2), .28);
  for (let b = 0; b < C.flash; b += 2) hat(at(b), .32, .03, -.2);
}

// ── sound design, frame-locked
const F = f => novo(f) / 30, fr = f => F(f + (f >= 639 ? 397 : f >= 403 ? 199 : 0)); // fr: quadro da referência; F: quadro da coreografia de 41 s
function blip(t, m, d = .12, g = .3, pan = 0, up = 0) { const s = t * SR | 0; let p = 0; for (let i = 0; i < d * 6 * SR; i++) { const u = i / SR, f = 440 * 2 ** ((m - 69) / 12) * (1 + up * Math.exp(-u / .02)); p += f / SR; put(fx, s + i, g * (Math.sin(TAU * p) + .22 * Math.sin(TAU * 2 * p)) * env(u, .003, d), pan); } }
function click(t, g = .5) { const s = t * SR | 0; for (let i = 0; i < .05 * SR; i++) { const u = i / SR; put(fx, s + i, g * .42 * (Math.sin(TAU * 12543 * u) * Math.exp(-u / .014) * .5 + (u > .028 ? Math.sin(TAU * 6272 * u) * Math.exp(-(u - .028) / .012) : 0) + rnd() * .5 * Math.exp(-u / .0018))); } }
function pop(t, f0, g = .4, pan = 0) { const s = t * SR | 0; let p = 0; for (let i = 0; i < .12 * SR; i++) { const u = i / SR; p += (f0 * (1 + 1.1 * (1 - Math.exp(-u / .018)))) / SR; put(fx, s + i, g * Math.sin(TAU * p) * env(u, .002, .022), pan); } }
function whoosh(t0, t1, peak, g, f0 = 300, f1 = 4500, sub = 0) { const s = t0 * SR | 0, L = (t1 - t0) * SR | 0, a = new SVF(), b = new SVF(); let p = 0; for (let i = 0; i < L; i++) { const x = i / L, e = x < peak ? (x / peak) ** 2.2 : (1 - (x - peak) / (1 - peak)) ** 2, fc = f0 * (f1 / f0) ** (x < peak ? x / peak : 1 - .55 * (x - peak) / (1 - peak)), n = rnd(), v = a.run(n, fc, .7, 'bp'), w = b.run(n, fc * 1.6, .9, 'bp'), pan = (x - .5) * 1.1; put(fx, s + i, g * e * v * .72, pan); put(fx, s + i, g * e * w * .16, -pan); if (sub) { p += (34 + 12 * e) / SR; put(fx, s + i, sub * e * Math.sin(TAU * p)); } } }
function chime(t, g = .32) { [[79, 0], [83, .04], [86, .115]].forEach(([m, d], i) => blip(t + d, m, .075 + i * .03, g, (i - 1) * .25)); }
if (doSfx) {
  // 1 pills: one pop per message, rising with the pile
  [3, 20, 46, 58.500, 81, 94].forEach((f, i) => pop(fr(f), [250, 330, 300, 380, 350, 420][i], .34, [-.5, .4, -.5, .1, -.4, .5][i])); blip(fr(5.5), 108.1, .11, .085, .2); blip(fr(5.5), 96, .9, .035);
  [51, 70, 88].forEach((f, i) => pop(fr(f), 520 + i * 60, .12, [-.4, 0, -.3][i])); whoosh(fr(108), fr(130), .62, .26, 250, 2600, .16);
  // 2 flash beat
  whoosh(fr(141), fr(156), .4, .22, 500, 5200); [150, 156].forEach(f => blip(fr(f), 61, .03, .1, 0, 1.5)); whoosh(fr(164), fr(176), .5, .12, 900, 3000);
  // 3 typing + folder
  for (let i = 0; i < 12; i++) blip(fr(206.2 + i * .9), 93 + (i % 3), .006, .07, -.2 + i * .04);
  if (PASTA) {
  whoosh(fr(258), fr(274), .75, .22, 300, 3800); blip(fr(270.5), 75, .03, .3); blip(fr(273), 86, .07, .3); whoosh(fr(296), fr(314), .45, .16, 400, 2400);
  click(fr(331.2), .75); whoosh(fr(354), fr(391), .9, .34, 350, 6800); whoosh(fr(359), fr(373), .35, .20, 300, 3500);
  // 4 drop accepted
  click(fr(389), .55); chime(fr(388.8), .36); whoosh(F(396), F(408), .6, .24, 400, 4200);
  } else whoosh(F(249), F(408), .6, .24, 400, 4200); // a frase encolhe e os agentes entram
  // 5 feature
  for (let i = 0; i < 15; i++) blip(fr(425 + i * .85), 91 + (i % 4), .006, .06, -.2 + i * .03); whoosh(fr(450), fr(474), .42, .34, 220, 3600, .42); blip(fr(463), 75, .03, .26); blip(fr(465.5), 86, .08, .28);
  // 6 star wipe, phone, chat bubbles
  whoosh(fr(503), fr(538), .46, .62, 240, 6500, .5); [1319, 2637, 5274].forEach((f, i) => blip(fr(538 + i * 1.5), 69 + 12 * Math.log2(f / 440), .05, .07, .6)); [523, 555, 599, 609].forEach((f, i) => { pop(fr(f), [430, 520, 430, 520][i], .3, [.4, .1, .4, .1][i]); }); click(fr(593), .5); whoosh(fr(579), fr(600), .4, .2, 350, 3200);
  // 7 payoff
  whoosh(F(826), F(842), .78, .26, 300, 4600); chime(fr(639), .36); whoosh(fr(655), fr(688), .35, .46, 240, 4200, .5); [664, 667, 671, 675].forEach((f, i) => blip(fr(f), [83, 86, 88, 91][i], .05, .13, [-.5, .5, -.3, .4][i]));
  whoosh(fr(727), fr(752), .6, .42, 260, 5200, .4);
  // cena nova 6: agentes (início no quadro 403)
  const a = k => F(403 + k * 12.4138 - .4);
  for (let i = 0; i < 18; i++) blip(F(403 + i), 91 + (i % 4), .006, .06, -.2 + i * .025);
  whoosh(F(444), F(466), .6, .2, 300, 3600); blip(a(4), 75, .03, .28); blip(a(4) + .08, 86, .08, .28);
  [5, 6, 7].forEach((k, i) => { pop(a(k), [330, 415, 520][i], .34, [-.5, 0, .5][i]); whoosh(a(k) - .12, a(k) + .16, .5, .12, 400, 3200); });
  pop(a(8), 300, .36); whoosh(a(8) - .1, a(8) + .25, .4, .2, 300, 3000); whoosh(a(9), a(9) + .36, .7, .26, 500, 5200, .2);
  blip(F(403 + 120), 87, .05, .16); [134, 135.5].forEach((f, i) => { click(F(403 + f), .3); blip(F(403 + f), [83, 87][i], .07, .18, [-.5, 0][i]); });
  whoosh(F(403 + 135), F(403 + 150), .75, .2, 400, 4800); chime(a(12), .36); [12.25, 12.75].forEach((k, i) => blip(a(k), [78, 83][i], .05, .13));
  whoosh(F(586), F(606), .75, .28, 300, 4600);
  if (BEM) {
  // cena nova 9: bem-estar (início no quadro 838)
  const w = k => F(838 + k * 12.4138 - .6);
  pop(F(840), 240, .3); whoosh(w(4) - .15, w(4) + .4, .4, .2, 240, 2400, .12);
  [71, 75, 78, 80, 83, 87, 90, 92].forEach((m, i) => { blip(w(5.5 + i * .5), m, .11, .17, (i - 3.5) * .14); blip(w(5.5 + i * .5), m + 12, .03, .05, (i - 3.5) * .14); });
  whoosh(w(10) - .15, w(10) + .4, .4, .22, 240, 2600, .14); chime(w(11), .34); whoosh(w(13) - .36, w(13) + .25, .55, .24, 300, 3600);
  whoosh(F(1036) - .62, F(1036) + .06, .85, .34, 300, 6200);
  }
  for (let i = 0; i <= PAUSAS.mensagens.batidas; i++) pop(novo(92) / 30 + i * BEAT, 480, .13, -.35); // a bolinha quicando enquanto a pilha espera
  // 8 logo
  [71, 78, 83, 90].forEach((m, i) => blip(fr(745 + i * 1.2), m, .5, .10, (i - 1.5) * .3)); for (let i = 0; i < 4; i++) blip(fr(771 + i * 1.7), 95 + i, .01, .06);
}

// ── mix: sidechain, glue, soft clip, tail fade
const duck = new Float32Array(N).fill(1); kicks.forEach(t => { const s = t * SR | 0; for (let i = 0; i < .2 * SR && s + i < N; i++) duck[s + i] = Math.min(duck[s + i], 1 - .45 * Math.exp(-i / SR / .07)); });
function reverb(src, g, t60 = .9) { const o = bus(); for (let c = 0; c < 2; c++) { const combs = [1557, 1617, 1491, 1422].map(d => ({ b: new Float32Array(d + c * 23), i: 0, l: 0, k: 10 ** (-3 * d / SR / t60) })); const aps = [225, 556].map(d => ({ b: new Float32Array(d + c * 23), i: 0 })); for (let n = 0; n < N; n++) { let y = 0; const x = src[c][n]; for (const q of combs) { const v = q.b[q.i]; q.l = v * .72 + q.l * .28; q.b[q.i] = x + q.l * q.k; q.i = (q.i + 1) % q.b.length; y += v; } y *= .25; for (const a of aps) { const v = a.b[a.i], w = y + v * .5; a.b[a.i] = w; y = v - w * .5; a.i = (a.i + 1) % a.b.length; } o[c][n] = y * g; } } return o; }
const rk = reverb(keys, .26), rf = reverb(fx, .30, 1.3), L = [new Float32Array(N), new Float32Array(N)];
let ext = null; if (licensed) { const r = spawnSync('ffmpeg', ['-v', 'error', '-i', licensed, '-vn', '-f', 'f32le', '-ac', '2', '-ar', String(SR), '-'], { maxBuffer: 1 << 30 }); if (r.status) { console.error('Não consegui ler ' + licensed); process.exit(1); } const b = r.stdout; ext = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length >> 2 << 2))); }
for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) {
  const t = i / SR, fade = t < 26.9 + EXTRA ? 1 : clamp((27.93 + EXTRA - t) / 1.03, 0, 1) ** 1.3, body = t < at(C.revela) ? .95 : 1;
  const music = ext ? (ext[i * 2 + c] || 0) * .8 : (drums[c][i] * .80 + bass[c][i] * .86 * duck[i] + (keys[c][i] + rk[c][i]) * .98 * (.55 + .45 * duck[i])) * body;
  L[c][i] = Math.tanh((music + (fx[c][i] + rf[c][i]) * (ext ? .55 : .8)) * 1.18) * fade;
}
let pk = 0; for (const c of L) for (const v of c) pk = Math.max(pk, Math.abs(v)); const g = .97 / (pk || 1);
const buf = Buffer.alloc(44 + N * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) for (let c = 0; c < 2; c++) buf.writeInt16LE(Math.round(clamp(L[c][i] * g, -1, 1) * 32767), 44 + i * 4 + c * 2);
fs.writeFileSync(out, buf); console.log(`✓ trilha ${out} (${DUR.toFixed(2)}s, 145 BPM)`);
