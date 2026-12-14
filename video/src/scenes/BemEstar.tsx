import React from "react";
import { Interactive, useCurrentFrame } from "remotion";
import { arrive, at, clamp, ease, lerp, prog } from "../lib/core";
import { caber, largura } from "../lib/texto";
import { BATIDA } from "../lib/tempo";
import { tema, TINTA, VIOLETA } from "../lib/theme";
import { B, Ic, T } from "../ui/base";

type Props = {
  readonly frase: string;
  readonly teste: string;
  readonly detalhe: string;
  readonly conversa: string;
  readonly etiqueta: string;
  readonly destaque: string;
  readonly resto: string;
};
const b = (k: number) => k * BATIDA - 0.6;
const PERGUNTAS = 8;

const BemEstarInner: React.FC<Props> = (p) => {
  const f = useCurrentFrame();
  const sobe = prog(f, 43, 60, ease.inOut); // a frase cede o centro ao cartão
  const troca = prog(f, b(10) - 5, b(10) + 8, ease.inOut);
  const sai = prog(f, b(13) - 10, b(13), ease.inCubic);
  const wFrase = largura(p.frase, 84, { peso: 700 }) + 150;
  const e1 = arrive(f, b(4) - 2, 22);
  const e2 = arrive(f, b(10) - 1, 22);
  const etq = arrive(f, b(11), 14);
  const tam = caber(`${p.destaque} ${p.resto}`, 1500, 128);
  return (
    <>
      <div
        className="o pilula w"
        style={{
          width: wFrase,
          height: 190,
          fontSize: 84,
          boxShadow: "0 20px 70px rgba(70,50,130,.12)",
          opacity: 1 - clamp(troca * 1.6),
          transform: at(
            960,
            lerp(1250, 540, arrive(f, 0, 22)) -
              f * 0.12 -
              sobe * 322 -
              troca * 330,
            lerp(1, 0.56, sobe),
            lerp(-5, 0, arrive(f, 0, 30)),
          ),
        }}
      >
        {p.frase}
      </div>

      {f >= b(4) - 2 && sai < 1 ? (
        <div
          className="o"
          style={{
            width: 1080,
            height: 430,
            background: "#fff",
            borderRadius: 52,
            boxShadow: "0 24px 90px rgba(70,50,130,.14)",
            opacity: prog(f, b(4) - 2, b(4) + 4) * lerp(1, 0.55, troca),
            transform: at(
              960,
              lerp(1180, 610, e1) - f * 0.08 - troca * 270 - sai * 1100,
              lerp(0.9, 1, e1) * lerp(1, 0.7, troca),
            ),
          }}
        >
          <T
            x={540}
            y={92}
            t={p.teste}
            s={60}
            p={600}
            al="c"
            max={960}
            estilo={{ letterSpacing: "-0.02em" }}
          />
          <T
            x={540}
            y={166}
            t={p.detalhe}
            s={37}
            p={400}
            cor="#64748b"
            al="c"
          />
          {Array.from({ length: PERGUNTAS }, (_, i) => {
            const ini = b(5.5 + i * 0.5);
            const e = arrive(f, ini, 12);
            return (
              <B
                key={i}
                x={108 + i * 110}
                y={262}
                w={94}
                h={94}
                r={47}
                bg="#f1eafe"
              >
                <div
                  className="abs"
                  style={{
                    inset: 0,
                    borderRadius: 47,
                    background: VIOLETA,
                    opacity: prog(f, ini, ini + 3),
                    transform: `scale(${lerp(0.3, 1, e) * (1 + 0.14 * Math.exp(-Math.max(0, f - ini) / 4))})`,
                  }}
                >
                  <Ic x={47} y={47} s={50} nome="ok" cor="#fff" traco={2.6} />
                </div>
              </B>
            );
          })}
        </div>
      ) : null}

      {f >= b(10) - 1 && sai < 1 ? (
        <div
          className="o"
          style={{
            width: 1240,
            height: 260,
            background: "#fff",
            borderRadius: 52,
            boxShadow: "0 30px 100px rgba(70,50,130,.2)",
            opacity: prog(f, b(10) - 1, b(10) + 4),
            transform: at(
              960,
              lerp(1240, 690, e2) - f * 0.06 - sai * 1250,
              lerp(0.9, 1, e2),
            ),
          }}
        >
          <B x={50} y={65} w={130} h={130} r={40} bg="#f1eafe">
            <Ic x={65} y={65} s={74} nome="coracao" cor={VIOLETA} traco={1.8} />
          </B>
          <T
            x={222}
            y={92}
            t={p.conversa}
            s={51}
            p={600}
            max={960}
            estilo={{ letterSpacing: "-0.02em" }}
          />
          {f >= b(11) ? (
            <div
              className="abs"
              style={{
                left: 222,
                top: 142,
                height: 60,
                padding: "0 28px 0 22px",
                borderRadius: 30,
                background: "#ecfdf5",
                color: "#047857",
                fontSize: 32,
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: 12,
                whiteSpace: "nowrap",
                opacity: prog(f, b(11), b(11) + 3),
                transform: `scale(${lerp(1.5, 1, etq)})`,
                transformOrigin: "0 50%",
              }}
            >
              <div
                className="abs"
                style={{ position: "relative", width: 30, height: 30 }}
              >
                <Ic x={15} y={15} s={30} nome="ok" traco={2.8} />
              </div>
              {p.etiqueta}
            </div>
          ) : null}
        </div>
      ) : null}

      {f >= b(13) - 3 ? (
        <div
          className="c0 display"
          style={{
            fontSize: tam,
            color: TINTA,
            opacity: prog(f, b(13) - 3, b(13) + 1),
            transform: at(
              960,
              lerp(760, 540, arrive(f, b(13) - 3, 18)),
              lerp(1.3, 1, arrive(f, b(13) - 3, 22)) *
                (1 + Math.max(0, f - 175) * 0.0008),
            ),
          }}
        >
          <span
            className="clip"
            style={{
              backgroundImage: `linear-gradient(90deg, ${tema.gradB}, ${tema.headA})`,
            }}
          >
            {p.destaque}
          </span>{" "}
          {p.resto}
        </div>
      ) : null}
    </>
  );
};

/** Cena 9 (nova): a pílula sem resposta da cena 1 encontra acolhimento. 16 batidas, com a música mais leve. */
export const BemEstar = Interactive.create({
  Component: BemEstarInner,
  layout: "absolute-fill",
  schema: {
    frase: { type: "string", default: "", description: "Frase do colaborador" },
    teste: { type: "string", default: "", description: "Nome do teste" },
    detalhe: { type: "string", default: "", description: "Detalhe do teste" },
    conversa: { type: "string", default: "", description: "Encaminhamento" },
    etiqueta: { type: "string", default: "", description: "Etiqueta" },
    destaque: { type: "string", default: "", description: "Título em cor" },
    resto: { type: "string", default: "", description: "Restante do título" },
  },
});
