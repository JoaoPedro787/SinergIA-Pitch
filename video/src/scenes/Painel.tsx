import React from "react";
import { Interactive } from "remotion";
import { at, clamp, ease, lerp, prog } from "../lib/core";
import { CUT, FEATURE, STAR } from "../lib/motion";
import { caber, Letras } from "../lib/texto";
import { mix, tema, TINTA } from "../lib/theme";
import { andamento } from "../lib/pausas";
import { useQuadro, useTempo } from "../lib/tempo";
import { Recorte } from "../telas/Recorte";

type Props = { readonly palavra: string; readonly recurso: string };

const Flutua: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly r: number;
  readonly children: React.ReactNode;
}> = ({ x, y, w, h, r, children }) =>
  y < 1085 ? (
    <div
      className="o flutua"
      style={{
        width: w,
        height: h,
        borderRadius: r,
        transform: `translate(${x}px,${y}px)`,
      }}
    >
      {children}
    </div>
  ) : null;

const PainelInner: React.FC<Props> = ({ palavra, recurso }) => {
  const f = useQuadro(602, 403);
  const tempo = useTempo(602);
  const s = FEATURE.title(f);
  const y = FEATURE.titleY(f);
  const tinta = FEATURE.tint(f);
  const v = FEATURE.fade(f);
  const t = prog(f, 408, 426) * 100;
  const tam = caber(recurso, 1380, 124.8);
  return (
    <>
      {f < CUT.feature ? (
        <div
          className="c0 display clip"
          style={{
            fontSize: caber(palavra, 1250, 177),
            transform: at(956, 543, FEATURE.kicker(f)),
            backgroundImage: `linear-gradient(90deg, ${mix(tema.headA, tema.headB, t / 60)} ${8 - t * 0.2}%, ${tema.headB} ${62 - t * 0.25}%, ${mix(tema.headC, tema.headD, (t - 15) / 60)} 100%)`,
          }}
        >
          {palavra}
        </div>
      ) : null}
      {f >= CUT.feature && f < 450 ? (
        <div
          className="c0 display"
          style={{
            fontSize: tam,
            color: TINTA,
            transform: at(954, y - 9 * s, s),
          }}
        >
          <Letras
            texto={recurso}
            opacidade={(i, n) =>
              clamp((f - (421.9 + (i * 15.3) / (n - 1))) / 1.1)
            }
          />
        </div>
      ) : null}
      {f >= 450 && f < 480 ? (
        <div
          className="c0 display clip"
          style={{
            fontSize: tam,
            transform: at(954, y - 9 * s, s),
            opacity: FEATURE.titleA(f),
            backgroundImage: `linear-gradient(90deg, ${mix(TINTA, tema.headA, tinta)} ${-70 + 60 * v}%, ${mix(TINTA, tema.headB, tinta)} ${30 + 20 * v}%, ${mix(TINTA, tema.headB, tinta)} 100%)`,
          }}
        >
          {recurso}
        </div>
      ) : null}
      {/* aproximação lenta durante a pausa, ancorada no canto onde a estrela está presa */}
      <div
        className="camada"
        style={{
          transformOrigin: `242px ${FEATURE.windowY(f) + 2.5}px`,
          scale: String(1 + 0.03 * ease.inOut(andamento("painel", tempo))),
        }}
      >
        {f >= CUT.dashboard && FEATURE.windowY(f) < 1085 ? (
          <div
            className="o janela"
            style={{
              transform: `translate(239px,${FEATURE.windowY(f) - 4}px)`,
              opacity: lerp(0.9, 1, prog(f, 480, 504)),
            }}
          >
            <Recorte nome="rhInicio" escala={1442 / 1200} />
          </div>
        ) : null}
        <Flutua x={1420} y={FEATURE.phoneY(f) - 23.5} w={341} h={900} r={34}>
          <Recorte nome="inicioCelular" escala={341 / 360} />
        </Flutua>
        <Flutua x={100} y={FEATURE.salesY(f) - 34.5} w={350} h={340} r={13}>
          <Recorte nome="fila" escala={350 / 438} />
        </Flutua>
        <Flutua x={675} y={FEATURE.reportY(f) - 10.5} w={520} h={580} r={15}>
          <Recorte nome="absenteismo" escala={520 / 548} />
        </Flutua>
      </div>
    </>
  );
};
/** Cena 7: o recurso que mais vende e o painel do RH com três cartões. */
export const Painel = Interactive.create({
  Component: PainelInner,
  layout: "absolute-fill",
  schema: {
    palavra: { type: "string", default: "", description: "Palavra curta" },
    recurso: { type: "string", default: "", description: "Recurso" },
  },
});

const PONTAS = [
  [0, -1],
  [0.08, -0.3],
  [0.3, -0.08],
  [1, 0],
  [0.3, 0.08],
  [0.08, 0.3],
  [0, 1],
  [-0.08, 0.3],
  [-0.3, 0.08],
  [-1, 0],
  [-0.3, -0.08],
  [-0.08, -0.3],
  [0, -1],
];
const estrela = (x: number, y: number, r: number, rot: number) => {
  const c = Math.cos((rot * Math.PI) / 180) * r;
  const n = Math.sin((rot * Math.PI) / 180) * r;
  return (
    PONTAS.map(
      ([u, v], i) =>
        `${i === 0 ? "M" : i % 3 === 1 ? "C" : " "}${(x + u * c - v * n).toFixed(2)} ${(y + u * n + v * c).toFixed(2)}`,
    ).join("") + "Z"
  );
};
const EstrelaInner: React.FC = () => {
  const f = useQuadro(664.5, 465.5);
  const [x, y0, r, rot] = STAR(f);
  const y = f < 503 ? FEATURE.windowY(f) + 2.5 : y0;
  const hi = f < 521.5 ? prog(f, 506, 520) : 0;
  return (
    <svg
      viewBox="0 0 1920 1080"
      style={{ opacity: f > 538 ? lerp(1, 0.8, prog(f, 538, 544)) : 1 }}
    >
      <defs>
        <linearGradient
          id="brilho"
          gradientUnits="userSpaceOnUse"
          x1="248"
          y1="804"
          x2="1752"
          y2="276"
        >
          <stop stopColor={tema.star} />
          <stop
            offset=".3"
            stopColor={mix(tema.star, tema.starHi, hi * 0.35)}
          />
          <stop offset=".5" stopColor={mix(tema.star, tema.starHi, hi)} />
          <stop
            offset=".68"
            stopColor={mix(tema.star, tema.starHi, hi * 0.45)}
          />
          <stop offset="1" stopColor={tema.star} />
        </linearGradient>
      </defs>
      <path fill="url(#brilho)" d={estrela(x, y, Math.max(0.01, r), rot)} />
    </svg>
  );
};
/** A estrela nasce no canto da janela e limpa a tela para a cena do celular. */
export const Estrela = Interactive.create({
  Component: EstrelaInner,
  layout: "absolute-fill",
});
