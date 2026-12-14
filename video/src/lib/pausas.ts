// Cortes e pausas de leitura. A coreografia original tem 41 s (quadros 0 a 1234, de 1/30 s). O pitch dura 30 s: dois trechos
// dela saem inteiros (CORTES) e sobra uma batida de pausa (PAUSAS). `de` e `ate` são sempre quadros da coreografia original.
//
// Usado pelas cenas e por scripts/soundtrack.mjs. Mudou um corte ou uma pausa? Rode `npm run tempos` e `npm run trilha`.
export const BATIDA = (30 * 60) / 145;

// Trechos que não entram no vídeo. Do último quadro antes do corte, o vídeo pula direto para `ate`.
export const CORTES = {
  // a pasta e o portal: a revelação corta seco para os agentes, 12 batidas inteiras antes deles, para a música seguir no grid
  pasta: { de: 403 - 12 * BATIDA, ate: 403 },
  // o bem-estar: do chat direto para os avisos, como na referência
  bemEstar: { de: 838, ate: 1036 },
} as const;
const LISTA_CORTES = Object.values(CORTES);

/** Se o quadro da coreografia original cai dentro de um corte (e por isso não aparece). */
export const cortado = (f: number) =>
  LISTA_CORTES.some((c) => f > c.de && f < c.ate);

// Coreografia original -> coreografia sem os cortes. Um quadro cortado vira o ponto do corte.
const comprime = (f: number) => {
  let tira = 0;
  for (const c of LISTA_CORTES) {
    if (f >= c.ate) tira += c.ate - c.de;
    else if (f > c.de) return c.de - tira;
  }
  return f - tira;
};
// O inverso. No ponto exato do corte vale a cena seguinte.
const expande = (f: number) => {
  let soma = 0;
  for (const c of LISTA_CORTES) {
    if (f + soma >= c.de) soma += c.ate - c.de;
  }
  return f + soma;
};

// Onde o texto já está assentado, o relógio desacelera e reacelera em curva, sem tranco. `batidas` é quanto tempo entra ali;
// como são batidas inteiras da trilha (145 BPM), os cortes seguintes continuam no ritmo. 0 = sem pausa.
export const PAUSAS = {
  mensagens: { de: 98.5, ate: 102.5, batidas: 0 },
  revelacao: { de: 246.5, ate: 250.5, batidas: 0 },
  agentes: { de: 510, ate: 513.5, batidas: 0 },
  resposta: { de: 575, ate: 591, batidas: 1 },
  painel: { de: 695.5, ate: 701.5, batidas: 0 },
  conferencia: { de: 762.5, ate: 767.5, batidas: 0 },
  registrado: { de: 812, ate: 825, batidas: 0 },
  avisos: { de: 1096, ate: 1123, batidas: 0 },
  slogan: { de: 1193, ate: 1206, batidas: 0 },
} as const;
export type Pausa = keyof typeof PAUSAS;

type Trecho = {
  de: number;
  ate: number;
  inicio: number;
  dura: number;
  d: number;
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

let soma = 0;
const TRECHOS: Record<string, Trecho> = {};
for (const [nome, p] of Object.entries(PAUSAS)) {
  if (!p.batidas) continue;
  const de = comprime(p.de);
  const ate = comprime(p.ate);
  const w = ate - de;
  const dura = w + p.batidas * BATIDA;
  TRECHOS[nome] = {
    de,
    ate,
    inicio: de + soma,
    dura,
    d: alcance(w, dura),
  };
  soma += p.batidas * BATIDA;
}
const LISTA = Object.values(TRECHOS);

// Tempo do vídeo -> coreografia sem os cortes.
const semPausas = (t: number) => {
  let extra = 0;
  for (const p of LISTA) {
    if (t < p.inicio) break;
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

/** Tempo do vídeo (em quadros de 1/30 s) -> quadro da coreografia original. */
export const antigo = (t: number) => expande(semPausas(t));

/** Quadro da coreografia original -> tempo do vídeo. Um quadro cortado cai no ponto do corte. */
export const novo = (f: number) => {
  const c = comprime(f);
  let lo = c;
  let hi = c + soma;
  for (let i = 0; i < 50; i++) {
    const m = (lo + hi) / 2;
    if (semPausas(m) < c) lo = m;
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
