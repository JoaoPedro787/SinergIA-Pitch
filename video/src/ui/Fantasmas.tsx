import React from "react";
import { PAYOFF } from "../lib/motion";
import { Recorte } from "../telas/Recorte";

const Desfocada: React.FC<{
  readonly w: number;
  readonly h: number;
  readonly desfoque: number;
  readonly opacidade: number;
  readonly style: React.CSSProperties;
  readonly children: React.ReactNode;
}> = ({ w, h, desfoque, opacidade, style, children }) => (
  <div
    className="o"
    style={{
      width: w,
      height: h,
      borderRadius: 22,
      overflow: "hidden",
      filter: `blur(${desfoque}px)`,
      opacity: opacidade,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Telas reais do sistema fora de foco, atrás das notificações. */
export const Fantasmas: React.FC<{
  readonly f: number;
  readonly rola: number;
}> = ({ f, rola }) => {
  const desl = PAYOFF.uiShift(f);
  return (
    <div className="camada" style={{ opacity: PAYOFF.ui(f) }}>
      <Desfocada
        w={716}
        h={330}
        desfoque={2.5}
        opacidade={0.6}
        style={{ transform: `translate(858px,${-177 - desl * 0.5 + rola}px)` }}
      >
        <Recorte nome="fila" escala={716 / 438} />
      </Desfocada>
      <Desfocada
        w={362}
        h={780}
        desfoque={4}
        opacidade={0.55}
        style={{
          transform: `translate(${52 - desl * 0.7}px,${-171 - desl * 0.3 + rola}px)`,
        }}
      >
        <Recorte nome="inicioCelular" escala={362 / 360} />
      </Desfocada>
      <Desfocada
        w={1106}
        h={775}
        desfoque={2.2}
        opacidade={0.85}
        style={{
          transform: `translate(${-18 - desl * 0.9}px,${805 + desl + rola * 1.02}px)`,
        }}
      >
        <Recorte nome="rhInicio" escala={1106 / 1200} />
      </Desfocada>
    </div>
  );
};

/** Cartão "Hoje na empresa" do painel do RH, desfocado, à direita. */
export const Atividade: React.FC<{ readonly style: React.CSSProperties }> = ({
  style,
}) => (
  <div
    className="o"
    style={{
      width: 608,
      height: 217,
      overflow: "hidden",
      background: "#fff",
      borderRadius: 36,
      boxShadow: "0 12px 44px rgba(60,50,110,.08)",
      filter: "blur(1.6px)",
      ...style,
    }}
  >
    <div style={{ opacity: 0.6 }}>
      <Recorte nome="rhInicio" x={289} y={244} escala={608 / 276} />
    </div>
  </div>
);
