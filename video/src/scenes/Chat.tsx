import React, { useLayoutEffect, useRef } from "react";
import { Interactive } from "remotion";
import { prog } from "../lib/core";
import { PHONE } from "../lib/motion";
import { fita, retalho, RIBBON_MOTION as RM, SHARDS } from "../lib/ribbons";
import { largura } from "../lib/texto";
import { mix, rgb, tema, TINTA } from "../lib/theme";
import { useReferencia } from "../lib/tempo";
import { Celular } from "../ui/Celular";

const circulos = (ctx: CanvasRenderingContext2D, f: number) => {
  const [lx, ly] = PHONE.circleL(f);
  const lr = PHONE.circleLR(f);
  const [rx, ry, rr] = PHONE.circleR(f);
  let g = ctx.createLinearGradient(
    lx - 200,
    ly - lr * 0.55,
    lx + 560,
    ly - lr * 0.42,
  );
  g.addColorStop(0, tema.circleA);
  g.addColorStop(1, tema.circleB);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(lx, ly, lr, 0, 7);
  ctx.fill();
  const borda = rx - rr;
  const suave = 1 - prog(f, 578, 590);
  g = ctx.createLinearGradient(borda, 0, borda + 300, 40);
  g.addColorStop(
    0,
    suave > 0 ? mix(tema.circleC, "#f1edf9", suave * 0.62) : tema.circleC,
  );
  g.addColorStop(0.55, tema.circleC);
  g.addColorStop(1, tema.circleC);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(rx, ry, rr, 0, 7);
  ctx.fill();
  ctx.save();
  ctx.clip();
  g = ctx.createLinearGradient(0, 560, 0, 1100);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, `rgba(${rgb(tema.circleA).join(",")},.17)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1920, 1080);
  ctx.restore();
};

const atras = (ctx: CanvasRenderingContext2D, f: number) => {
  circulos(ctx, f);
  if (f >= 522 && f < 594.5) {
    const sobe = RM.rise(f);
    const u = sobe * 0.25 * prog(f, 526, 532);
    const b = RM.blue(f);
    const sb = RM.steelBack(f);
    const w = RM.white(f);
    if (f < 586) fita(ctx, "steelBack", sb[0], sb[1], 0, sobe * 1.02);
    fita(
      ctx,
      "blue",
      b[0],
      b[1],
      RM.blueX(f) - u,
      sobe * 1.05 - RM.blueX(f) * 0.06,
      f,
    );
    if (f < 583.5) fita(ctx, "white", w[0], w[1], -u, sobe, f);
  }
  if (f >= 582.5 && f < 594) retalho(ctx, SHARDS.white(f), "#ffffff");
  if (f >= 585 && f < 603) {
    ctx.globalAlpha = 1 - prog(f, 600, 603);
    retalho(ctx, SHARDS.steel(f), tema.steelHi, 8);
    ctx.globalAlpha = 1;
  }
};
const frente = (ctx: CanvasRenderingContext2D, f: number) => {
  if (f >= 522 && f < 585)
    fita(
      ctx,
      "steelFront",
      0,
      RM.steelFront(f),
      prog(f, 580, 586) * 34,
      RM.rise(f) * 0.7,
    );
};

const Tela: React.FC<{
  readonly f: number;
  readonly pinta: (ctx: CanvasRenderingContext2D, f: number) => void;
}> = ({ f, pinta }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 1920, 1080);
    pinta(ctx, f);
  }, [f, pinta]);
  return (
    <canvas
      ref={ref}
      width={1920}
      height={1080}
      className="abs"
      style={{ left: 0, top: 0 }}
    />
  );
};

const HX = [188, 289, 536];
const HY = [355, 517, 677];
const ATRASO = [0, 1, 2.6];

type Props = {
  readonly titulo1: string;
  readonly titulo2: string;
  readonly titulo3: string;
  readonly pedido: string;
  readonly resposta: string;
  readonly confirma: string;
};
const ChatInner: React.FC<Props> = ({
  titulo1,
  titulo2,
  titulo3,
  pedido,
  resposta,
  confirma,
}) => {
  const f = useReferencia(519);
  const titulos = [titulo1, titulo2, titulo3];
  const cabe = Math.min(
    1,
    ...titulos.map(
      (t, i) => (1075 - HX[i]) / largura(t, 170, { entreletra: "0.003em" }),
    ),
  );
  return (
    <>
      <Tela f={f} pinta={atras} />
      <Celular f={f} pedido={pedido} resposta={resposta} confirma={confirma} />
      <Tela f={f} pinta={frente} />
      {titulos.map((t, i) =>
        f >= 590 + i * 1.4 ? (
          <div
            key={i}
            className="c0 display"
            style={{
              color: TINTA,
              fontSize: 170 * cabe,
              letterSpacing: "0.003em",
              transform: `translate(${HX[i] + PHONE.headX(f - ATRASO[i])}px,${HY[i] + PHONE.headOut[i](f)}px) translate(0,-50%)`,
              opacity: prog(f, 589.5 + i * 2, 599.5 + i * 2.1),
            }}
          >
            {t}
          </div>
        ) : null,
      )}
    </>
  );
};
/** Cena 8: celular 3D com o chat do colaborador e as fitas no gradiente da marca. */
export const Chat = Interactive.create({
  Component: ChatInner,
  layout: "absolute-fill",
  schema: {
    titulo1: { type: "string", default: "", description: "Título, linha 1" },
    titulo2: { type: "string", default: "", description: "Título, linha 2" },
    titulo3: { type: "string", default: "", description: "Título, linha 3" },
    pedido: {
      type: "string",
      default: "",
      description: "Mensagem do colaborador",
    },
    resposta: {
      type: "string",
      default: "",
      description: "Resposta do agente",
    },
    confirma: { type: "string", default: "", description: "Confirmação" },
  },
});
