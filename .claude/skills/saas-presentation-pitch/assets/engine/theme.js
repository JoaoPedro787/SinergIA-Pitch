// Brand recolouring. Every blue in the reference is a token; a new brand colour rotates hue and scales chroma of all of
// them together in OKLCH, so the light/dark relationships that give the video its look are preserved.
const REF = '#1b5bfe';
const toLin = c => (c /= 255) <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
const toS = c => Math.round(255 * Math.min(1, Math.max(0, c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055)));
export const rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const hex = a => '#' + a.map(v => v.toString(16).padStart(2, '0')).join('');
function oklch(h) {
  const [r, g, b] = rgb(h).map(toLin);
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  const L = .2104542553 * l + .793617785 * m - .0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s;
  return [L, Math.hypot(A, B), Math.atan2(B, A)];
}
function lin([L, C, H]) {
  const A = C * Math.cos(H), B = C * Math.sin(H), l = (L + .3963377774 * A + .2158037573 * B) ** 3, m = (L - .1055613458 * A - .0638541728 * B) ** 3, s = (L - .0894841775 * A - 1.291485548 * B) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s];
}
function fromOklch(c) { // reduce chroma until inside sRGB
  let [L, C, H] = c;
  for (let i = 0; i < 40 && lin([L, C, H]).some(v => v < -.002 || v > 1.002); i++) C *= .95;
  return hex(lin([L, C, H]).map(toS));
}
export function makeTheme(primary = REF, overrides = {}) {
  const same = primary.toLowerCase() === REF, [L0, C0, H0] = oklch(REF), [L1, C1, H1] = oklch(primary);
  const k = C1 / C0, dL = (L1 - L0) * .45;       // move lightness only part of the way: text on these fills must stay readable
  // hue distance between tokens is compressed: cyan-vs-indigo reads as one blue family, the same spread around green or orange would not
  const spread = .35, near = d => Math.atan2(Math.sin(d), Math.cos(d));
  const c = h => { if (same) return h; const [L, C, H] = oklch(h); const mid = 4 * L * (1 - L); return fromOklch([Math.min(.985, L + dL * mid), C * k, H1 + near(H - H0) * spread]); };
  const t = {
    flash: '#1b5bfe', pillA: '#2970ff', pillB: '#2b43fd', pillInk: '#0b2f8f', ball: '#2ab0fd',
    gradA: '#1595ea', gradB: '#0c7dd1', gradDeep: '#073a63', gradSky: '#21a2d4', gradMid: '#116f9c', headA: '#1b59e8', headB: '#1e8bea', headC: '#68b0e9', headD: '#2c5f8f',
    folder: '#1a5fd8', folderFront: '#3a82dd', cardLine: '#6f86f7', cardIcon: '#4653f0', cursor: '#0537b0', halo: '#e1edfc',
    panelTop: '#b5bbff', panelBottom: '#3ea6fb', navActive: '#4a72f5', wave: '#c3d1ff', button: '#1a6fc4',
    bgTint: '#7ca8df', star: '#3a33f0', starHi: '#6f69ff',
    circleA: '#2c88f2', circleB: '#8cbef9', circleC: '#9ccafb', ringA: '#5f9ff0', ringB: '#a9cdf9',
    ribbon: '#0050ff', ribbonHi: '#2e6aff', ribbonLo: '#0034b8', steel: '#3f66bf', steelHi: '#5b88f0', steelLo: '#2b529f', steelGlow: '#7cc0ff',
    chatAi: '#1c55d4', chatIcon: '#0b3fe0', bell: '#0f6bff', logo: '#0023fe', dashA: '#4a45ea', dashB: '#1005f0', dashNav: '#2d60ff', dashInk: '#343c6a', dashMute: '#718ebf', dashBg: '#f3f5fb',
  };
  for (const key in t) t[key] = overrides[key] || c(t[key]);
  if (!same) { t.flash = primary; if (L1 < .74) t.logo = primary; } // the two biggest brand moments use the exact brand colour
  // secondary data colours stay fixed unless overridden: they exist to contrast with the brand colour
  const metal = same ? { phoneEdge: '#d5e6f9', phoneMid: '#a9c3e2', phoneDark: '#8fa9c6' } : { phoneEdge: '#e4e6ea', phoneMid: '#bcc1c9', phoneDark: '#9da3ac' };
  return { ...metal, teal: '#16dbcc', magenta: '#e600e0', navy: '#343c6a', green: '#33c9a7', lime: '#b5e61d', ...t, ...overrides };
}
