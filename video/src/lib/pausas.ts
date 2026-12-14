// Pausas de leitura e cortes. A coreografia foi feita para 41 s; aqui cada cena ganha tempo no ponto em que o texto já está
// assentado, e trechos inteiros podem sair. `de` e `ate` são quadros da coreografia original (1/30 s) e `batidas` é quanto tempo
// entra ali. Como as pausas são batidas inteiras da trilha (145 BPM), os cortes seguintes continuam no ritmo. O relógio
// desacelera e reacelera em curva, sem tranco.
//
// Usado pelas cenas e por scripts/soundtrack.mjs. Mudou uma pausa ou um corte? Rode `npm run tempos` e `npm run trilha`.
export const BATIDA = (30 * 60) / 145;

// Pausas com 0 batidas não mudam nada; ficam aqui para voltar fácil.
export const PAUSAS = {
  mensagens: { de: 98.5, ate: 102.5, batidas: 0 },
  revelacao: { de: 246.5, ate: 250.5, batidas: 1 },
  portal: { de: 392.5, ate: 395.5, batidas: 0 },
  agentes: { de: 510, ate: 513.5, batidas: 0 },
  resposta: { de: 575, ate: 591, batidas: 2 },
  painel: { de: 695.5, ate: 701.5, batidas: 2 },
  conferencia: { de: 762.5, ate: 767.5, batidas: 1 },
  registrado: { de: 812, ate: 825, batidas: 0 },
  encaminhado: { de: 983.5, ate: 988, batidas: 0 },
  avisos: { de: 1096, ate: 1123, batidas: 0 },
  slogan: { de: 1193, ate: 1206, batidas: 0 },
} as const;
export type Pausa = keyof typeof PAUSAS;

// Trechos da coreografia que saem do vídeo de 30 s. Cada um dura um número inteiro de batidas, para a cena seguinte cair no
// ritmo: 254–403 (fim da revelação, pasta e portal) são 12 batidas; 838–1036 (bem-estar), 16.
export const CORTES = [
  { de: 254, ate: 403 },
  { de: 838, ate: 1036 },
] as const;

/** O quadro da coreografia original está num trecho cortado. */
export const cortado = (f: number) =>
  CORTES.some((c) => f >= c.de && f < c.ate);

type Trecho = {
  de: number;
  ate: number;
  inicio: number;
  dura: number;
  d: number;
  corte: boolean;
};

// Dentro da pausa a velocidade cai de 1 a quase 0 e volta a 1, em exponenciais espelhadas. `d` é o alcance de cada metade:
// resolve (ate - de) = 2d(1 - e^(-dura/2d)).
const alcance = (w: number, dura: number) => {
  let lo = w / 4;
  let hi = w * 4;
  for (let i = 0; i < 60; i++) {
    const d = (lo + hi) / 2;
    if (2 * d * (1 - Math.exp(-dura / (2 * d))) < w) lo = d;
    else hi = d;
  }
  return (lo + hi) / 2;
};

let soma = 0; // tempo que entrou (pausas) menos o que saiu (cortes), até aqui
let cortadoTotal = 0;
const TRECHOS: Record<string, Trecho> = {};
const LISTA: Trecho[] = [];
const ordem = [
  ...Object.entries(PAUSAS)
    .filter(([, p]) => p.batidas > 0)
    .map(([nome, p]) => ({ nome, ...p, corte: false })),
  ...CORTES.map((c, i) => ({
    nome: `corte${i}`,
    ...c,
    batidas: 0,
    corte: true,
  })),
].sort((a, b) => a.de - b.de);
for (const p of ordem) {
  if (!p.corte && cortado(p.de))
    throw new Error(`Pausa dentro de um corte: ${p.nome}`);
  const w = p.ate - p.de;
  const dura = p.corte ? 0 : w + p.batidas * BATIDA;
  const t: Trecho = {
    de: p.de,
    ate: p.ate,
    inicio: p.de + soma,
    dura,
    d: p.corte ? 0 : alcance(w, dura),
    corte: p.corte,
  };
  TRECHOS[p.nome] = t;
  LISTA.push(t);
  if (p.corte) {
    soma -= w;
    cortadoTotal += w;
  } else soma += p.batidas * BATIDA;
}
const PAUSADO = soma + cortadoTotal;

/** Tempo do vídeo (em quadros de 1/30 s) -> quadro da coreografia original. */
export const antigo = (t: number) => {
  let extra = 0;
  for (const p of LISTA) {
    if (t < p.inicio) break;
    if (p.corte) {
      extra -= p.ate - p.de; // pula o trecho cortado
      continue;
    }
    const u = t - p.inicio;
    if (u < p.dura) {
      const meio = p.dura / 2;
      const anda = (x: number) => p.d * (1 - Math.exp(-x / p.d));
      return u < meio ? p.de + anda(u) : p.ate - anda(p.dura - u);
    }
    extra += p.dura - (p.ate - p.de);
  }
  return t - extra;
};

/** Quadro da coreografia original -> tempo do vídeo. Um quadro cortado vai para o ponto do corte. */
export const novo = (f: number) => {
  let lo = f - cortadoTotal;
  let hi = f + PAUSADO;
  for (let i = 0; i < 50; i++) {
    const m = (lo + hi) / 2;
    if (antigo(m) < f) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
};

/** Quanto da pausa já passou no tempo t, de 0 a 1. */
export const andamento = (nome: Pausa, t: number) => {
  const p = TRECHOS[nome];
  if (!p) return 0;
  return Math.min(1, Math.max(0, (t - p.inicio) / p.dura));
};
