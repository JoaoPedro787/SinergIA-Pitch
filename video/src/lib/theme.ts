// Paleta: todas as cores da referência giram juntas em OKLCH até o violeta do SinergIA,
// preservando as relações de claro e escuro que dão o visual do vídeo.
import type React from "react";

export const VIOLETA = "#7C3AED";
export const MAGENTA = "#DB2777";
export const LARANJA = "#F97316";
export const GRADIENTE = `linear-gradient(120deg, ${VIOLETA}, ${MAGENTA} 55%, ${LARANJA})`;
export const TINTA = "#000000";
/** Cores reais dos agentes no produto. */
export const AGENTE = { a1: "#3B82F6", a2: "#10B981", a3: "#F97316" };

const REF = "#1b5bfe";

type RGB = [number, number, number];
export const rgb = (h: string): RGB => {
  const x = h.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16)) as RGB;
};
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const mixRgb = (a: RGB, b: RGB, t: number): RGB =>
  a.map((v, i) => Math.round(v + (b[i] - v) * clamp01(t))) as RGB;
export const mix = (a: string, b: string, t: number) =>
  `rgb(${mixRgb(rgb(a), rgb(b), t).join(",")})`;

const toLin = (c: number) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const toS = (c: number) =>
  Math.round(
    255 * clamp01(c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055),
  );
const hex = (a: number[]) =>
  "#" + a.map((v) => v.toString(16).padStart(2, "0")).join("");

const oklch = (h: string) => {
  const [r, g, b] = rgb(h).map(toLin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), Math.atan2(B, A)] as const;
};
const lin = (L: number, C: number, H: number) => {
  const A = C * Math.cos(H);
  const B = C * Math.sin(H);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};
const fromOklch = (L: number, C0: number, H: number) => {
  let C = C0; // reduz o croma até caber no sRGB
  for (
    let i = 0;
    i < 40 && lin(L, C, H).some((v) => v < -0.002 || v > 1.002);
    i++
  )
    C *= 0.95;
  return hex(lin(L, C, H).map(toS));
};

const BASE = {
  pillA: "#2970ff",
  pillB: "#2b43fd",
  pillInk: "#0b2f8f",
  ball: "#2ab0fd",
  gradA: "#1595ea",
  gradB: "#0c7dd1",
  gradDeep: "#073a63",
  headA: "#1b59e8",
  headB: "#1e8bea",
  headC: "#68b0e9",
  headD: "#2c5f8f",
  folder: "#1a5fd8",
  folderFront: "#3a82dd",
  cardLine: "#6f86f7",
  cardIcon: "#4653f0",
  cursor: "#0537b0",
  halo: "#e1edfc",
  panelTop: "#b5bbff",
  panelBottom: "#3ea6fb",
  wave: "#c3d1ff",
  bgTint: "#7ca8df",
  star: "#3a33f0",
  starHi: "#6f69ff",
  circleA: "#2c88f2",
  circleB: "#8cbef9",
  circleC: "#9ccafb",
  ringA: "#5f9ff0",
  ringB: "#a9cdf9",
  steel: "#3f66bf",
  steelHi: "#5b88f0",
  steelLo: "#2b529f",
  steelGlow: "#7cc0ff",
};
export type Token = keyof typeof BASE;

const makeTheme = (): Record<Token, string> => {
  const [L0, C0, H0] = oklch(REF);
  const [L1, C1, H1] = oklch(VIOLETA);
  const k = C1 / C0;
  const dL = (L1 - L0) * 0.45;
  const near = (d: number) => Math.atan2(Math.sin(d), Math.cos(d));
  return Object.fromEntries(
    Object.entries(BASE).map(([key, h]) => {
      const [L, C, H] = oklch(h);
      const mid = 4 * L * (1 - L);
      return [
        key,
        fromOklch(
          Math.min(0.985, L + dL * mid),
          C * k,
          H1 + near(H - H0) * 0.35,
        ),
      ];
    }),
  ) as Record<Token, string>;
};
// as maiores áreas de cor usam os tons exatos da marca (primária, primária escura e o claro da mesma família)
export const tema: Record<Token, string> = {
  ...makeTheme(),
  pillA: "#8B5CF6",
  pillB: "#6D28D9",
  star: "#6D28D9",
  starHi: "#8B5CF6",
};

/** Variáveis CSS usadas por style.css. */
export const temaCss = {
  ...Object.fromEntries(Object.entries(tema).map(([k, v]) => ["--" + k, v])),
  "--violeta": VIOLETA,
} as React.CSSProperties;
