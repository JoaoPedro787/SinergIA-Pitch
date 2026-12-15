// Falas da narração. Início e duração vêm de scripts/narracao.mjs (`npm run narracao`), que também prepara os arquivos.
import falas from "./narracao.json";

export const FALAS = falas;

/** Quanto sobra da trilha enquanto alguém fala (0,2 ≈ -14 dB, já que a trilha é mais forte que a voz). */
const ABAIXA = 0.2;
/** Segundos para a trilha descer antes da fala e para voltar depois dela. */
const DESCE = 0.2;
const VOLTA = 0.5;

/** Volume da trilha (0 a 1) no instante `s`, em segundos do vídeo: desce sob cada fala e volta aos poucos. */
export const volumeTrilha = (s: number) => {
  let fala = 0; // 0 sem fala, 1 no meio de uma fala
  for (const f of FALAS) {
    const dentro = Math.min(
      (s - (f.inicio - DESCE)) / DESCE,
      (f.inicio + f.dura + VOLTA - s) / VOLTA,
    );
    fala = Math.max(fala, Math.min(1, Math.max(0, dentro)));
  }
  return 1 - (1 - ABAIXA) * fala;
};
