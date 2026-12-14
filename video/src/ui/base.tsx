import React, { useId } from "react";
import { caber } from "../lib/texto";
import { GRADIENTE, LARANJA, MAGENTA, VIOLETA } from "../lib/theme";
import { Icone, NomeIcone } from "./icones";

type TProps = {
  readonly x: number;
  /** Centro vertical da linha. */
  readonly y: number;
  readonly t: string;
  readonly s: number;
  readonly p?: number;
  readonly cor?: string;
  readonly al?: "e" | "c" | "d";
  readonly max?: number;
  readonly estilo?: React.CSSProperties;
};
/** Linha de texto posicionada pelo centro vertical e alinhada à esquerda, ao centro ou à direita de x. */
export const T: React.FC<TProps> = ({
  x,
  y,
  t,
  s,
  p = 500,
  cor,
  al = "e",
  max,
  estilo,
}) => {
  const size = max ? caber(t, max, s, { peso: p, entreletra: "0em" }) : s;
  const desloca =
    al === "e" ? undefined : `translateX(${al === "c" ? -50 : -100}%)`;
  return (
    <div
      className="t"
      style={{
        left: x,
        top: y - size / 2,
        fontSize: size,
        fontWeight: p,
        color: cor,
        transform: desloca,
        ...estilo,
      }}
    >
      {t}
    </div>
  );
};

export const Ic: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly nome: NomeIcone;
  readonly cor?: string;
  readonly traco?: number;
}> = ({ x, y, s, nome, cor, traco }) => (
  <div
    className="abs"
    style={{ left: x - s / 2, top: y - s / 2, width: s, height: s, color: cor }}
  >
    <Icone nome={nome} traco={traco} />
  </div>
);

export const B: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly r?: number;
  readonly bg?: string;
  readonly classe?: string;
  readonly estilo?: React.CSSProperties;
  readonly children?: React.ReactNode;
}> = ({ x, y, w, h, r, bg, classe = "", estilo, children }) => (
  <div
    className={"abs " + classe}
    style={{
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: r,
      background: bg,
      ...estilo,
    }}
  >
    {children}
  </div>
);

/** Símbolo do SinergIA: dois círculos que se cruzam. `abre` afasta os círculos (1 = separados). */
export const Simbolo: React.FC<{ readonly abre?: number }> = ({ abre = 0 }) => {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const d = 26 * abre;
  return (
    <svg viewBox="0 0 64 64" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={VIOLETA} />
          <stop offset=".55" stopColor={MAGENTA} />
          <stop offset="1" stopColor={LARANJA} />
        </linearGradient>
        <clipPath id={`c${id}`}>
          <circle cx={24 - d} cy="32" r="16" />
        </clipPath>
      </defs>
      <circle
        cx={24 - d}
        cy="32"
        r="16"
        fill="none"
        stroke={VIOLETA}
        strokeWidth="6"
      />
      <circle
        cx={40 + d}
        cy="32"
        r="16"
        fill="none"
        stroke={LARANJA}
        strokeWidth="6"
      />
      <circle
        cx={40 + d}
        cy="32"
        r="16"
        fill={`url(#g${id})`}
        clipPath={`url(#c${id})`}
      />
    </svg>
  );
};

/** "SinergIA" em Poppins, com o IA no gradiente da marca. */
export const NomeMarca: React.FC<{
  readonly tamanho: number;
  readonly cor?: string;
}> = ({ tamanho, cor = "#0f172a" }) => (
  <span
    style={{
      fontFamily: "Poppins",
      fontWeight: 800,
      fontSize: tamanho,
      letterSpacing: "-0.025em",
      color: cor,
      whiteSpace: "nowrap",
      lineHeight: 1,
    }}
  >
    Sinerg
    <span
      className="clip"
      style={{ backgroundImage: GRADIENTE, paddingRight: "0.04em" }}
    >
      IA
    </span>
  </span>
);
