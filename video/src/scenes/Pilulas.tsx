import React from "react";
import { Interactive } from "remotion";
import { at, clamp } from "../lib/core";
import { PILLS } from "../lib/motion";
import { caber, largura } from "../lib/texto";
import { useReferencia } from "../lib/tempo";

type Props = {
  readonly frase1: string;
  readonly frase2: string;
  readonly frase3: string;
  readonly frase4: string;
  readonly frase5: string;
  readonly frase6: string;
};
const NEGRITO = { peso: 700, entreletra: "-0.012em" };

/** Cena 1: as mensagens que o RH recebe caem e se empilham. */
const PilulasInner: React.FC<Props> = (props) => {
  const f = useReferencia(0);
  const frases = [
    props.frase1,
    props.frase2,
    props.frase3,
    props.frase4,
    props.frase5,
    props.frase6,
  ];
  return (
    <>
      {PILLS.map((p, i) => {
        if (f < p.from) return null;
        const ultima = i === 5;
        const tam = ultima
          ? p.size
          : caber(frases[i], p.w0 - 1.44 * p.pad, p.size, NEGRITO);
        // texto curto encurta a pílula, mantendo a borda que encosta nas vizinhas
        const w = ultima
          ? p.w0
          : Math.max(
              p.w0 * 0.62,
              Math.min(p.w0, largura(frases[i], tam, NEGRITO) + 2 * p.pad),
            );
        const [cx, cy, pw, ph, r] = p.rect(f);
        const a = (r * Math.PI) / 180;
        const off =
          p.order === 3 || p.order === 0 ? 0 : (-(1 - w / p.w0) * pw) / 2;
        return (
          <div
            key={i}
            className={`o pilula ${p.kind}`}
            style={{
              width: w,
              height: p.h0,
              fontSize: tam,
              ...(ultima
                ? { justifyContent: "flex-start", paddingLeft: p.pad }
                : null),
              transform: at(
                cx + off * Math.cos(a),
                cy + off * Math.sin(a),
                pw / p.w0,
                r,
                ph / p.h0,
              ),
              opacity: p.order === 0 ? 1 : clamp((f - p.from) / 1.5 + 0.12),
            }}
          >
            {frases[i]}
          </div>
        );
      })}
    </>
  );
};

export const Pilulas = Interactive.create({
  Component: PilulasInner,
  layout: "absolute-fill",
  schema: {
    frase1: { type: "string", default: "", description: "1ª pílula (a maior)" },
    frase2: { type: "string", default: "", description: "2ª pílula" },
    frase3: { type: "string", default: "", description: "3ª pílula (a menor)" },
    frase4: { type: "string", default: "", description: "4ª pílula" },
    frase5: { type: "string", default: "", description: "5ª pílula" },
    frase6: {
      type: "string",
      default: "",
      description: "6ª pílula (sai pela direita)",
    },
  },
});
