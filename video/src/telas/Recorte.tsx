import React from "react";
import { NomeTela, Tela } from "./Tela";

type Props = {
  readonly nome: NomeTela;
  /** Canto superior esquerdo do pedaço, em pixels da tela original. */
  readonly x?: number;
  readonly y?: number;
  readonly escala: number;
};
/** Pedaço de uma tela real, ampliado. O tamanho visível é o de quem o contém. */
export const Recorte: React.FC<Props> = ({ nome, x = 0, y = 0, escala }) => (
  <div
    className="abs"
    style={{
      left: 0,
      top: 0,
      transformOrigin: "0 0",
      transform: `scale(${escala}) translate(${-x}px,${-y}px)`,
    }}
  >
    <Tela nome={nome} />
  </div>
);
