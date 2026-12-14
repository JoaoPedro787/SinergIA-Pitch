// O vídeo sai a 60 fps, mas toda a coreografia continua contada em quadros de 30 fps, a unidade em que a referência foi medida.
// Um "quadro" nas cenas é sempre 1/30 s e pode ser fracionário. Só `from` e `durationInFrames` usam quadros reais (1/60 s).
//
// A referência tem 837 quadros. O SinergIA ganha duas cenas novas de 2 ciclos da trilha (16 batidas a 145 BPM), e o que vem
// depois delas é deslocado em compassos inteiros, para os cortes continuarem na batida.
import { useCurrentFrame, useVideoConfig } from "remotion";

export const FPS = 60;
export const TOTAL = 1234 * 2;
export const BATIDA = (30 * 60) / 145;

/** Quadro atual em unidades de 1/30 s. */
export const useQuadro = () => (useCurrentFrame() * 30) / useVideoConfig().fps;

/** Quadro da referência para quem está dentro de uma cena portada. `origem` é onde a cena começa na referência. */
export const useReferencia = (origem: number) => useQuadro() + origem;
