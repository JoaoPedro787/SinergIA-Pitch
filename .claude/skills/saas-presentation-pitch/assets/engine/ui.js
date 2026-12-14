// DOM builders for the product surfaces. All geometry is in the pixel space of the reference's resting frames.
import { el, esc, css, fit } from './core.js';
import { icon, art, CURSOR } from './icons.js';

const T = (p, x, y, text, size, weight = 500, color, extra = {}) => { // y = vertical centre
  const e = el('div', 't', p, esc(text));
  return css(e, { left: x + 'px', top: y - size / 2 + 'px', fontSize: size + 'px', fontWeight: weight, color: color || '', ...extra });
};
const TR = (p, xr, y, text, size, weight, color, extra = {}) => css(T(p, 0, y, text, size, weight, color, extra), { left: 'auto', right: `calc(100% - ${xr}px)` });
const TC = (p, xc, y, text, size, weight, color, extra = {}) => T(p, xc, y, text, size, weight, color, { transform: 'translateX(-50%)', ...extra });
const ic = (p, x, y, size, name, color) => css(el('div', 't', p, icon(name)), { left: x - size / 2 + 'px', top: y - size / 2 + 'px', width: size + 'px', height: size + 'px', color });
const box = (p, x, y, w, h, o = {}) => css(el('div', 'box', p), { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', ...o });
const maxW = (e, w, size) => { fit(e, w, size); return e; };

export function buildCursor(p) { return el('div', 'o cursor', p, CURSOR); }

export function buildFolder(parent, cfg) {
  const f = el('div', 'o folder', parent), back = el('div', 'back', f);
  const cards = [2, 1, 0].map(i => { const c = el('div', 'card', f); c.innerHTML = `<i></i><b>${esc(cfg.card)}</b><s>${art(cfg.art)}</s>`; c.dataset.i = i; return c; }).reverse();
  cards.forEach(c => maxW(c.querySelector('b'), 300, 20));
  const wrap = el('div', 'frontwrap', f), front = el('div', 'front', wrap), glass = el('div', 'glass', front);
  // frosted glass = a blurred copy of what is behind it (backdrop-filter ignores clip-path, and the tab needs one)
  el('div', 'tint', glass); const ghosts = [...f.querySelectorAll('.card')].map(c => { const g = c.cloneNode(true); g.dataset.i = c.dataset.i; glass.appendChild(g); return g; });
  const label = el('div', 'label', f, `${esc(cfg.title)}<span>${esc(cfg.subtitle)}</span>`); maxW(label, 430, 36);
  const gear = el('div', 'gear', f, icon('gearLine'));
  return { root: f, back, cards, ghosts, glass, wrap, front, label, gear };
}

export function buildPanel(parent, app) {
  const p = el('div', 'o panel', parent), clip = el('div', 'waveclip', p), wave = el('div', 'abs', clip); css(wave, { inset: 0 });
  el('div', 'sep', p);
  app.nav.slice(0, 9).forEach((n, i) => {
    const y = 128 + i * 62.6, on = i === (app.active || 0) ? ' on' : '';
    css(el('div', 'ni' + on, p, icon(n.icon)), { left: '69px', top: y + 'px' });
    const t = css(el('div', 'nav' + on, p, esc(n.label)), { left: '113px', top: y + 'px' }); maxW(t, 160, 20.5);
    if (on) css(el('div', 'bar', p), { top: y + 'px' });
  });
  maxW(el('div', 'help', p, esc(app.help)), 225, 20); maxW(el('div', 'upg', p, esc(app.upgrade)), 189, 17.5);
  const drop = el('div', 'drop', p), dash = el('div', 'abs', drop, '<svg><rect rx="18" fill="none" stroke="#c9ccd2" stroke-width="3.200" stroke-dasharray="11 9"/></svg>'); css(dash, { inset: 0 });
  const prompt = el('div', 'abs', drop); css(prompt, { inset: 0 });
  const sel = el('div', 'sel', prompt, `<i>${icon('upload')}</i>${esc(app.button)}`); maxW(sel, 620, 29);
  el('div', 'or', prompt, esc(app.or)); maxW(el('div', 'dt', prompt, esc(app.prompt)), 690, 25);
  el('div', 'edge', p);
  return { root: p, wave, drop, rect: dash.querySelector('rect'), prompt };
}

const avatar = (p, x, y, d, src) => {
  const a = css(el('div', 'abs', p), { left: x - d / 2 + 'px', top: y - d / 2 + 'px', width: d + 'px', height: d + 'px', borderRadius: '99px', overflow: 'hidden', background: 'linear-gradient(160deg,#9fc9c2,#4f8f88)' });
  a.innerHTML = src ? `<img src="${esc(src)}" style="width:100%;height:100%;object-fit:cover">`
    : '<svg viewBox="0 0 60 60"><path d="M17 46c-3-14-3-36 13-36s16 22 13 36z" fill="#3a2a26"/><path d="M8 62c1-12 9-16 22-16s21 4 22 16z" fill="#e9eef2"/><path d="M25 38h10v10c-2 4-8 4-10 0z" fill="#d9a98c"/><ellipse cx="30" cy="28" rx="9.500" ry="12" fill="#eebf9f"/><path d="M20 27c0-12 6-14 10-14s10 2 10 14c-3-3-6-8-8-9-3 4-8 7-12 9z" fill="#3a2a26"/></svg>';
};
const creditCard = (p, x, y, s, c, dark) => {
  const k = css(el('div', 'cc', p), { left: x + 'px', top: y + 'px', width: 349 + 'px', height: 233 + 'px', transform: `scale(${s})`, transformOrigin: '0 0', background: dark ? 'linear-gradient(107deg, var(--dashA) 2.600%, var(--dashB) 101%)' : '#fff', border: dark ? 'none' : '1.500px solid #e3e9f2', color: dark ? '#fff' : 'var(--dashInk)' });
  const mute = dark ? 'rgba(255,255,255,.75)' : 'var(--dashMute)';
  T(k, 26, 32, c.label, 13, 500, mute); maxW(T(k, 26, 51, c.value, 21, 600), 230, 21);
  T(k, 26, 102, c.a[0], 13, 500, mute); maxW(T(k, 26, 121, c.a[1], 15.5, 600), 145, 15.5);
  T(k, 183, 102, c.b[0], 13, 500, mute); maxW(T(k, 183, 121, c.b[1], 15.5, 600), 145, 15.5);
  const g = css(el('div', 'abs', k), { left: '290px', top: '26px', width: '36px', height: '32px', color: dark ? '#fff' : '#343434' });
  g.innerHTML = `<svg viewBox="0 0 36 32"><rect width="36" height="32" rx="9" fill="currentColor"/><path d="M0 11h9q4 0 4 5t-4 5H0M36 11h-9q-4 0-4 5t4 5h9M13 0v6q0 4 5 4t5-4V0M13 32v-6q0-4 5-4t5 4v6" fill="none" stroke="${dark ? '#4a45ea' : '#fff'}" stroke-width="1.800"/></svg>`;
  css(el('div', 'abs', k), { left: 0, right: 0, bottom: 0, height: '69px', background: dark ? 'linear-gradient(rgba(255,255,255,.17), rgba(255,255,255,0))' : 'none', borderTop: dark ? 'none' : '1.500px solid #e3e9f2' });
  maxW(T(k, 26, 199, c.footer, 22, 600), 245, 22);
  [282, 299].forEach(l => css(el('div', 'abs', k), { left: l + 'px', top: '184px', width: '28px', height: '28px', borderRadius: '28px', background: dark ? 'rgba(255,255,255,.52)' : 'rgba(145,153,175,.5)' }));
};
const arc = (cx, cy, r0, r1, a0, a1) => { // degrees, 0 = up, clockwise
  const P = (r, a) => { const t = (a - 90) * Math.PI / 180; return `${(cx + r * Math.cos(t)).toFixed(2)} ${(cy + r * Math.sin(t)).toFixed(2)}`; }, big = a1 - a0 > 180 ? 1 : 0;
  return `M${P(r1, a0)}A${r1} ${r1} 0 ${big} 1 ${P(r1, a1)}L${P(r0, a1)}A${r0} ${r0} 0 ${big} 0 ${P(r0, a0)}Z`;
};

export function buildWindow(parent, d, app) {
  const win = el('div', 'o win', parent);
  if (d.image) { el('img', 'shot', win).src = d.image; return win; }
  const w = el('div', 'dash', win); el('div', 'hd', w); el('div', 'bd', w);
  css(el('div', 'abs', w), { left: 0, top: 0, width: '257px', bottom: 0, background: 'rgba(255,255,255,.3)' });
  if (d.logoImage) css(el('img', 'abs', w), { left: '44px', top: '42px', height: '38px' }).src = d.logoImage;
  else {
    css(el('div', 'abs', w, '<svg viewBox="0 0 38 34" fill="none" stroke="var(--dashB)" stroke-width="3.400"><path d="M9 9V6.500A4.500 4.500 0 0 1 13.500 2h17A4.500 4.500 0 0 1 35 6.500v12a4.500 4.500 0 0 1-4.500 4.500"/><rect x="2" y="9" width="28" height="22" rx="4.500"/><path d="M3 16h26"/><path d="M19 24.500h5" stroke="#ff4bb8" stroke-linecap="round"/></svg>'), { left: '45px', top: '43px', width: '38px', height: '34px' });
    maxW(T(w, 91, 60, d.logo, 25.5, 800, 'var(--dashInk)', { letterSpacing: '-.02em' }), 150, 25.5);
  }
  app.nav.slice(0, 9).forEach((n, i) => {
    const y = 155 + i * 63.5, on = i === (app.active || 0);
    ic(w, 64, y, 29, n.icon, on ? 'var(--dashNav)' : '#a3a3a3'); maxW(T(w, 103, y, n.label, 18.5, 500, on ? 'var(--dashNav)' : '#a7a7a7'), 145, 18.5);
    if (on) css(el('div', 'abs', w), { left: '7px', top: y - 30 + 'px', width: '7px', height: '60px', borderRadius: '0 9px 9px 0', background: 'var(--dashNav)' });
  });
  maxW(T(w, 298, 61, d.title, 29, 600), 560, 29);
  css(el('div', 'abs', w), { left: '898px', top: '37px', width: '255px', height: '50px', borderRadius: '40px', background: '#f5f7fa' });
  ic(w, 933, 61, 22, 'search', '#718ebf'); maxW(T(w, 958, 61, d.search, 15.5, 400, '#8ba3cb'), 175, 15.5);
  [[1207, 'gear', '#718ebf'], [1287, 'bell', '#fe5c73']].forEach(([x, n, c]) => { css(el('div', 'abs', w), { left: x - 24 + 'px', top: '37px', width: '48px', height: '48px', borderRadius: '48px', background: '#f5f7fa' }); ic(w, x, 61, 27, n === 'gear' ? 'gearLine' : n, c); });
  avatar(w, 1378, 61, 60, d.avatar);
  maxW(T(w, 298, 150, d.cardsTitle, 22.5, 600), 560, 22.5); TR(w, 1021, 152, d.seeAll, 17, 600);
  creditCard(w, 298, 182, 1, d.cards[0], true); creditCard(w, 678, 182, 1, d.cards[1], false);
  maxW(T(w, 1058, 150, d.listTitle, 22.5, 600), 340, 22.5); box(w, 1058, 182, 350, 233);
  const tones = { up: '#41d4a8', down: '#fe5c73' }, chips = [['#fff5d9', '#ffbb38'], ['#e7edff', 'var(--dashNav)'], ['#dcfaf8', 'var(--teal)']];
  d.list.slice(0, 3).forEach((r, i) => {
    const y = 234 + i * 64.6; css(el('div', 'abs', w), { left: '1083px', top: y - 27 + 'px', width: '54px', height: '54px', borderRadius: '54px', background: chips[i][0] }); ic(w, 1110, y, 25, r.icon, chips[i][1]);
    maxW(T(w, 1155, y - 12, r.title, 16, 500, '#232323'), 170, 16); T(w, 1155, y + 14, r.sub, 15, 400, '#718ebf'); TR(w, 1384, y, r.value, 16, 500, tones[r.tone] || '#718ebf');
  });
  maxW(T(w, 298, 454, d.chartTitle, 22.5, 600), 560, 22.5); box(w, 298, 485, 730, 319);
  css(el('div', 'abs', w), { left: '800px', top: '514px', width: '15px', height: '15px', borderRadius: '9px', background: 'var(--teal)' }); T(w, 825, 521, d.legend[0], 15.5, 400, '#718ebf');
  css(el('div', 'abs', w), { left: '905px', top: '514px', width: '15px', height: '15px', borderRadius: '9px', background: '#ff82ac' }); T(w, 930, 521, d.legend[1], 15.5, 400, '#718ebf');
  const top = 560, base = 743, hi = Math.max(...d.bars.flatMap(b => [b.a, b.b]));
  for (let i = 0; i < 6; i++) css(el('div', 'abs', w), { left: '385px', width: '612px', top: top + i * (base - top) / 5 + 'px', height: '1.500px', background: '#f3f3f5' });
  ['500', '400', '300', '200', '100', '0'].forEach((t, i) => TR(w, 372, top + i * (base - top) / 5, d.axis?.[i] ?? t, 13.5, 400, '#718ebf'));
  d.bars.slice(0, 7).forEach((b, i) => {
    const x = 392 + i * 90; [[b.a, 'var(--dashB)', 0], [b.b, 'var(--teal)', 27]].forEach(([v, c, o]) => { const h = 176 * v / hi; css(el('div', 'abs', w), { left: x + o + 'px', top: base - h + 'px', width: '15px', height: h + 'px', borderRadius: '15px', background: c }); });
    TC(w, x + 21, 769, b.label, 14, 400, '#718ebf');
  });
  maxW(T(w, 1058, 454, d.pieTitle, 22.5, 600), 340, 22.5); box(w, 1058, 485, 350, 319);
  const pie = css(el('div', 'abs', w), { left: '1058px', top: '485px', width: '350px', height: '319px', color: '#fff' }), tot = d.pie.reduce((s, p) => s + p.value, 0), cols = ['var(--navy)', '#fc7900', 'var(--dashB)', 'var(--magenta)'];
  let a = -48, svg = '';
  d.pie.slice(0, 4).forEach((s, i) => { const a1 = a + 360 * s.value / tot, m = (a + a1) / 2, t = (m - 90) * Math.PI / 180, ox = 6 * Math.cos(t), oy = 6 * Math.sin(t), r = [123, 112, 112, 126][i]; svg += `<path transform="translate(${ox} ${oy})" d="${arc(170, 165, 0, r, a, a1)}" fill="${cols[i]}"/>`; pie._l = (pie._l || []).concat([[170 + 78 * Math.cos(t), 165 + 78 * Math.sin(t), s]]); a = a1; });
  pie.innerHTML = `<svg viewBox="0 0 350 319">${svg}</svg>`;
  pie._l.forEach(([x, y, s]) => { TC(pie, x, y - 9, Math.round(100 * s.value / tot) + '%', 16.5, 700, '#fff'); TC(pie, x, y + 11, s.label, 13.5, 600, '#fff'); });
  T(w, 298, 842, d.footer[0], 22.5, 600); T(w, 773, 842, d.footer[1], 22.5, 600); box(w, 298, 873, 433, 200); box(w, 773, 873, 635, 200);
  return win;
}

export function buildFloats(parent, d) {
  const card = (w, h, r, img) => { const e = css(el('div', 'o float', parent), { width: w + 'px', height: h + 'px', borderRadius: r + 'px' }); if (img) el('img', 'shot', e).src = img; return e; };
  const f = d.floats, out = {};
  { // line/bar card, left
    const c = out.sales = card(293, 255, 10, f.sales.image), s = f.sales; if (!s.image) {
      T(c, 13, 21, s.title, 11, 500, '#55555c'); const v = maxW(T(c, 13, 41.5, s.value, 18, 700, '#0c0c10', { letterSpacing: '-.03em' }), 92, 18);
      const b = T(c, 107, 43, s.badge, 8.5, 700, '#fff', { background: 'var(--green)', padding: '5px 8px', borderRadius: '20px', top: '33px' }); TR(c, 250, 33.5, s.range, 10, 700, '#17171c', { letterSpacing: '-.03em' }); ic(c, 265, 33, 15, 'calendar', '#55555c');
      s.axis.forEach((t, i) => T(c, 12, 82 + i * 63, t, 10.5, 500, '#77777f'));
      css(el('div', 'abs', c), { left: '145px', top: '87px', width: '36px', height: '128px', borderRadius: '8px', background: 'linear-gradient(var(--lime) 19%, var(--green) 19%)' });
      s.days.forEach((t, i) => TC(c, 60 + i * 51, 235, t, 10.5, i === 2 ? 700 : 500, i === 2 ? '#111' : '#66666e', { letterSpacing: '-.02em' }));
      const p = css(el('div', 'abs', c), { left: '158px', top: '95px', width: '130px', height: '69px', background: '#fff', borderRadius: '8px', boxShadow: '0 5px 18px rgba(40,50,90,.2)' });
      s.breakdown.slice(0, 3).forEach((r, i) => { const y = 14 + i * 20.5; css(el('div', 'abs', p), { left: '7px', top: y - 2.500 + 'px', width: '5px', height: '5px', borderRadius: '5px', background: ['var(--green)', 'var(--lime)', '#fff'][i] }); T(p, 15, y, r[0], 9.5, 500, '#6a6a73'); TR(p, 111, y, r[1], 9.5, 700, '#111', { letterSpacing: '-.04em' }); });
    }
  }
  { // donut card
    const c = out.report = card(238, 221, 8, f.report.image), s = f.report; if (!s.image) {
      maxW(T(c, 11, 19, s.title, 14.5, 700, '#0c0c10', { letterSpacing: '-.03em' }), 140, 14.5); TR(c, 209, 19, s.filter, 13, 500, '#55555c'); css(el('div', 't', c, '<svg viewBox="0 0 12 12" fill="none" stroke="#55555c" stroke-width="1.600"><path d="M2 4l4 4 4-4"/></svg>'), { left: '215px', top: '13px', width: '12px', height: '12px' });
      const g = css(el('div', 'abs', c), { left: 0, top: 0, width: '238px', height: '221px' }), tot = s.slices.reduce((a, b) => a + b.value, 0); let a = 0, svg = ''; const L = [];
      s.slices.slice(0, 3).forEach((q, i) => { const a1 = a + 360 * q.value / tot, t = ((a + a1) / 2 - 90) * Math.PI / 180; svg += `<path d="${arc(117, 120, 30, 66, a, a1)}" fill="${['var(--green)', 'var(--lime)', '#f1f1f3'][i]}"/>`; L.push([117 + 67 * Math.cos(t), 120 + 67 * Math.sin(t), q]); a = a1; });
      g.innerHTML = `<svg viewBox="0 0 238 221">${svg}</svg>`;
      L.forEach(([x, y, q]) => { css(el('div', 'abs', c), { left: x - 24 + 'px', top: y - 24 + 'px', width: '48px', height: '48px', borderRadius: '48px', background: '#fff', boxShadow: '0 3px 12px rgba(40,50,90,.12)' }); TC(c, x, y - 6, Math.round(100 * q.value / tot) + '%', 12.5, 700, '#111', { letterSpacing: '-.04em' }); TC(c, x, y + 8, q.label, 9.5, 500, '#8a8a92'); });
    }
  }
  { // mobile card
    const c = out.phone = card(341, 900, 34, f.mobile.image), s = f.mobile; if (!s.image) {
      css(el('div', 'abs', c), { left: 0, right: 0, top: '128px', bottom: 0, background: 'var(--dashBg)' }); ic(c, 30, 38, 20, 'menu', 'var(--dashInk)'); maxW(TC(c, 161, 38, s.title, 18.5, 600, 'var(--dashInk)'), 190, 18.5); avatar(c, 301, 38, 32, d.avatar);
      css(el('div', 'abs', c), { left: '22px', top: '72px', width: '295px', height: '37px', borderRadius: '30px', background: '#f5f7fa' }); ic(c, 46, 91, 17, 'search', '#718ebf'); T(c, 63, 91, d.search, 12.8, 400, '#8ba3cb');
      maxW(T(c, 22, 155, s.cardsTitle, 14.8, 600, 'var(--dashInk)'), 190, 14.8); TR(c, 317, 156, s.add, 13.5, 600, 'var(--dashInk)');
      creditCard(c, 22, 175, .688, d.cards[0], true); creditCard(c, 282, 175, .66, d.cards[1], false);
      maxW(T(c, 22, 358, s.chartTitle, 14.8, 600, 'var(--dashInk)'), 280, 14.8); box(c, 22, 377, 295, 400, { borderRadius: '20px' });
      [78, 123, 81, 38, 111, 74].forEach((h, i) => css(el('div', 'abs', c), { left: 40 + i * 45.5 + 'px', top: 526 - h + 'px', width: '32px', height: h + 60 + 'px', borderRadius: '9px 9px 0 0', background: i === 4 ? 'var(--teal)' : '#eceef5' }));
      TC(c, 237, 401, s.chartValue, 13.2, 600, 'var(--dashInk)');
    }
  }
  return out;
}

export function buildPhone(parent, c) {
  const g = el('div', 'layer', parent), shells = Array.from({ length: 14 }, (_, i) => { const s = el('div', 'o phone shell', g); s.style.background = i < 2 ? 'var(--phoneDark)' : 'linear-gradient(100deg, var(--phoneEdge), var(--phoneMid) 45%, var(--phoneEdge))'; if (i === 8) s.innerHTML = [[170, 26], [235, 62], [312, 62]].map(([t, h]) => `<div style="position:absolute;left:-1.500px;top:${t}px;width:4px;height:${h}px;background:#27313d;border-radius:3px"></div>`).join(''); return s; });
  const p = el('div', 'o phone', g); el('div', 'body', p);
  if (c.image) { const s = el('div', 'screen', p); el('img', 'shot', s).src = c.image; const dim = css(el('div', 'abs', s), { inset: 0, background: '#14101a' }); notch(p); return { layer: g, shells, root: p, dim, msgs: [] }; }
  const s = el('div', 'screen', p);
  css(el('div', 'abs', s), { left: 0, right: 0, top: '220px', height: '564px', background: '#f5ebe8', borderTop: '1.500px solid #ddd3d0', borderBottom: '1.500px solid #e0d6d3' });
  const line = y => css(el('div', 'abs', s), { left: '22px', right: '22px', top: y + 'px', height: '1.500px', background: '#e6dcd9' }); line(126); line(861); line(903);
  [44, 54, 64].forEach(x => css(el('div', 'abs', s), { left: x - 3 + 'px', top: '89px', width: '6px', height: '6px', borderRadius: '6px', background: '#59555f' }));
  maxW(TC(s, 206, 92, c.title, 22, 400, '#77737d'), 230, 22); css(el('div', 'abs', s), { left: '348px', top: '91px', width: '16px', height: '2px', background: '#59555f' }); css(el('div', 'abs', s, '<svg viewBox="0 0 12 12" stroke="#59555f" stroke-width="1.700"><path d="M1 1l10 10M11 1L1 11"/></svg>'), { left: '386px', top: '85px', width: '13px', height: '13px' });
  css(el('div', 'abs', s), { left: '50px', top: '149px', width: '48px', height: '48px', borderRadius: '48px', background: '#fff8f5', border: '1.500px solid #ece2df' });
  if (c.avatar) css(el('img', 'abs', s), { left: '50px', top: '149px', width: '48px', height: '48px', borderRadius: '48px' }).src = c.avatar; else ic(s, 74, 173, 25, 'chat', 'var(--chatIcon)');
  css(el('div', 'abs', s), { left: '87px', top: '180px', width: '11px', height: '11px', borderRadius: '11px', background: '#1f8f5c' });
  maxW(T(s, 131, 160, c.agent, 20, 500, '#6a6670'), 170, 20); maxW(T(s, 132, 186, c.role, 18, 400, '#7d7983'), 170, 18); ic(s, 342, 171, 31, 'like', '#4b4754'); css(ic(s, 403, 171, 31, 'like', '#4b4754'), { transform: 'scaleY(-1)' });
  const msgs = c.messages.slice(0, 3).map((m, i) => {
    const y = [[267, 281], [402, 416], [534, 548]][i], ai = m.from === 'ai';
    const who = css(el('div', 'who', s), { top: y[0] - 13 + 'px', ...(ai ? { right: '25px' } : { left: '24px' }) });
    who.innerHTML = ai ? `<span>${esc(c.ai)}</span><i>${icon('spark')}</i>` : `<i>${icon('user')}</i><span>${esc(c.you)}</span>`;
    const b = css(el('div', 'bub ' + (ai ? 'ai' : 'user'), s, `<span>${esc(m.text)}</span>`), { top: y[1] + 'px', transformOrigin: ai ? '100% 50%' : '0 50%', ...(ai ? { right: '22px' } : { left: '58px' }) });
    maxW(b, 350, 16.5); if (b.offsetWidth < 180) b.style.minWidth = '182px', b.style.justifyContent = 'center';
    return { who, label: who.querySelector('span'), chip: who.querySelector('i'), bubble: b, text: b.querySelector('span'), ai };
  });
  maxW(T(s, 30, 822, c.placeholder, 19.5, 400, '#7d7983'), 230, 19.5); ic(s, 301, 822, 33, 'smile', '#6a6670'); ic(s, 357, 822, 33, 'clip', '#6a6670'); ic(s, 413, 822, 31, 'send', '#5b5868');
  maxW(TC(s, 230, 882, c.footer, 18, 400, '#77737d'), 390, 18);
  const dim = css(el('div', 'abs', s), { inset: 0, background: '#14101a' }); notch(p);
  return { layer: g, shells, root: p, dim, msgs };
}
function notch(p) { const n = el('div', 'notch', p); [17, 54, 91, 127].forEach(x => (el('i', '', n).style.left = x + 'px')); css(el('div', 'abs', n), { left: '46px', top: 0, width: '72px', height: '7px', borderRadius: '0 0 6px 6px', background: '#1d2027' }); }

export function buildNote(parent, title, text) {
  const n = el('div', 'o note', parent, `<i>${icon('bell')}</i><b>${esc(title)}</b><span>${esc(text)}</span>`);
  maxW(n.querySelector('span'), 600, 26.5); maxW(n.querySelector('b'), 600, 25.5); return n;
}

// Out-of-focus product UI that sits behind the notification pile. Screenshots may replace any of the pieces.
// Everything readable here is derived from the product's own copy, so nothing generic leaks in.
export function buildGhosts(parent, cfg) {
  const p = cfg.payoff, app = cfg.app, db = cfg.dashboard, fl = db.floats || {}, nav = i => app.nav[i % app.nav.length].label;
  const g = el('div', 'layer', parent), G = p.ghost || {}, cols = G.columns || [nav(1), nav(2), nav(3)];
  const top = css(el('div', 'o', g), { width: '716px', height: '330px', background: 'rgba(250,250,250,.72)', borderRadius: '22px', filter: 'blur(2.500px)' });
  avatar(top, 69, 211, 40, G.avatar); T(top, 102, 212, G.person || cfg.chat.agent || cfg.brand.name, 20, 600, '#8d8d93'); T(top, 290, 212, cols[0], 17, 400, '#c5c5ca'); T(top, 410, 212, cols[1], 17, 400, '#c5c5ca'); T(top, 570, 212, cols[2], 17, 400, '#c5c5ca'); css(el('div', 'abs', top), { left: '12px', top: '202px', width: '18px', height: '18px', border: '2px solid #d3e0f7', borderRadius: '5px' });
  const m = css(el('div', 'o', g), { width: '362px', height: '780px', background: 'rgba(238,243,251,.80)', borderRadius: '22px', filter: 'blur(4px)' });
  const mb = (x, y, w, h, c, r = 9) => css(el('div', 'abs', m), { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', background: c, borderRadius: r + 'px' });
  if (G.mobile) el('img', 'shot', m).src = G.mobile; else {
    mb(25, 178, 154, 37, '#c3c9d6', 18); mb(220, 192, 66, 8, '#dde6f2'); css(mb(90, 250, 190, 190, 'transparent', 99), { border: '24px solid #dbe6f3' });
    [[488, 78], [513, 48], [539, 54]].forEach(([y, w]) => mb(43, y, w, 8, '#c7cedb')); mb(25, 570, 310, 120, 'rgba(224,233,246,.5)', 12); mb(42, 586, 91, 28, '#b6bdcc', 14); mb(155, 596, 44, 8, '#d6deea'); mb(252, 596, 40, 8, '#d6deea'); mb(92, 644, 80, 8, '#c7cedb'); mb(92, 660, 62, 6, '#dbe2ec'); mb(268, 650, 54, 9, '#c7cedb');
    [54, 117, 243, 305].forEach(x => mb(x - 10, 717, 20, 20, '#cfd6e1', 6)); mb(150, 706, 60, 42, '#a7adbb', 21);
  }
  const d = css(el('div', 'o', g), { width: '1106px', height: '700px', background: 'rgba(250,250,251,.93)', filter: 'blur(2.200px)', overflow: 'hidden' }), D = G.dashboard || {};
  if (D.image) el('img', 'shot', d).src = D.image; else {
    css(el('div', 'abs', d), { left: '180px', top: '58px', right: 0, bottom: 0, background: '#f5f5f6' }); T(d, 32, 36, D.logo || cfg.brand.name, 17, 700, '#3b3f4a'); css(el('div', 'abs', d), { left: '223px', top: '14px', width: '425px', height: '34px', background: '#f4f4f5', borderRadius: '6px' }); T(d, 265, 30, db.search || '', 14, 400, '#b5b5ba');
    [883, 922].forEach(x => css(el('div', 'abs', d), { left: x - 12 + 'px', top: '18px', width: '24px', height: '24px', borderRadius: '5px', background: '#dfe2e8' })); avatar(d, 967, 31, 28); T(d, 990, 32, D.person || cfg.chat.you || '', 14, 600, '#55585f');
    app.nav.slice(0, 9).forEach((n, i) => { const y = 102 + i * 48.5 + (i > 5 ? 26 : 0); if (!i) css(el('div', 'abs', d), { left: '8px', top: '80px', width: '142px', height: '45px', borderRadius: '7px', background: '#e9eefa' }); T(d, 32, y, n.label, 14, 500, i ? '#a3a6ad' : '#5c7fd0'); });
    T(d, 222, 96, D.title || db.title || cfg.feature.title, 16.5, 600, '#3b3f4a');
    (D.stats || [...(db.cards || []).map(c => [c.label, c.value]), ...(fl.sales?.value ? [[fl.sales.title, fl.sales.value]] : []), ...(fl.mobile?.chartValue ? [[fl.mobile.chartTitle, fl.mobile.chartValue]] : [])]).slice(0, 4).forEach((s, i) => { const x = 222 + i * 218, w = i === 3 ? 209 : 200; css(el('div', 'abs', d), { left: x + 'px', top: '114px', width: w + 'px', height: '101px', background: '#fff', borderRadius: '9px' }); css(el('div', 'abs', d), { left: x + 16 + 'px', top: '143px', width: '44px', height: '44px', borderRadius: '44px', background: '#e0ebf7' }); T(d, x + 70, 149, s[0], 12, 500, '#a9acb3'); maxW(T(d, x + 70, 177, s[1], 19, 700, '#2c2f38'), i < 2 ? 66 : 120, 19); if (i < 2) css(el('div', 'abs', d), { left: x + 140 + 'px', top: '172px', width: '42px', height: '14px', borderRadius: '8px', background: i ? '#f9dedf' : '#dcf2e3' }); });
    css(el('div', 'abs', d), { left: '222px', top: '232px', width: '637px', height: '318px', background: '#fff', borderRadius: '9px' }); T(d, 240, 261, D.chart || db.chartTitle || cfg.feature.title, 16, 700, '#2c2f38'); (D.tabs || ['D', 'W', 'M', 'Y']).forEach((t, i) => T(d, 658 + i * 48, 262, t, 12.5, 600, i === 1 ? '#5c7fd0' : '#bfc2c8'));
    css(el('div', 'abs', d, '<svg viewBox="0 0 540 220"><defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#cfdbec"/><stop offset="1" stop-color="#f6f9fd"/></linearGradient></defs><path d="M0 214L28 128H62L90 112 120 127 138 92 162 87 196 158 228 105H275L285 70 320 98 350 70H390L426 165 480 60 534 34V214Z" fill="url(#gg)"/><path d="M0 214L28 128H62L90 112 120 127 138 92 162 87 196 158 228 105H275L285 70 320 98 350 70H390L426 165 480 60" fill="none" stroke="#b9c9e0" stroke-width="3"/><path d="M480 6V214" stroke="#ccd6e6" stroke-width="2"/><circle cx="480" cy="60" r="6" fill="#fff" stroke="#55719f" stroke-width="3.500"/><rect x="482" y="35" width="48" height="16" rx="5" fill="#7a8495"/></svg>'), { left: '291px', top: '298px', width: '540px', height: '220px' });
    css(el('div', 'abs', d), { left: '870px', top: '232px', width: '208px', height: '318px', background: '#fff', borderRadius: '9px' }); T(d, 884, 261, D.side || fl.mobile?.chartTitle || nav(4), 16, 700, '#2c2f38');
    [136, 197, 114, 55, 153, 28, 16].forEach((h, i) => css(el('div', 'abs', d), { left: 886 + i * 26.700 + 'px', top: 513 - h + 'px', width: '16px', height: h + 'px', borderRadius: '5px', background: 'color-mix(in oklab, var(--steelLo) 82%, white)' })); T(d, 222, 591, D.footer || db.listTitle || nav(5), 16, 700, '#3b3f4a');
  }
  const a = css(el('div', 'o', parent), { width: '608px', height: '217px', background: '#fff', borderRadius: '36px', boxShadow: '0 12px 44px rgba(60,70,110,.08)', filter: 'blur(1.600px)' }), A = p.activity;
  if (A.image) { a.style.overflow = 'hidden'; el('img', 'shot', a).src = A.image; } else {
    maxW(T(a, 32, 52, A.title, 25.5, 600, '#b3b1c0'), 340, 25.5); maxW(T(a, 32, 87, A.subtitle, 25.5, 400, '#d0cedb'), 340, 25.5);
    css(el('div', 'abs', a), { left: '415px', top: '45px', width: '130px', height: '48px', borderRadius: '24px', background: '#f5f6f9' }); css(el('div', 'abs', a), { left: '455px', top: '50px', width: '38px', height: '38px', borderRadius: '38px', background: '#9299aa' }); [['W', 434], ['M', 474], ['Y', 514]].forEach(([t, x], i) => TC(a, x, 69, t, 17, 700, i === 1 ? '#c3c8d3' : '#b9bdc9'));
    [[126, 520, '#858aa6'], [151, 478, '#b5bacd'], [176, 312, '#e5e7ef']].forEach(([y, w, c]) => css(el('div', 'abs', a), { left: '32px', top: y + 'px', width: w + 'px', height: '13px', borderRadius: '7px', background: c }));
  }
  return { layer: g, top, mobile: m, dash: d, activity: a };
}
