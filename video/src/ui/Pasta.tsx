import React from "react";
import { clamp, lerp } from "../lib/core";
import { caber } from "../lib/texto";
import { ArteAtestado, Icone } from "./icones";

type Props = {
  readonly titulo: string;
  readonly subtitulo: string;
  readonly papel: string;
  /** Altura do papel i (0 = da frente) ao passar o mouse, de 0 a 1. */
  readonly sobe: (i: number) => number;
  readonly frente: number;
  readonly leque: number;
  readonly entra: number;
  readonly recorte?: number;
  readonly rotuloBase?: number;
  readonly semRotulo?: boolean;
  readonly style?: React.CSSProperties;
};

const REPOUSO = [
  [412, 72, 2],
  [478, 112, 12],
  [517, 158, 20],
];
const ERGUIDO = [
  [435, -48, 1.7],
  [498, 28, 12],
  [548, 103, 20],
];

/** Pasta de vidro com três papéis em leque. O vidro é uma cópia desfocada do que está atrás dele. */
export const Pasta: React.FC<Props> = ({
  titulo,
  subtitulo,
  papel,
  sobe,
  frente,
  leque,
  entra,
  recorte = 0,
  rotuloBase = 42,
  semRotulo,
  style,
}) => {
  const opaco = semRotulo ? 0 : clamp(frente * 5);
  const papeis = [2, 1, 0].map((i) => {
    const L = sobe(i);
    const a = i ? leque : 1;
    const nasce = i ? [412, 78, -1] : [412, 66, -1.5];
    const [x, y, r] = REPOUSO[i].map((v, k) =>
      lerp(lerp(nasce[k], v, i ? a : leque), ERGUIDO[i][k], L),
    );
    return (
      <div
        key={i}
        className="papel"
        style={{
          transform: `translate(${x - 412}px,${y - 62}px) rotate(${r}deg) scale(${lerp(1, i ? 1.02 : 1.1, L)})`,
          opacity: i ? clamp(leque * 2.2 - 0.5 * i) : entra,
        }}
      >
        <div className="borda" />
        <b style={{ fontSize: caber(papel, 300, 25, { peso: 600 }) }}>
          {papel}
        </b>
        <div className="arte">
          <ArteAtestado />
        </div>
      </div>
    );
  });
  return (
    <div className="o pasta" style={style}>
      <div className="fundo" style={{ top: recorte, bottom: recorte }} />
      {papeis}
      {frente > 0.001 ? (
        <div className="frente" style={{ height: 395 * frente }}>
          <div className="aba">
            <div className="vidro" style={{ top: 395 * frente - 571 }}>
              <div className="matiz" />
              {papeis}
            </div>
          </div>
        </div>
      ) : null}
      <div
        className="rotulo"
        style={{
          bottom: rotuloBase,
          opacity: opaco,
          fontSize: caber(titulo, 430, 36),
        }}
      >
        {titulo}
        <span>{subtitulo}</span>
      </div>
      <div
        className="abs"
        style={{
          right: 25,
          bottom: 35,
          width: 60,
          height: 60,
          color: "#fff",
          opacity: opaco,
        }}
      >
        <Icone nome="engrenagem" traco={1.5} />
      </div>
    </div>
  );
};
