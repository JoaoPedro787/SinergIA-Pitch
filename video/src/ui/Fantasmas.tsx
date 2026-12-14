import React from "react";
import { PAYOFF } from "../lib/motion";
import { VIOLETA } from "../lib/theme";
import { B, Simbolo, T } from "./base";
import { PainelRH } from "./Janela";

/** Interface do produto fora de foco, atrás das notificações. */
export const Fantasmas: React.FC<{
  readonly f: number;
  readonly rola: number;
}> = ({ f, rola }) => {
  const desl = PAYOFF.uiShift(f);
  return (
    <div className="camada" style={{ opacity: PAYOFF.ui(f) }}>
      <div
        className="o"
        style={{
          width: 716,
          height: 330,
          background: "rgba(250,250,250,.72)",
          borderRadius: 22,
          filter: "blur(2.5px)",
          transform: `translate(858px,${-177 - desl * 0.5 + rola}px)`,
        }}
      >
        <B x={49} y={191} w={40} h={40}>
          <Simbolo />
        </B>
        {["Início", "Casos", "Alertas", "Dashboard"].map((t, i) => (
          <T
            key={t}
            x={112 + i * 148}
            y={212}
            t={t}
            s={19}
            p={i ? 400 : 600}
            cor={i ? "#c5c2cf" : "#8d8a98"}
          />
        ))}
      </div>
      <div
        className="o"
        style={{
          width: 362,
          height: 780,
          background: "rgba(241,237,250,.8)",
          borderRadius: 22,
          filter: "blur(4px)",
          opacity: 0.62,
          transform: `translate(${52 - desl * 0.7}px,${-171 - desl * 0.3 + rola}px)`,
        }}
      >
        <B x={25} y={178} w={154} h={37} r={18} bg="#c9c3d9" />
        <B
          x={90}
          y={250}
          w={190}
          h={190}
          r={99}
          estilo={{ border: "24px solid #e0d8f3" }}
        />
        {[78, 48, 54].map((w, i) => (
          <B key={w} x={43} y={488 + i * 26} w={w} h={9} r={5} bg="#cdc7db" />
        ))}
        <B x={25} y={570} w={310} h={120} r={12} bg="rgba(232,224,246,.6)" />
        <B x={42} y={586} w={91} h={28} r={14} bg="#bdb4d2" />
        <B x={150} y={706} w={60} h={42} r={21} bg="#aea6c0" />
      </div>
      <div
        className="o"
        style={{
          width: 1106,
          height: 775,
          overflow: "hidden",
          filter: "blur(2.2px)",
          opacity: 0.85,
          transform: `translate(${-18 - desl * 0.9}px,${805 + desl + rola * 1.02}px)`,
        }}
      >
        <div
          className="o janela"
          style={{ transform: "scale(.767)", borderRadius: 0 }}
        >
          <PainelRH />
        </div>
      </div>
    </div>
  );
};

/** Cartão de atividade desfocado, à direita. */
export const Atividade: React.FC<{
  readonly titulo: string;
  readonly legenda: string;
  readonly style: React.CSSProperties;
}> = ({ titulo, legenda, style }) => (
  <div
    className="o"
    style={{
      width: 608,
      height: 217,
      background: "#fff",
      borderRadius: 36,
      boxShadow: "0 12px 44px rgba(60,50,110,.08)",
      filter: "blur(1.6px)",
      ...style,
    }}
  >
    <T x={32} y={52} t={titulo} s={25.5} p={600} cor="#b3adc3" />
    <T x={32} y={87} t={legenda} s={25.5} p={400} cor="#d0cbdc" />
    <B x={415} y={45} w={130} h={48} r={24} bg="#f6f4fa" />
    <B
      x={455}
      y={50}
      w={38}
      h={38}
      r={38}
      bg={VIOLETA}
      estilo={{ opacity: 0.45 }}
    />
    {[520, 478, 312].map((w, i) => (
      <B
        key={w}
        x={32}
        y={126 + i * 25}
        w={w}
        h={13}
        r={7}
        bg={["#8f86a8", "#bdb5d0", "#e7e4ef"][i]}
      />
    ))}
  </div>
);
