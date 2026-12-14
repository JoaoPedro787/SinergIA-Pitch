// A referência tem 837 quadros. O SinergIA ganha duas cenas novas de 2 ciclos da trilha (16 batidas a 145 BPM),
// e tudo o que vem depois delas é deslocado em compassos inteiros, para os cortes continuarem na batida.
import { useCurrentFrame } from "remotion";

export const TOTAL = 1234;
export const BATIDA = (30 * 60) / 145;

/** Quadro da referência para quem está dentro de uma cena portada. `origem` é onde a cena começa na referência. */
export const useReferencia = (origem: number) => useCurrentFrame() + origem;
