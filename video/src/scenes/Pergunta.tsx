import React from "react";
import { Interactive } from "remotion";
import { at, clamp, ease, prog } from "../lib/core";
import { BALL, CUT, PILLS, Q } from "../lib/motion";
import { largura } from "../lib/texto";
import { tema, TINTA } from "../lib/theme";
import { antigo, BATIDA, novo, PAUSAS } from "../lib/pausas";
import { useQuadro, useTempo } from "../lib/tempo";

const PerguntaInner: React.FC<{ readonly texto: string }> = ({ texto }) => {
  const f = useQuadro(117);
  const n = Math.max(1, texto.length - 1);
  const cabe = Math.min(
    1,
    1290 / largura(texto, 100, { peso: 700, entreletra: "0em" }),
  );
  const ls = Q.tracking(f) * Math.min(1, 13 / n);
  const s = Q.scale(f) * cabe;
  const flash = f >= CUT.flash && f < CUT.flashEnd;
  return (
    <div
      className="c0 display"
      style={{
        fontSize: 100,
        fontWeight: Q.weight(f),
        letterSpacing: ls,
        color: flash ? "#fff" : TINTA,
        opacity: prog(f, 116.6, 122),
        transform: at(959.5 + (ls * cabe) / 2, Q.y(f) - 8.3 * s, s),
      }}
    >
      {texto}
    </div>
  );
};
/** Cena 2: a pergunta sozinha, com o flash na cor da marca. */
export const Pergunta = Interactive.create({
  Component: PerguntaInner,
  layout: "absolute-fill",
  schema: { texto: { type: "string", default: "", description: "Pergunta" } },
});

// Enquanto a pilha para para ser lida, a bolinha espera quicando na quinta pílula: um quique por batida.
const CONTATO = 92;
const ESPERA = PAUSAS.mensagens.batidas * BATIDA;
const QUIQUES = PAUSAS.mensagens.batidas;
const ALTURA = 76; // altura natural para um quique de uma batida

const trajeto = (t: number): number[] => {
  const esperou = t - novo(CONTATO);
  const [x0, y0] = BALL(CONTATO);
  const pilha = PILLS[4].rect;
  if (esperou <= 0) return BALL(t);
  if (esperou < ESPERA) {
    const u = ((esperou / ESPERA) * QUIQUES) % 1;
    const desceu = pilha(antigo(t))[1] - pilha(CONTATO)[1];
    return [x0, y0 + desceu - ALTURA * 4 * u * (1 - u)];
  }
  const f = t - ESPERA;
  const [x, y] = BALL(f);
  const desceu = pilha(antigo(novo(CONTATO) + ESPERA))[1] - pilha(CONTATO)[1];
  return [x, y + desceu * (1 - prog(f, CONTATO, 101, ease.inOut))];
};

const BolinhaInner: React.FC = () => {
  const f = useQuadro(31.5);
  const t = useTempo(31.5);
  const [x, y] = trajeto(t);
  const [x0, y0] = trajeto(t - 0.5);
  const [x1, y1] = trajeto(t + 0.5);
  const k = clamp((Math.hypot(x1 - x0, y1 - y0) - 25) / 330, 0, 0.75); // vira cápsula na direção do movimento
  return (
    <div
      className="o"
      style={{
        width: 62 * (1 + k),
        height: 62 * (1 - k * 0.16),
        borderRadius: 99,
        background: f >= CUT.flash && f < CUT.flashEnd ? "#fff" : tema.ball,
        opacity: prog(f, 31, 34),
        transform: at(x, y, 1, (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI),
      }}
    />
  );
};
export const Bolinha = Interactive.create({
  Component: BolinhaInner,
  layout: "absolute-fill",
});
