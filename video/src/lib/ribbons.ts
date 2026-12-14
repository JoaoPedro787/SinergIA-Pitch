// Fitas acetinadas em volta do celular. Formas e tempos portados de saas-presentation-pitch/assets/engine/ribbons.js.
// A fita principal leva o gradiente da marca; as de aço e as brancas seguem a paleta violeta.
import { clamp, lerp, track1, trackN } from "./core";
import { LARANJA, MAGENTA, mixRgb, rgb, tema, VIOLETA } from "./theme";

type Fita = "blue" | "steelBack" | "steelFront" | "white";
type Cor = [number, number, number];

const pts = (s: string) => s.trim().split("\n").map((l) => l.trim().split(/[ ,]+/).map(Number));
const SHAPES: Record<Fita, number[][]> = {
  blue: pts(`94 700 127 945
    100 668 122 912
    120 643 135 884
    160 621 170 855
    230 603 225 834
    300 597 290 822
    370 599 360 818
    440 607 430 820
    500 613 500 825
    560 613 565 827
    620 605 640 822
    680 592 700 812
    737 574 770 793
    900 505 930 700
    1060 445 1080 600
    1165 418 1197 563
    1250 395 1270 562
    1307 380 1340 568
    1360 388 1400 577
    1410 392 1460 586
    1450 388 1500 584
    1500 372 1560 569
    1560 345 1630 540
    1620 308 1700 498
    1680 258 1770 447
    1730 207 1830 400
    1779 149 1887 347`),
  steelBack: pts(`1335 214 1438 323
    1240 253 1300 378
    1137 287 1170 420
    900 350 930 480
    707 368 725 495
    680 367 690 493
    620 362 630 480
    570 348 580 457
    530 325 540 425
    511 298 515 385
    503 285 501 338`),
  steelFront: pts(`503 312 500 335
    503 290 485 290
    511 268 473 235
    530 230 470 180
    565 185 482 125
    610 148 510 80
    660 125 550 42
    710 112 600 16
    740 110 660 6
    763 110 708 6`),
  white: pts(`1305 722 1372 898
    1338 743 1412 918
    1346 768 1413 936
    1325 782 1388 950
    1235 803 1330 972
    1100 832 1200 1000
    950 855 1050 1025
    800 870 900 1045
    700 870 760 1056
    610 862 660 1057
    570 850 612 1050
    557 838 599 1036
    562 820 602 1015
    580 805 622 995
    610 797 655 978
    680 785 725 968
    725 778 772 972
    741 768 787 970
    730 752 779 955
    690 732 735 936
    640 716 685 922
    584 710 628 918`),
};

const PRETO: Cor = [20, 0, 40];
const BRANCO: Cor = [255, 255, 255];
const marca = (t: number): Cor => {
  const u = clamp((t - 0.08) / 0.84);
  return u < 0.55 ? mixRgb(rgb(VIOLETA), rgb(MAGENTA), u / 0.55) : mixRgb(rgb(MAGENTA), rgb(LARANJA), (u - 0.55) / 0.45);
};
// luz ao longo da fita principal: positivo clareia, negativo escurece
const LUZ = [[0, 0.12], [0.05, 0], [0.12, 0], [0.2, -0.26], [0.27, 0], [0.33, -0.28], [0.46, -0.24], [0.6, 0], [0.68, 0.2], [0.715, 0.2], [0.745, -0.26], [0.8, 0], [1, 0]];
const luz = track1(LUZ);
const t = tema;
const SHADE: Record<Exclude<Fita, "blue">, [number, string][]> = {
  steelBack: [[0, t.steelLo], [0.6, t.steelLo], [0.75, t.steel], [0.86, t.steelHi], [0.93, t.steelGlow], [1, t.steelLo]],
  steelFront: [[0, t.steelLo], [0.15, t.steel], [0.35, t.steelHi], [0.6, t.steel], [0.8, t.steelHi], [1, t.steel]],
  white: [[0, '#ffffff'], [.1, '#ffffff'], [.135, '#f1eeec'], [.17, '#b3a8a3'], [.23, '#c2bab6'], [.4, '#cfcbc8'], [.48, '#c9c4c1'], [.53, '#f4f2f1'], [.58, '#ffffff'], [.62, '#fbfafa'], [.66, '#d2cbc7'], [.71, '#b5aca6'], [.78, '#a89d96'], [.815, '#8f857e'], [.835, '#ffffff'], [.9, '#ffffff'], [.96, '#e9e7e6'], [1, '#f7f6f6']],
};
const colorAt = (name: Fita, u: number): Cor => {
  if (name === "blue") {
    const l = luz(u);
    return mixRgb(marca(u), l > 0 ? BRANCO : PRETO, Math.abs(l));
  }
  const S = SHADE[name];
  let i = 0;
  while (i < S.length - 2 && S[i + 1][0] < u) i++;
  const k = clamp((u - S[i][0]) / (S[i + 1][0] - S[i][0]));
  return mixRgb(rgb(S[i][1]), rgb(S[i + 1][1]), k * k * (3 - 2 * k));
};

// Catmull-Rom
function resample(P: number[][], n: number) {
  const out: number[][] = [], m = P.length - 1;
  for (let i = 0; i <= n; i++) {
    const u = i / n * m, k = Math.min(m - 1, Math.floor(u)), t = u - k, p0 = P[Math.max(0, k - 1)], p1 = P[k], p2 = P[k + 1], p3 = P[Math.min(m, k + 2)];
    out.push(p1.map((_, d) => .5 * (2 * p1[d] + (p2[d] - p0[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t * t + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * t ** 3)));
  }
  return out;
}
const N = 260;
const R = Object.fromEntries(Object.entries(SHAPES).map(([k, v]) => [k, resample(v, N)])) as Record<Fita, number[][]>;

// While it flies in, the white ribbon is still open on the right and only then curls up: blend towards this opening shape.
const OPEN = [[1546, 619, 1618, 787], [1480, 676, 1556, 826], [1420, 716, 1480, 866], [1372, 716, 1424, 884], [1240, 702, 1275, 880], [1120, 716, 1150, 900]];
const OPEN_BLUE = [[70, 790, 72, 1015], [80, 782, 85, 1005], [110, 770, 115, 995], [160, 757, 165, 982], [250, 735, 255, 960], [330, 717, 335, 942], [400, 701, 405, 926], [470, 683, 475, 908], [530, 669, 535, 894], [590, 653, 597, 878], [650, 633, 660, 858], [720, 610, 735, 835], [790, 585, 805, 810]];
const openBlue = resample(SHAPES.blue.map((p, i) => OPEN_BLUE[i] || p), N), blueOpen = track1([[523, 1.1], [526, 1], [527, .78], [528, .55], [529, .38], [530, .25], [532, .1], [534, 0]]);
const openShape = resample(SHAPES.white.map((p, i) => OPEN[i] || p), N), openness = track1([[522, 1.1], [526, 1], [527, .95], [528, .84], [529, .68], [530, .52], [531, .4], [532, .3], [534, .16], [536, .06], [538, 0]]);

// frame -> trim windows and group offsets
export const RIBBON_MOTION = {
  rise: track1([[521, 330], [524, 265], [526, 205], [528, 150], [530, 108], [532, 80], [534, 58], [536, 42], [538, 30], [540, 21], [544, 10], [550, 2], [555, 0], [577, 0]]),
  blue: trackN([[523, 0, .4], [525, 0, .47], [526, 0, .57], [527, 0, .66], [528, 0, .745], [529, 0, .79], [530, 0, .83], [531, 0, .86], [532, 0, .885], [534, 0, .92], [536, 0, .945], [540, 0, .97], [546, 0, .99], [552, 0, 1], [578, 0, 1], [579, .02, 1], [580, .035, 1], [581, .07, 1], [582, .125, 1], [583, .25, 1], [584, .41, 1], [585, .5, 1], [586, .56, 1], [587, .62, 1], [588, .7, 1], [589, .77, 1], [590, .82, 1], [592, .9, 1], [594, 1, 1]]),
  blueX: track1([[579, 0], [582, 12], [584, 30], [586, 62], [588, 112], [590, 165], [592, 235], [594, 330]]),
  steelBack: trackN([[523, .2, .2], [524, .14, .16], [525, .1, .2], [526, .075, .26], [527, .04, .3], [528, .015, .45], [529, 0, .58], [530, 0, .66], [531, 0, .78], [532, 0, .9], [533, 0, 1], [571, 0, 1], [573, .06, 1], [575, .12, 1], [577, .2, 1], [580, .3, 1], [582, .4, 1], [583, .5, 1], [584, .7, 1], [585, .9, 1], [586, 1, 1]]),
  steelFront: track1([[532, 0], [533, .12], [534, .2], [535, .28], [536, .36], [538, .5], [540, .6], [542, .68], [544, .76], [546, .83], [548, .88], [550, .93], [554, .98], [557, 1], [571, 1], [574, .97], [577, .9], [580, .78], [582, .66], [584, .5], [585, .4], [586, .3]]),
  white: trackN([[523, 0, 1], [569, 0, 1], [570, 0, .97], [571, 0, .9], [572, 0, .8], [573, 0, .68], [574, 0, .56], [575, 0, .46], [576, 0, .36], [577, 0, .3], [578, 0, .26], [579, 0, .23], [580, 0, .21], [582, 0, .18], [583, 0, .16]]),
};
// late leftovers that slide away while the phone turns: quads TL TR BR BL
export const SHARDS = {
  white: trackN([[580, 1330, 745, 1372, 690, 1440, 845, 1330, 880], [582, 1308, 790, 1430, 692, 1502, 866, 1390, 954], [583, 1360, 780, 1455, 688, 1530, 880, 1440, 955], [584, 1412, 765, 1472, 680, 1560, 890, 1490, 932], [586, 1525, 705, 1572, 662, 1640, 872, 1588, 904], [588, 1652, 660, 1692, 633, 1752, 822, 1708, 848], [590, 1758, 622, 1782, 602, 1830, 790, 1800, 802], [592, 1848, 600, 1860, 588, 1898, 770, 1880, 780], [594, 1908, 585, 1914, 578, 1945, 755, 1936, 760]]),
  steel: trackN([[585, 700, 150, 756, 122, 776, 300, 726, 460], [586, 688, 165, 738, 130, 760, 280, 712, 445], [588, 758, 262, 798, 186, 820, 338, 782, 440], [590, 822, 250, 854, 200, 862, 330, 832, 425], [592, 872, 240, 892, 210, 898, 330, 878, 410], [594, 900, 232, 915, 214, 919, 340, 905, 404], [596, 926, 228, 936, 216, 939, 345, 929, 400], [598, 945, 225, 952, 217, 953, 350, 947, 398], [600, 963, 222, 968, 218, 969, 356, 964, 396], [602, 978, 220, 981, 217, 981, 360, 979, 395]]),
};


export function fita(ctx: CanvasRenderingContext2D, name: Fita, from: number, to: number, dx = 0, dy = 0, f = 999) {
  if (to - from < 0.003) return;
  const m = name === "white" ? openness(f) : name === "blue" ? blueOpen(f) : 0;
  const O = name === "blue" ? openBlue : openShape;
  const P = m > 0 ? R[name].map((p, i) => p.map((v, d) => lerp(v, O[i][d], m))) : R[name];
  const at = (u: number) => { const x = u * N, k = Math.min(N - 1, Math.floor(x)), r = x - k; return P[k].map((v, d) => lerp(v, P[k + 1][d], r)); };
  const ts = [from];
  for (let i = Math.ceil(from * N + 0.01); i < to * N; i++) ts.push(i / N);
  ts.push(to);
  const Q = ts.map(at);
  for (let i = 0; i < Q.length - 1; i++) {
    const a = Q[i], b = Q[i + 1];
    ctx.fillStyle = ctx.strokeStyle = `rgb(${colorAt(name, (ts[i] + ts[i + 1]) / 2).join(",")})`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(a[0] + dx, a[1] + dy); ctx.lineTo(b[0] + dx, b[1] + dy); ctx.lineTo(b[2] + dx, b[3] + dy); ctx.lineTo(a[2] + dx, a[3] + dy); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // fio de luz na borda de baixo: dá espessura ao material
  ctx.beginPath();
  Q.forEach((q, i) => ctx[i ? "lineTo" : "moveTo"](q[2] + dx, q[3] + dy));
  ctx.strokeStyle = name === "white" ? "rgba(255,255,255,.85)" : "rgba(40,0,70,.3)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

export function retalho(ctx: CanvasRenderingContext2D, q: number[], color: string, curve = 0) {
  const c = rgb(color), gr = ctx.createLinearGradient(q[0], q[1], q[2], q[3]);
  gr.addColorStop(0, `rgb(${c.map((v) => Math.floor(v * 0.82)).join(",")})`);
  gr.addColorStop(0.7, `rgb(${c.join(",")})`);
  ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(q[2], q[3]); ctx.lineTo(q[4], q[5]);
  ctx.quadraticCurveTo(lerp(q[4], q[6], .65) - curve * .2, lerp(q[5], q[7], .3), q[6], q[7]);
  ctx.quadraticCurveTo(q[0] - curve, lerp(q[1], q[7], .4), q[0], q[1]);
  ctx.quadraticCurveTo(lerp(q[0], q[2], .3), q[3], q[2], q[3]); ctx.fill();
}
