// Timeline. window.seek(frame) paints one exact frame; nothing depends on wall-clock time.
import { el, esc, css, show, clamp, lerp, prog, ease, quadMatrix, natural, fit, chars } from './core.js';
import { makeTheme, rgb } from './theme.js';
import * as M from './motion.js';
import * as UI from './ui.js';
import { makeRibbons, RIBBON_MOTION as RM, SHARDS } from './ribbons.js';

const cfg = await (await fetch('/config.json')).json();
const theme = makeTheme(cfg.brand.primary, cfg.brand.palette);
const root = document.documentElement, stage = document.getElementById('stage');
for (const k in theme) root.style.setProperty('--' + k, theme[k]);
if (cfg.brand.font?.file) { const ff = new FontFace('Brand', `url(${cfg.brand.font.file})`, { weight: cfg.brand.font.weight || '100 900' }); document.fonts.add(await ff.load()); root.style.setProperty('--font', 'Brand'); }
await Promise.all([300, 400, 500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px Inter`)));
const ink = cfg.brand.ink || '#000000';
const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); t = clamp(t); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`; };
const layer = (cls = '') => el('div', 'layer ' + cls, stage);
const at = (e, x, y, s = 1, r = 0, sy = s) => (e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s},${sy}) translate(-50%,-50%)`);

// ───────── backdrop
const bg = layer(), blobs = layer();
const gauss = (x, y, v, s, c) => { // gaussian falloff as radial stops: alpha = v/99 * exp(-2 d²/s²)
  const st = []; for (let i = 0; i <= 14; i++) { const d = i / 14 * 1.9; st.push(`rgba(${c},${(Math.min(.99, v / 99) * Math.exp(-2 * d * d)).toFixed(4)}) ${(d * s).toFixed(1)}px`); }
  return `radial-gradient(circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, ${st.join(',')})`;
};
const tintRGB = rgb(theme.bgTint).join(',');
const paintBlobs = (trk, f) => { const [x1, y1, a1, x2, y2, a2, s] = trk(f); blobs.style.background = `${gauss(x1, y1, a1, s, tintRGB)}, ${gauss(x2, y2, a2, s, tintRGB)}`; };

// ───────── scene 1 + 2: pills, ball, question
const sPills = layer(), pills = M.PILLS.map((p, i) => {
  const e = el('div', 'o pill ' + p.kind, sPills), t = el('span', '', e, esc(cfg.hook.messages[i] ?? '')); css(e, { width: p.w0 + 'px', height: p.h0 + 'px' });
  const room = i === 5 ? 1e4 : p.w0 - 2 * p.pad * .72; fit(t, room, p.size);
  if (i === 5) css(e, { justifyContent: 'flex-start', paddingLeft: p.pad + 'px' });
  else { // short copy -> narrower pill, keeping the edge that touches its neighbours
    const need = Math.max(p.w0 * .62, Math.min(p.w0, natural(t).w + 2 * p.pad)); p.k = need / p.w0; e.style.width = need + 'px';
  }
  return { ...p, e };
});
const sQ = layer(), qText = el('div', 'c0 display', sQ, esc(cfg.hook.question)); css(qText, { fontSize: '100px', letterSpacing: 0, color: ink, fontWeight: 700 });
const qFit = Math.min(1, 1290 / natural(qText).w), qLen = Math.max(1, cfg.hook.question.length - 1), qTrack = Math.min(1, 13 / qLen);
const ball = el('div', 'o ball', stage); ball.style.background = theme.ball;

// ───────── scene 3: reveal + folder
const sMeet = layer(), lineA = el('div', 'c0 display', sMeet), lineB = el('div', 'c0 display clip', sMeet, esc(cfg.reveal.accent));
const aChars = chars(lineA, cfg.reveal.line), aN = aChars.length; aChars.forEach(c => c && c.classList.add('clip')); // each glyph carries its slice of the line gradient, so it can also fade on its own
const meetSize = 90.4;
css(lineA, { fontSize: meetSize + 'px' }); css(lineB, { fontSize: meetSize + 'px' });
let wA = natural(lineA).w, wB = natural(lineB).w; const meetFit = Math.min(1, 1500 / (wA + wB + 19), 1000 / wA);
[lineA, lineB].forEach(e => (e.style.fontSize = meetSize * meetFit + 'px')); wA *= meetFit; wB *= meetFit; natural(lineA);
show(sMeet, true); aChars.forEach(c => c && css(c, { backgroundSize: `${wA}px 100%`, backgroundPosition: `${-c.offsetLeft}px 0`, backgroundRepeat: 'no-repeat', padding: '.2em 0', margin: '-.2em 0' }));
const pushMax = Math.min(.7, 1009 / wA - 1) / .7; // long lines push in less, so they never run into the folder (its left edge rests at x = 1190)
const sFolder = layer(), halo = el('div', 'o halo', sFolder), folder = UI.buildFolder(sFolder, cfg.object), cursor = UI.buildCursor(stage);

// ───────── scene 4: panel
const sPanel = layer(), panelWrap = el('div', 'layer', sPanel), panel = UI.buildPanel(panelWrap, cfg.app), pFolder = UI.buildFolder(panel.root, cfg.object);

// ───────── scene 5: feature + dashboard + sparkle
const sFeat = layer(), kicker = el('div', 'c0 display clip', sFeat, esc(cfg.feature.kicker)), title = el('div', 'c0 display', sFeat), tChars = chars(title, cfg.feature.title);
fit(kicker, 1250, 177); fit(title, 1380, 124.8);
const titleClip = el('div', 'c0 display clip', sFeat, esc(cfg.feature.title)); titleClip.style.fontSize = title.style.fontSize;
const win = UI.buildWindow(sFeat, cfg.dashboard, { ...cfg.app }), floats = UI.buildFloats(sFeat, cfg.dashboard);
// ───────── scene 6: phone
const sPhone = layer(), cv = el('canvas', 'abs', sPhone), phone = UI.buildPhone(sPhone, cfg.chat), cv2 = el('canvas', 'abs', sPhone);
[cv, cv2].forEach(c => { c.width = 1920; c.height = 1080; css(c, { left: 0, top: 0 }); });
const ctx = cv.getContext('2d'), ctx2 = cv2.getContext('2d'), ribbons = makeRibbons(theme);
const heads = cfg.chat.headline.slice(0, 3).map(t => css(el('div', 'c0 display', sPhone, esc(t)), { color: ink, fontSize: '170px', letterSpacing: '.003em' }));
const HX = [188, 289, 536], HY = [355, 517, 677], headFit = Math.min(1, ...heads.map((h, i) => (1075 - HX[i]) / natural(h).w)); heads.forEach(h => (h.style.fontSize = 170 * headFit + 'px'));
const star = el('div', 'layer', stage, `<svg viewBox="0 0 1920 1080"><defs><linearGradient id="sg" gradientUnits="userSpaceOnUse" x1="248" y1="804" x2="1752" y2="276"><stop stop-color="${theme.star}"/><stop offset=".3"/><stop offset=".5"/><stop offset=".68"/><stop offset="1" stop-color="${theme.star}"/></linearGradient></defs><path fill="url(#sg)"/></svg>`), starPath = star.querySelector('path'), starStops = [...star.querySelectorAll('stop')].slice(1, 4);
const STAR_PTS = [[0, -1], [.08, -.3], [.3, -.08], [1, 0], [.3, .08], [.08, .3], [0, 1], [-.08, .3], [-.3, .08], [-1, 0], [-.3, -.08], [-.08, -.3], [0, -1]];
const starD = (x, y, r, rot) => { const c = Math.cos(rot * Math.PI / 180) * r, n = Math.sin(rot * Math.PI / 180) * r; return STAR_PTS.map(([u, v], i) => (i === 0 ? 'M' : i % 3 === 1 ? 'C' : ' ') + `${(x + u * c - v * n).toFixed(2)} ${(y + u * n + v * c).toFixed(2)}`).join('') + 'Z'; };
star.style.zIndex = 3;

// ───────── scene 7 + 8
const sPay = layer(), ghosts = UI.buildGhosts(sPay, cfg), rings = el('div', 'layer', sPay, '<svg viewBox="0 0 1920 1080"><circle id="r1" fill="none" stroke-width="9.5"/><circle id="r2" fill="none" stroke-width="9.5"/></svg>');
sPay.insertBefore(rings, sPay.firstChild);
const r1 = rings.querySelector('#r1'), r2 = rings.querySelector('#r2'); r1.setAttribute('stroke', theme.ringA); r2.setAttribute('stroke', theme.ringB);
const pay = el('div', 'c0 display', sPay), payA = el('span', 'clip', pay, esc(cfg.payoff.accent) + ' '), payB = el('span', '', pay, esc(cfg.payoff.rest)); payB.style.color = ink; const paySize = 113 * fit(pay, 1150, 113); pay.style.fontSize = paySize + 'px';
const notes = cfg.payoff.notifications.slice(0, 4).map(t => UI.buildNote(sPay, cfg.payoff.notificationTitle, t)); M.PAYOFF.cards.forEach((c, i) => notes[i] && (notes[i].style.height = 795 * c.ratio + 'px'));
const sLogo = layer(); let logo;
if (cfg.brand.logo) { logo = el('img', 'o', sLogo); logo.src = cfg.brand.logo; css(logo, { height: (cfg.brand.logoHeight || 130) + 'px', maxWidth: '1100px' }); }
else { logo = css(el('div', 'c0 display', sLogo, esc(cfg.brand.name)), { fontWeight: 700, color: theme.logo, letterSpacing: '-.02em' }); fit(logo, 1200, 125.5); }
const tag = css(el('div', 'c0', sLogo), { fontSize: '43px', fontWeight: 600, color: '#38383b', letterSpacing: '-.012em', lineHeight: '54px' }), words = cfg.brand.tagline.split(' ').map((w, i, a) => { const s = css(el('span', '', tag, esc(w)), { display: 'inline-block' }); if (i < a.length - 1) tag.appendChild(document.createTextNode(' ')); return s; }); fit(tag, 1300, 43);
const black = layer(); black.style.background = '#000'; black.style.zIndex = 9;
await Promise.all([...document.images].map(i => i.decode().catch(() => console.error('imagem não carregou: ' + i.src))));

const widths = { w500: natural(css(qText, { fontWeight: 500 })).w };
function paintFolder(F, f, o) {
  const { lift, front, fan, cardIn } = o;
  [...F.cards, ...F.ghosts].forEach(c => { const i = +c.dataset.i; // 0 = front card, ghosts = their blurred twins behind the glass. Cards are pinned by their top-right corner, as in a fanned hand
    const L = lift(i), a = i ? fan : 1, rest = [[412, 72, 2], [478, 112, 12], [517, 158, 20]][i], up = [[435, -48, 1.7], [498, 28, 12], [548, 103, 20]][i], born = [412, 78, -1];
    const [x, y, r] = rest.map((v, k) => lerp(lerp(i ? born[k] : [412, 66, -1.5][k], v, i ? a : fan), up[k], L));
    c.style.transform = `translate(${x - 412}px,${y - 62}px) rotate(${r}deg) scale(${lerp(1, i ? 1.02 : 1.1, L)})`; c.style.opacity = i ? clamp(fan * 2.2 - .5 * i) : cardIn;
  });
  F.wrap.style.display = front <= .001 ? 'none' : ''; F.wrap.style.height = 395 * front + 'px'; F.glass.style.top = 395 * front - 571 + 'px'; 
  F.label.style.opacity = F.gear.style.opacity = clamp(front * 5);
}
const pillRect = (p, f) => p.rect(f);

function seek(f) {
  const C = M.CUT, on = (a, b) => f >= a && f < b;
  // backdrop colour
  let base = '#efefef';
  if (f < 128) { const t = prog(f, 123, 127); const v = Math.round(lerp(237, 255, t)); base = `rgb(${v},${v},${v})`; }
  else if (on(C.flash, C.flashEnd)) base = theme.flash; else if (f < C.panel) base = '#fff';
  else if (f < C.builtin) { const w = M.PANEL.bgWhite(f), a = Math.round(lerp(239, 254, w)); base = `linear-gradient(rgb(${a},${a},${a}), #efefef 88%)`; }
  bg.style.background = base;
  const trk = on(398, C.phone) ? M.BG_A : on(C.phone, C.payoff) ? M.BG_B : on(664, C.logo) ? M.BG_C : f >= C.logo ? M.BG_D : null;
  if (show(blobs, !!trk)) paintBlobs(trk, f);

  // 1 ── pills
  if (show(sPills, f < 126)) for (const p of pills) {
    if (!show(p.e, f >= p.from)) continue;
    const [cx, cy, w, h, r] = p.rect(f), k = p.k || 1, a = r * Math.PI / 180, sx = w / p.w0, off = p.order === 3 ? 0 : -(1 - k) * w / 2;
    const x = cx + (p.order === 0 ? 0 : off * Math.cos(a)), y = cy + (p.order === 0 ? 0 : off * Math.sin(a));
    at(p.e, x, y, sx, r, h / p.h0); p.e.style.opacity = p.order === 0 ? 1 : clamp((f - p.from) / 1.5 + .12);
  }
  // 2 ── question
  if (show(sQ, on(C.question, C.meet))) {
    const ls = M.Q.tracking(f) * qTrack, wt = M.Q.weight(f);
    css(qText, { fontWeight: wt, letterSpacing: ls + 'px', color: on(C.flash, C.flashEnd) ? '#fff' : ink, opacity: prog(f, 116.6, 122) });
    const s = M.Q.scale(f) * qFit; at(qText, 959.5 + ls * qFit / 2, M.Q.y(f) - 8.3 * s, s);
  }
  if (show(ball, on(31.5, 163.5))) {
    const [x, y] = M.BALL(f), [x0, y0] = M.BALL(f - .5), [x1, y1] = M.BALL(f + .5), v = Math.hypot(x1 - x0, y1 - y0), k = clamp((v - 25) / 330, 0, .75);
    ball.style.background = on(C.flash, C.flashEnd) ? '#fff' : theme.ball; ball.style.opacity = prog(f, 31, 34);
    css(ball, { width: 62 * (1 + k) + 'px', height: 62 * (1 - k * .16) + 'px' }); at(ball, x, y, 1, Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI); // stretches into a capsule along its path
  }
  // 3 ── reveal line
  if (show(sMeet, on(C.meet, 305))) {
    const s0 = M.MEET.scale(f), s = f > 250 ? 1 + (s0 - 1) * pushMax : s0, j = M.MEET.join(f), gap = M.MEET.gap(f) * meetFit, half = (wA + wB + gap) / 2, y = 540 - 8 * s * meetFit;
    let x = lerp(925.6 - wA * s / 2, 960 - half, j);
    const push = clamp((960 - half - 121) / 281, .1, 1.6); // the push-in always parks the line 121 px from the left edge
    if (f > 250) x = 960 - half - (f < 297 ? M.MEET.left(f) * push : M.MEET.left(297) * push + (M.MEET.left(f) - 281));
    lineA.style.transform = `translate(${x}px,${y}px) scale(${s}) translate(0,-50%)`;
    lineA.style.opacity = M.MEET.opacity(f);
    aChars.forEach((c, i) => c && (c.style.opacity = clamp((f - (203.2 + i * 11.8 / Math.max(6, aN - 1))) / 1.4)));
    const deep = prog(f, 240, 246.5), p = M.MEET.sweepA(f) * 100, blue = mix(theme.gradA, ink, deep), mid = mix(theme.gradB, ink, deep), dk = mix(theme.gradDeep, ink, deep);
    const grad = `linear-gradient(90deg, ${blue} ${p - 45}%, ${mid} ${p - 8}%, ${dk} ${p + 12}%, ${ink} ${p + 26}%)`; aChars.forEach(c => c && (c.style.backgroundImage = grad));
    if (show(lineB, on(221, 277))) {
      const xb = x + wA * 1 + gap; // before the push-in both halves share the baseline grid
      lineB.style.transform = `translate(${f < 252 ? x + wA * s + gap : 960 - half + wA + gap + M.MEET.accentX(f)}px,${y}px) scale(${f < 250 ? 1 : s}) translate(0,-50%)`;
      lineB.style.opacity = prog(f, 220.5, 224) * (1 - prog(f, 271, 277.5));
      const t = prog(f, 231, 247), q = M.MEET.sweepB(f) * 100, early = prog(f, 232, 239) * (1 - prog(f, 244, 250)), tip = mix(theme.gradDeep, theme.gradSky, prog(f, 239, 248));
      lineB.style.backgroundImage = `linear-gradient(90deg, ${mix(ink, theme.gradDeep, early)} 0%, ${mix(ink, theme.gradDeep, Math.max(t * .7, early))} 20%, ${mix(theme.gradDeep, theme.gradMid, prog(f, 241, 249))} ${lerp(160, 50, t)}%, ${tip} ${lerp(220, 90, t)}%)`;
    }
  }
  if (show(sFolder, on(C.folder, C.panel))) {
    const [cx, cy, w, h] = M.FOLDER.rect(f), s = w / 571, sq = h / w;
    folder.root.style.transform = `translate(${cx - w / 2}px,${cy - w / 2}px) scale(${s})`;
    folder.back.style.top = folder.back.style.bottom = 571 * (1 - Math.min(1, sq)) / 2 + 'px'; // opens from its own centre
    folder.label.style.clipPath = folder.gear.style.clipPath = ''; folder.label.style.bottom = f < 274 ? lerp(42, 571 * (1 - sq) - 30, 1 - prog(f, 271.5, 274)) + 'px' : '42px';
    folder.root.style.overflow = 'visible';
    const lf = M.FOLDER.lift; paintFolder(folder, f, { lift: i => (f > 328 ? lf(f - i * 3.2) : lf(f - i * 1)), front: M.FOLDER.front(f), fan: M.FOLDER.fan(f), cardIn: M.FOLDER.cardIn(f) });
    if (f < 273) folder.label.style.opacity = 0;
    const b = M.FOLDER.blur(f); sFolder.style.filter = b > .05 ? `blur(${b}px)` : '';
    if (show(halo, f >= 330)) { const H = M.FOLDER.halo(f); css(halo, { width: H + 'px', height: H + 'px', borderRadius: '24px', opacity: prog(f, 330, 333), transform: `translate(${cx - H / 2}px,${cy - H / 2}px)` }); }
  }
  // cursor (shared by the folder and the panel scenes)
  if (show(cursor, on(271.4, 400))) {
    let x, y, s = 1, a = 1;
    if (f < C.panel) { const [cx, cy] = M.FOLDER.rect(f); x = f < 297 ? 1432 : cx - 42.5; y = f < 297 ? M.FOLDER.cursor(f)[1] - 41 : f > 350 ? cy + M.FOLDER.cursorUp(f) : 789; s = M.FOLDER.press(f); cursor.style.filter = f > 361 ? `blur(${M.FOLDER.blur(f) * .8}px)` : ''; }
    else { [x, y] = M.PANEL.cursor(f); a = M.PANEL.cursorA(f); s = .82; const b = M.PANEL.blur(f); cursor.style.filter = b > .2 ? `blur(${b * .6}px)` : ''; }
    cursor.style.opacity = a; at(cursor, x, y, s);
  }
  // 4 ── panel
  if (show(sPanel, on(C.panel, C.builtin))) {
    const q = M.PANEL.quad(f); panel.root.style.transform = quadMatrix(1600, 850, [q.slice(0, 2), q.slice(2, 4), q.slice(4, 6), q.slice(6, 8)]);
    const b = M.PANEL.blur(f); panelWrap.style.filter = b > .05 ? `blur(${b}px)` : '';
    const g = M.PANEL.box(f), L = lerp(450, 423, g), Rr = lerp(1147, 1174, g), tp = lerp(336, 317, g), bt = lerp(653, 655, g), W = Rr - L, H = bt - tp;
    css(panel.drop, { left: L + 'px', top: tp + 'px', width: W + 'px', height: H + 'px' }); panel.rect.setAttribute('width', W); panel.rect.setAttribute('height', H);
    const pr = M.PANEL.prompt(f); css(panel.prompt, { opacity: pr, transform: `scale(${lerp(.8, 1, ease.outCubic(pr))})` });
    const [oy, gone] = M.PANEL.object(f), k = .492 * (1 - gone * .82);
    if (show(pFolder.root, gone < 1)) { pFolder.root.style.transform = `translate(${800 + 11 - 571 * k / 2 + gone * 4}px,${498 + oy - 571 * k / 2}px) scale(${k},${k * .99})`; pFolder.root.style.opacity = 1 - clamp((gone - .45) / .55) * .85; paintFolder(pFolder, f, { lift: () => lerp(0, .9, prog(f, 368, 380, ease.outCubic)), front: 1, fan: 1, cardIn: 1 }); }
    const [r, st] = M.PANEL.wave(f), c = rgb(theme.wave).join(',');
    panel.wave.style.background = st < .01 ? '' : `radial-gradient(ellipse 62% 66% at 50% 52%, rgba(${c},0) ${(r - .62) * 100}%, rgba(${c},${st * .16}) ${(r - .42) * 100}%, rgba(${c},${st}) ${(r - .04) * 100}%, rgba(${c},${st}) ${(r + lerp(.06, .6, prog(f, 388.5, 394))) * 100}%, rgba(${c},0) ${(r + lerp(.46, 1.3, prog(f, 388.5, 394))) * 100}%)`; panel.rect.style.opacity = lerp(.55, 1, prog(f, 384, 392));
  }
  // 5 ── feature
  if (show(sFeat, on(C.builtin, C.phone))) {
    if (show(kicker, f < C.feature)) {
      at(kicker, 956, 543, M.FEATURE.kicker(f)); const t = prog(f, 408, 426) * 100;
      kicker.style.backgroundImage = `linear-gradient(90deg, ${mix(theme.headA, theme.headB, t / 60)} ${8 - t * .2}%, ${theme.headB} ${62 - t * .25}%, ${mix(theme.headC, theme.headD, (t - 15) / 60)} 100%)`;
    }
    const s = M.FEATURE.title(f), y = M.FEATURE.titleY(f), tint = M.FEATURE.tint(f), n = tChars.length;
    if (show(title, f >= C.feature && f < 450)) { at(title, 954, y - 9 * s, s); title.style.color = ink; tChars.forEach((c, i) => c && (c.style.opacity = clamp((f - (421.9 + i * 15.3 / (n - 1))) / 1.1))); }
    if (show(titleClip, f >= 450 && f < 480)) { at(titleClip, 954, y - 9 * s, s); const v = M.FEATURE.fade(f); titleClip.style.opacity = M.FEATURE.titleA(f); titleClip.style.backgroundImage = `linear-gradient(90deg, ${mix(ink, theme.headA, tint)} ${-70 + 60 * v}%, ${mix(ink, theme.headB, tint)} ${30 + 20 * v}%, ${mix(ink, theme.headB, tint)} 100%)`; }
    const F = M.FEATURE, place = (e, x, y) => show(e, y < 1085) && (e.style.transform = `translate(${x}px,${y}px)`);
    place(win, 239, F.windowY(f) - 4); place(floats.phone, 1420, F.phoneY(f) - 23.500); place(floats.sales, 129, F.salesY(f) - 34.500); place(floats.report, 389, F.reportY(f) - 10.500);
    const solid = prog(f, 480, 504); win.style.background = `rgba(255,255,255,${lerp(.62, .97, solid)})`;
  }
  if (show(star, on(465.4, 547))) { let [x, y, r, rot] = M.STAR(f); if (f < 503) y = M.FEATURE.windowY(f) + 2.5; const hi = prog(f, 506, 520) * (f < 521.5); starStops.forEach((e, i) => e.setAttribute('stop-color', mix(theme.star, theme.starHi, hi * [.35, 1, .45][i]))); starPath.setAttribute('d', starD(x, y, Math.max(.01, r), rot)); star.style.opacity = f > 538 ? lerp(1, .8, prog(f, 538, 544)) : 1; }
  // 6 ── phone
  if (show(sPhone, on(C.phone, C.payoff))) paintPhone(f);
  // 7 ── payoff
  if (show(sPay, on(C.payoff, C.logo))) {
    const P = M.PAYOFF, sc = P.scroll(f);
    if (show(rings, f < 679)) { [[r1, P.ringL(f)], [r2, P.ringR(f)]].forEach(([c, [x, y, r]]) => { c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', r); }); rings.style.opacity = P.ringA(f); }
    if (show(pay, f < 681)) { at(pay, 957, 540, P.scale(f)); pay.style.opacity = P.opacity(f); const t = prog(f, 640, 668); payA.style.backgroundImage = `linear-gradient(90deg, ${mix(theme.gradDeep, theme.gradB, t * .8)} 0%, ${mix(theme.headB, theme.gradB, t)} ${lerp(55, 80, t)}%, ${theme.headB} 100%)`; }
    notes.forEach((n, i) => { const c = P.cards[i], [x, y, w] = c.rect(f), Y = y + sc * c.k; if (!show(n, f >= [666, 670, 657, 655][i] && Y < 1085 && Y > -300)) return; n.style.transform = `translate(${x}px,${Y}px) scale(${w / 795})`; n.style.opacity = i === 2 ? clamp(prog(f, 657, 667) * .95 + .05) : 1; });
    const gx = P.ui(f), sh = P.uiShift(f); if (show(ghosts.layer, gx > 0)) {
      ghosts.layer.style.opacity = gx; ghosts.mobile.style.opacity = .62; ghosts.top.style.transform = `translate(858px,${-177 - sh * .5 + sc}px)`; ghosts.mobile.style.transform = `translate(${52 - sh * .7}px,${-171 - sh * .3 + sc}px)`; ghosts.dash.style.transform = `translate(${-18 - sh * .9}px,${805 + sh + sc * 1.02}px)`;
    }
    if (show(ghosts.activity, f >= 674)) { const [x, y, w] = P.activity(f); ghosts.activity.style.transform = `translate(${x}px,${y + sc}px) scale(${w / 608})`; ghosts.activity.style.opacity = prog(f, 674, 680); }
  }
  // 8 ── logo
  if (show(sLogo, f >= C.logo)) {
    at(logo, 960, M.LOGO.y(f) + 3, 1); logo.style.opacity = M.LOGO.a(f); at(tag, 959, 634, 1);
    const W = M.LOGO.word, step = Math.min(W.step, 9 / Math.max(1, words.length - 1)); words.forEach((w, i) => { const t = f - W.start - i * step; w.style.transform = `translateY(${W.y(t)}px)`; w.style.opacity = W.a(t); });
  }
  if (show(black, f > 810)) black.style.opacity = M.LOGO.fade(f);
}

function paintPhone(f) {
  const P = M.PHONE, t = theme; ctx.clearRect(0, 0, 1920, 1080); ctx2.clearRect(0, 0, 1920, 1080);
  const [lx, ly] = P.circleL(f), lr = P.circleLR(f), [rx, ry, rr] = P.circleR(f);
  let g = ctx.createLinearGradient(lx - 200, ly - lr * .55, lx + 560, ly - lr * .42); g.addColorStop(0, t.circleA); g.addColorStop(1, t.circleB); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.fill();
  const edge = rx - rr; g = ctx.createLinearGradient(edge, 0, edge + 300, 40); const soft = 1 - prog(f, 578, 590);
  g.addColorStop(0, soft > 0 ? mix(t.circleC, '#eaf0f8', soft * .62) : t.circleC); g.addColorStop(.55, t.circleC); g.addColorStop(1, t.circleC); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(rx, ry, rr, 0, 7); ctx.fill();
  ctx.save(); ctx.clip(); g = ctx.createLinearGradient(0, 560, 0, 1100); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(${rgb(t.circleA).join(',')},.17)`); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); ctx.restore();
  phone.layer.style.opacity = prog(f, 521, 523);
  if (f >= 522 && f < 594.5) {
    const rise = RM.rise(f), b = RM.blue(f), sb = RM.steelBack(f), w = RM.white(f), D = ribbons.draw, u = rise * .25;
    if (f < 586) D(ctx, 'steelBack', sb[0], sb[1], 0, rise * 1.02);
    D(ctx, 'blue', b[0], b[1], RM.blueX(f) - u * prog(f, 526, 532), rise * 1.05 - RM.blueX(f) * .06, f);
    if (f < 583.5) D(ctx, 'white', w[0], w[1], -u * prog(f, 526, 532), rise, f);
    if (f < 585) D(ctx2, 'steelFront', 0, RM.steelFront(f), prog(f, 580, 586) * 34, rise * .7);
  }
  if (f >= 582.5 && f < 594) ribbons.shard(ctx, SHARDS.white(f), '#ffffff');
  if (f >= 585 && f < 603) { ctx.globalAlpha = 1 - prog(f, 600, 603); ribbons.shard(ctx, SHARDS.steel(f), t.steelHi, 8); ctx.globalAlpha = 1; }
  const q = P.quad(f), Q = [0, 2, 4, 6].map(i => [q[i], q[i + 1]]), [dx, dy] = P.depth(f), n = phone.shells.length;
  phone.shells.forEach((s, i) => { const k = 1 - i / n, gx = dx * k, gy = dy * k; s.style.transform = quadMatrix(470, 980, Q.map(([x, y], c) => [x + gx, y + gy * (c < 2 ? .35 : 1)])); });
  phone.root.style.transform = quadMatrix(470, 980, Q); phone.dim.style.opacity = P.dim(f);
  phone.msgs.forEach((m, i) => {
    const s = P.chat[i], a = prog(f, s, s + 3), w = prog(f, s + (i ? 1.5 : 1), s + (i ? 8 : 5), ease.outCubic), b = prog(f, s + 2, s + (i === 2 ? 26 : i ? 12 : 10)), tx = prog(f, s + (i === 2 ? 12 : 5), s + (i === 2 ? 26 : 12));
    const st = i === 1 ? 566 : s; m.chip.style.opacity = prog(f, st, st + 6); m.label.style.opacity = i === 1 ? prog(f, 586, 592) : a;
    m.bubble.style.opacity = b; m.bubble.style.transform = `scaleX(${lerp(.35, 1, w)})`; m.text.style.opacity = tx;
  });
  heads.forEach((h, i) => { const d = i; show(h, f >= 590 + i * 1.4) && (h.style.transform = `translate(${HX[i] + P.headX(f - [0, 1, 2.6][i])}px,${HY[i] + P.headOut[i](f)}px) translate(0,-50%)`, h.style.opacity = prog(f, 589.5 + d * 2, 599.5 + d * 2.1)); });
}

window.seek = async f => { seek(f); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); };
window.TOTAL = M.TOTAL; window.FPS = M.FPS; window.ready = true;
if (new URLSearchParams(location.search).has('play')) { const t0 = performance.now(); const loop = () => { seek(((performance.now() - t0) / 1000 * M.FPS) % M.TOTAL); requestAnimationFrame(loop); }; loop(); } else seek(+(new URLSearchParams(location.search).get('f') || 0));
