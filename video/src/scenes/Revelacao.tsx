import React from "react";
import { Interactive } from "remotion";
import { clamp, ease, lerp, prog } from "../lib/core";
import { MEET } from "../lib/motion";
import { largura } from "../lib/texto";
import { LARANJA, MAGENTA, mix, tema, TINTA, VIOLETA } from "../lib/theme";
import { useQuadro } from "../lib/tempo";

type Props = { readonly linha: string; readonly destaque: string };

const RevelacaoInner: React.FC<Props> = ({ linha, destaque }) => {
  const q = useQuadro(206.5);
  // No vídeo de 30 s a pasta não entra: a frase para na pose do quadro 250 e sai encolhendo, direto para os agentes.
  const f = Math.min(q, 250);
  const sai = prog(q, 249, 254, ease.inCubic);
  const base = 90.4;
  const cabe = Math.min(
    1,
    1500 / (largura(linha, base) + largura(destaque, base) + 19),
    1000 / largura(linha, base),
  );
  const tam = base * cabe;
  const wA = largura(linha, tam);
  const wB = largura(destaque, tam);
  const avanca = Math.min(0.7, 1009 / wA - 1) / 0.7; // frases longas avançam menos, para não bater na pasta

  const s0 = MEET.scale(f);
  const s = f > 250 ? 1 + (s0 - 1) * avanca : s0;
  const gap = MEET.gap(f) * cabe;
  const meia = (wA + wB + gap) / 2;
  const y = 540 - 8 * s * cabe;
  let x = lerp(925.6 - (wA * s) / 2, 960 - meia, MEET.join(f));
  if (f > 250) {
    const push = clamp((960 - meia - 121) / 281, 0.1, 1.6);
    x =
      960 -
      meia -
      (f < 297
        ? MEET.left(f) * push
        : MEET.left(297) * push + (MEET.left(f) - 281));
  }
  const fundo = prog(f, 240, 246.5);
  const p = MEET.sweepA(f) * 100;
  const varre = `linear-gradient(90deg, ${mix(tema.gradA, TINTA, fundo)} ${p - 45}%, ${mix(tema.gradB, TINTA, fundo)} ${p - 8}%, ${mix(tema.gradDeep, TINTA, fundo)} ${p + 12}%, ${TINTA} ${p + 26}%)`;
  const n = linha.length;
  const cor = prog(f, 229, 243); // o destaque vai do preto ao gradiente da marca
  return (
    <div
      className="camada"
      style={{
        transform: `scale(${lerp(1, 0.6, sai)})`,
        opacity: 1 - sai,
      }}
    >
      <div
        className="c0 display"
        style={{
          fontSize: tam,
          transform: `translate(${x}px,${y}px) scale(${s}) translate(0,-50%)`,
          opacity: MEET.opacity(f),
        }}
      >
        {[...linha].map((c, i) => (
          <span
            key={i}
            className="letra clip"
            style={{
              backgroundImage: varre,
              backgroundSize: `${wA}px 100%`,
              backgroundPosition: `${i ? -largura(linha.slice(0, i), tam) : 0}px 0`,
              backgroundRepeat: "no-repeat",
              padding: ".2em 0",
              margin: "-.2em 0",
              opacity: clamp(
                (f - (203.2 + (i * 11.8) / Math.max(6, n - 1))) / 1.4,
              ),
            }}
          >
            {c}
          </span>
        ))}
      </div>
      {f >= 221 && f < 277 ? (
        <div
          className="c0 display clip"
          style={{
            fontSize: tam,
            transform: `translate(${f < 252 ? x + wA * s + gap : 960 - meia + wA + gap + MEET.accentX(f)}px,${y}px) scale(${f < 250 ? 1 : s}) translate(0,-50%)`,
            opacity: prog(f, 220.5, 224) * (1 - prog(f, 271, 277.5)),
            backgroundImage: `linear-gradient(95deg, ${mix(TINTA, VIOLETA, cor * 1.6)} 0%, ${mix(TINTA, MAGENTA, cor * 1.2)} 58%, ${mix(TINTA, LARANJA, cor)} 100%)`,
          }}
        >
          {destaque}
        </div>
      ) : null}
    </div>
  );
};
/** Cena 3: "Conheça seu novo" e a categoria do produto, na primeira virada da música. */
export const Revelacao = Interactive.create({
  Component: RevelacaoInner,
  layout: "absolute-fill",
  schema: {
    linha: { type: "string", default: "", description: "Linha" },
    destaque: {
      type: "string",
      default: "",
      description: "Categoria em destaque",
    },
  },
});
