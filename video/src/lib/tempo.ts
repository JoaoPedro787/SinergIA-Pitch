// O vídeo sai a 60 fps, mas toda a coreografia continua contada em quadros de 30 fps, a unidade em que a referência foi medida.
// Um "quadro" nas cenas é sempre 1/30 s e pode ser fracionário. Só `from` e `durationInFrames` usam quadros reais (1/60 s).
//
// A referência tem 837 quadros. O SinergIA ganha duas cenas novas (a partir dos quadros 403 e 838), e o total da coreografia
// original é 1234. Por cima dela, pausas.ts tira os trechos cortados e acrescenta tempo de leitura: o vídeo tem 30 s.
import { useCurrentFrame, useVideoConfig } from "remotion";
import { antigo, novo } from "./pausas";

export { BATIDA } from "./pausas";
export const FPS = 60;
/** Quadro real em que cai um quadro da coreografia original. */
export const real = (f: number) => Math.round(novo(f) * 2);
export const TOTAL = real(1234);

/** Tempo do vídeo, em quadros de 1/30 s, para quem está numa cena que começa no quadro `inicio` da coreografia original. */
export const useTempo = (inicio: number) =>
  novo(inicio) + (useCurrentFrame() * 30) / useVideoConfig().fps;

/** Quadro da coreografia original. `inicio` é onde a cena começa nela; `origem`, o número que a cena dá a esse ponto. */
export const useQuadro = (inicio: number, origem = inicio) =>
  antigo(useTempo(inicio)) - inicio + origem;
