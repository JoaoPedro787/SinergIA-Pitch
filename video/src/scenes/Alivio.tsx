import React from "react";
import { Interactive } from "remotion";
import { at, clamp, lerp, prog } from "../lib/core";
import { PAYOFF } from "../lib/motion";
import { caber } from "../lib/texto";
import { mix, tema, TINTA } from "../lib/theme";
import { useReferencia } from "../lib/tempo";
import { Icone } from "../ui/icones";
import { Atividade, Fantasmas } from "../ui/Fantasmas";

type Props = {
  readonly negacao: string;
  readonly dor: string;
  readonly rotulo: string;
  readonly aviso1: string;
  readonly aviso2: string;
  readonly aviso3: string;
  readonly aviso4: string;
};
const ENTRA = [666, 670, 657, 655];

const AlivioInner: React.FC<Props> = ({
  negacao,
  dor,
  rotulo,
  aviso1,
  aviso2,
  aviso3,
  aviso4,
}) => {
  const f = useReferencia(639);
  const rola = PAYOFF.scroll(f);
  const t = prog(f, 640, 668);
  const [ax, ay, aw] = PAYOFF.activity(f);
  return (
    <>
      {f < 679 ? (
        <svg
          viewBox="0 0 1920 1080"
          className="abs"
          style={{ inset: 0, opacity: PAYOFF.ringA(f) }}
        >
          {[PAYOFF.ringL(f), PAYOFF.ringR(f)].map(([x, y, r], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill="none"
              strokeWidth="9.5"
              stroke={i ? tema.ringB : tema.ringA}
            />
          ))}
        </svg>
      ) : null}
      {PAYOFF.ui(f) > 0 ? <Fantasmas f={f} rola={rola} /> : null}
      {f < 681 ? (
        <div
          className="c0 display"
          style={{
            fontSize: caber(`${negacao} ${dor}`, 1150, 113),
            transform: at(957, 540, PAYOFF.scale(f)),
            opacity: PAYOFF.opacity(f),
            color: TINTA,
          }}
        >
          <span
            className="clip"
            style={{
              backgroundImage: `linear-gradient(90deg, ${mix(tema.gradDeep, tema.gradB, t * 0.8)} 0%, ${mix(tema.headB, tema.gradB, t)} ${lerp(55, 80, t)}%, ${tema.headB} 100%)`,
            }}
          >
            {negacao}
          </span>{" "}
          {dor}
        </div>
      ) : null}
      {[aviso1, aviso2, aviso3, aviso4].map((texto, i) => {
        const c = PAYOFF.cards[i];
        const [x, y, w] = c.rect(f);
        const Y = y + rola * c.k;
        if (f < ENTRA[i] || Y > 1085 || Y < -300) return null;
        return (
          <div
            key={i}
            className="o aviso"
            style={{
              height: 795 * c.ratio,
              transform: `translate(${x}px,${Y}px) scale(${w / 795})`,
              opacity: i === 2 ? clamp(prog(f, 657, 667) * 0.95 + 0.05) : 1,
            }}
          >
            <div className="sino">
              <Icone nome="sino" traco={1.5} />
            </div>
            <b>{rotulo}</b>
            <div className="corpo" style={{ fontSize: caber(texto, 630, 33) }}>
              {texto}
            </div>
          </div>
        );
      })}
      {f >= 674 ? (
        <Atividade
          titulo="Hoje na empresa"
          legenda="Resumo do dia"
          style={{
            transform: `translate(${ax}px,${ay + rola}px) scale(${aw / 608})`,
            opacity: prog(f, 674, 680),
          }}
        />
      ) : null}
    </>
  );
};
/** Cena 10: "Chega de…" e os avisos que resolvem as mensagens da cena 1. */
export const Alivio = Interactive.create({
  Component: AlivioInner,
  layout: "absolute-fill",
  schema: {
    negacao: { type: "string", default: "", description: "Negação" },
    dor: { type: "string", default: "", description: "Palavra da dor" },
    rotulo: { type: "string", default: "", description: "Título dos avisos" },
    aviso1: { type: "string", default: "", description: "Aviso 1" },
    aviso2: { type: "string", default: "", description: "Aviso 2" },
    aviso3: { type: "string", default: "", description: "Aviso 3" },
    aviso4: { type: "string", default: "", description: "Aviso 4" },
  },
});
