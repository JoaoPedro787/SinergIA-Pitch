import React from "react";
import { useQuadro } from "../lib/tempo";
import { ease, lerp, prog, trackN } from "../lib/core";
import { cortado } from "../lib/pausas";
import { BG_A, BG_B, BG_C, BG_D, CUT, PANEL } from "../lib/motion";
import { rgb, tema, VIOLETA } from "../lib/theme";

const COR = rgb(tema.bgTint).join(",");
// queda gaussiana em degraus radiais
const mancha = (x: number, y: number, v: number, s: number) => {
  const st = Array.from({ length: 15 }, (_, i) => {
    const d = (i / 14) * 1.9;
    return `rgba(${COR},${(Math.min(0.99, v / 99) * Math.exp(-2 * d * d)).toFixed(4)}) ${(d * s).toFixed(1)}px`;
  });
  return `radial-gradient(circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, ${st.join(",")})`;
};

// cena dos agentes: entra com a órbita da referência (403-424) e devolve as manchas ao ponto de partida no corte
const AGENTES = trackN([
  [427, ...BG_A(427)],
  [560, 2140, 1300, 78, -240, -300, 44, 1000],
  [590, ...BG_A(418)],
  [602, ...BG_A(403)],
]);
const BEM_ESTAR = trackN([
  [838, ...BG_B(638)],
  [890, 1980, 1180, 78, -60, -150, 46, 980],
  [980, 1900, 1120, 70, 40, -80, 50, 1020],
  [1036, 2060, 1280, 0, -120, -220, 0, 900],
]);

// Sem a pasta e o portal, a saída da revelação faz a passagem que o portal fazia: branco para cinza e as manchas entrando.
const SEM_PASTA = cortado(300);

const manchas = (f: number) => {
  if (SEM_PASTA && f >= 249 && f < 254)
    return BG_A(lerp(398, 403, prog(f, 249, 254)));
  if (f < 398) return null;
  if (f < 427) return BG_A(f);
  if (f < 602) return AGENTES(f);
  if (f < 718) return BG_A(f - 199);
  if (f < 838) return BG_B(f - 199);
  if (f < 1036) return BEM_ESTAR(f);
  if (f < 1061) return null;
  return f < 1140 ? BG_C(f - 397) : BG_D(f - 397);
};

const base = (f: number) => {
  if (f < 128) {
    const v = Math.round(lerp(237, 255, prog(f, 123, 127)));
    return `rgb(${v},${v},${v})`;
  }
  if (f >= CUT.flash && f < CUT.flashEnd) return VIOLETA;
  if (SEM_PASTA && f >= 246 && f < 254) {
    const v = Math.round(lerp(255, 239, prog(f, 246, 254, ease.inOut)));
    return `rgb(${v},${v},${v})`;
  }
  if (f < CUT.panel) return "#fff";
  if (f < CUT.builtin) {
    const a = Math.round(lerp(239, 254, PANEL.bgWhite(f)));
    return `linear-gradient(rgb(${a},${a},${a}), #efefef 88%)`;
  }
  return "#efefef";
};

/** Fundo único do vídeo: cinza, branco, flash violeta e as duas manchas de cor que orbitam o quadro. */
export const Fundo: React.FC = () => {
  const f = useQuadro(0);
  const m = manchas(f);
  return (
    <div className="camada" style={{ background: base(f) }}>
      {m ? (
        <div
          className="camada"
          style={{
            background: `${mancha(m[0], m[1], m[2], m[6])}, ${mancha(m[3], m[4], m[5], m[6])}`,
          }}
        />
      ) : null}
    </div>
  );
};
