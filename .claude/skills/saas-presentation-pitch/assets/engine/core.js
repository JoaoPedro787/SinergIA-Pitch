// Deterministic animation primitives. Every function is a pure function of the frame number.
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = {
  linear: t => t,
  outCubic: t => 1 - (1 - t) ** 3,
  outQuart: t => 1 - (1 - t) ** 4,
  outExpo: t => (t >= 1 ? 1 : 1 - 2 ** (-10 * t)),
  inCubic: t => t ** 3,
  inQuart: t => t ** 4,
  inOut: t => (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  outBack: t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2,
};
// progress of frame f between a and b
export const prog = (f, a, b, e = ease.linear) => e(clamp((f - a) / (b - a)));

// Keyframe track: [[frame, v0, v1, ...], ...] -> f => number | number[]. Linear between samples, held outside.
// Samples come from measuring the reference video, so the curve already contains the easing.
export function track(keys) {
  const single = keys[0].length === 2;
  return f => {
    let i = 0;
    if (f <= keys[0][0]) i = 0;
    else if (f >= keys[keys.length - 1][0]) i = keys.length - 1;
    else {
      let lo = 0, hi = keys.length - 1;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; keys[m][0] <= f ? (lo = m) : (hi = m); }
      const A = keys[lo], B = keys[hi], t = (f - A[0]) / (B[0] - A[0]);
      return single ? lerp(A[1], B[1], t) : A.slice(1).map((v, k) => lerp(v, B[k + 1], t));
    }
    return single ? keys[i][1] : keys[i].slice(1);
  };
}
// Evenly spaced samples starting at frame f0
export const samples = (f0, step, values) => track(values.map((v, i) => [f0 + i * step, ...(Array.isArray(v) ? v : [v])]));

export function el(tag, cls, parent, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  if (parent) parent.appendChild(e);
  return e;
}
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const css = (e, o) => { for (const k in o) e.style[k] = o[k]; return e; };
export const show = (e, on) => { const v = on ? 'visible' : 'hidden'; if (e._v !== v) { e._v = v; e.style.visibility = v; e.style.display = on ? '' : 'none'; } return on; };

// Projective transform: maps a w x h element onto a quad [TL, TR, BR, BL] in stage pixels.
export function quadMatrix(w, h, [p0, p1, p2, p3]) {
  const [x0, y0] = p0, [x1, y1] = p1, [x2, y2] = p2, [x3, y3] = p3;
  const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det, k = (dx1 * sy - sx * dy1) / det;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, d = y1 - y0 + g * y1, e = y3 - y0 + k * y3;
  return `matrix3d(${[a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].map(v => +v.toFixed(10)).join(',')})`;
}

// Natural (untransformed) size of an element, even while hidden
export function natural(e) {
  const d = e.style.display, v = e.style.visibility; e.style.display = '';
  const chain = []; for (let p = e.parentElement; p; p = p.parentElement) if (p.style.display === 'none') { chain.push(p); p.style.display = ''; }
  const r = { w: e.offsetWidth, h: e.offsetHeight };
  chain.forEach(p => (p.style.display = 'none')); e.style.display = d; e.style.visibility = v; return r;
}
// Shrinks font-size (never grows) until the element fits maxW
export function fit(e, maxW, size) {
  e.style.fontSize = size + 'px';
  const { w } = natural(e);
  if (w > maxW) e.style.fontSize = (size * maxW / w) + 'px';
  return parseFloat(e.style.fontSize) / size;
}

// Splits text into per-character spans (words kept together)
export function chars(e, text) {
  e.innerHTML = ''; const out = [];
  String(text).split(' ').forEach((w, i, all) => {
    const ws = el('span', 'w', e);
    for (const c of w) out.push(el('span', 'c', ws, esc(c)));
    if (i < all.length - 1) { e.appendChild(document.createTextNode(' ')); out.push(null); }
  });
  return out;
}
