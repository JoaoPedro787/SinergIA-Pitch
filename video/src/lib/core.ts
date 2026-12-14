// Primitivas determinísticas: toda animação é função pura do quadro.
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const ease = {
  linear: (t: number) => t,
  outCubic: (t: number) => 1 - (1 - t) ** 3,
  outQuart: (t: number) => 1 - (1 - t) ** 4,
  outExpo: (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t)),
  inCubic: (t: number) => t ** 3,
  inQuart: (t: number) => t ** 4,
  inOut: (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  outBack: (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2,
};

/** Progresso do quadro f entre a e b, de 0 a 1. */
export const prog = (
  f: number,
  a: number,
  b: number,
  e: (t: number) => number = ease.linear,
) => e(clamp((f - a) / (b - a)));

// Trilha de quadros-chave [[quadro, v0, v1, ...], ...], linear entre amostras e fixa fora delas.
// As amostras vêm da medição da referência, então a curva já traz a suavização.
const find = (keys: number[][], f: number) => {
  let lo = 0;
  let hi = keys.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (keys[m][0] <= f) lo = m;
    else hi = m;
  }
  return [keys[lo], keys[hi]] as const;
};

export const trackN =
  (keys: number[][]) =>
  (f: number): number[] => {
    if (f <= keys[0][0]) return keys[0].slice(1);
    if (f >= keys[keys.length - 1][0]) return keys[keys.length - 1].slice(1);
    const [A, B] = find(keys, f);
    const t = (f - A[0]) / (B[0] - A[0]);
    return A.slice(1).map((v, k) => lerp(v, B[k + 1], t));
  };

export const track1 = (keys: number[][]) => {
  const t = trackN(keys);
  return (f: number): number => t(f)[0];
};

export const samples = (f0: number, step: number, values: number[]) =>
  track1(values.map((v, i) => [f0 + i * step, v]));

export type Pt = readonly [number, number];

/** Transformação projetiva: encaixa um elemento w × h no quadrilátero [TL, TR, BR, BL]. */
export const quadMatrix = (
  w: number,
  h: number,
  [p0, p1, p2, p3]: readonly Pt[],
) => {
  const [x0, y0] = p0;
  const [x1, y1] = p1;
  const [x2, y2] = p2;
  const [x3, y3] = p3;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det;
  const k = (dx1 * sy - sx * dy1) / det;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + k * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + k * y3;
  const m = [
    a / w,
    d / w,
    0,
    g / w,
    b / h,
    e / h,
    0,
    k / h,
    0,
    0,
    1,
    0,
    x0,
    y0,
    0,
    1,
  ];
  return `matrix3d(${m.map((v) => +v.toFixed(10)).join(",")})`;
};

/** Margem transparente em volta de objetos em 3D: sem ela, o Chrome serrilha a borda da camada. */
export const FOLGA = 12;
export const quadComFolga = (w: number, h: number, q: readonly Pt[]) =>
  `${quadMatrix(w, h, q)} translate(${-FOLGA}px,${-FOLGA}px)`;

/** Centraliza o elemento em (x, y). A origem da transformação é o canto superior esquerdo. */
export const at = (x: number, y: number, s = 1, r = 0, sy = s) =>
  `translate(${x}px,${y}px) rotate(${r}deg) scale(${s},${sy}) translate(-50%,-50%)`;

/** Chegada com desaceleração exponencial, a curva-padrão do estilo. */
export const arrive = (f: number, start: number, dur = 18) =>
  prog(f, start, start + dur, ease.outExpo);
