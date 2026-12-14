import React, { useCallback } from "react";
import { Interactive } from "remotion";
import { at, clamp, ease, lerp, prog, quadComFolga } from "../lib/core";
import { CUT, FOLDER, PANEL } from "../lib/motion";
import { rgb, tema } from "../lib/theme";
import { andamento } from "../lib/pausas";
import { useQuadro, useTempo } from "../lib/tempo";
import { Mao } from "../ui/icones";
import { Pasta } from "../ui/Pasta";
import { Tela } from "../telas/Tela";

type PastaProps = {
  readonly titulo: string;
  readonly subtitulo: string;
  readonly papel: string;
};
const pastaSchema = {
  titulo: { type: "string", default: "", description: "Nome da pasta" },
  subtitulo: { type: "string", default: "", description: "Legenda da pasta" },
  papel: { type: "string", default: "", description: "Título do papel" },
} as const;

const PastaInner: React.FC<PastaProps> = (textos) => {
  const f = useQuadro(269.5);
  const [cx, cy, w, h] = FOLDER.rect(f);
  const s = w / 571;
  const sq = h / w;
  const b = FOLDER.blur(f);
  const H = FOLDER.halo(f);
  return (
    <div
      className="camada"
      style={{ filter: b > 0.05 ? `blur(${b}px)` : undefined }}
    >
      {f >= 330 ? (
        <div
          className="o"
          style={{
            width: H,
            height: H,
            borderRadius: 24,
            background: tema.halo,
            opacity: prog(f, 330, 333),
            transform: `translate(${cx - H / 2}px,${cy - H / 2}px)`,
          }}
        />
      ) : null}
      <Pasta
        {...textos}
        sobe={(i) => FOLDER.lift(f - i * (f > 328 ? 3.2 : 1))}
        frente={FOLDER.front(f)}
        leque={FOLDER.fan(f)}
        entra={FOLDER.cardIn(f)}
        recorte={(571 * (1 - Math.min(1, sq))) / 2}
        rotuloBase={
          f < 274 ? lerp(42, 571 * (1 - sq) - 30, 1 - prog(f, 271.5, 274)) : 42
        }
        semRotulo={f < 273}
        style={{
          transform: `translate(${cx - w / 2}px,${cy - w / 2}px) scale(${s})`,
        }}
      />
    </div>
  );
};
/** Cena 4: a pasta de vidro abre no lugar da palavra. */
export const CenaPasta = Interactive.create({
  Component: PastaInner,
  layout: "absolute-fill",
  schema: pastaSchema,
});

const CursorInner: React.FC = () => {
  const f = useQuadro(271.5);
  let x: number;
  let y: number;
  let s = 0.82;
  let a = 1;
  let blur = 0;
  if (f < CUT.panel) {
    const [cx, cy] = FOLDER.rect(f);
    x = f < 297 ? 1432 : cx - 42.5;
    y =
      f < 297
        ? FOLDER.cursor(f)[1] - 41
        : f > 350
          ? cy + FOLDER.cursorUp(f)
          : 789;
    s = FOLDER.press(f);
    blur = f > 361 ? FOLDER.blur(f) * 0.8 : 0;
  } else {
    [x, y] = PANEL.cursor(f);
    a = PANEL.cursorA(f);
    blur = PANEL.blur(f) * 0.6;
  }
  return (
    <div
      className="o"
      style={{
        width: 82,
        height: 88,
        color: tema.cursor,
        opacity: a,
        filter: blur > 0.12 ? `blur(${blur}px)` : undefined,
        transform: at(x, y, s),
      }}
    >
      <Mao />
    </div>
  );
};
export const Cursor = Interactive.create({
  Component: CursorInner,
  layout: "absolute-fill",
});

// onde o balão do anexo aparece, em pixels do portal (1600 × 850)
const BALAO = { x: 1300, y: 402 };

const PortalInner: React.FC<PastaProps> = (textos) => {
  const f = useQuadro(365);
  const q = PANEL.quad(f);
  const b = PANEL.blur(f);
  const [oy, some] = PANEL.object(f);
  const k = 0.492 * (1 - some * 0.82);
  const vai = ease.inOut(some);
  const [r, forca] = PANEL.wave(f);
  const t = useTempo(365);
  const st = forca * (1 - prog(andamento("portal", t), 0.04, 0.3)); // a onda some durante a pausa, para a tela ser lida
  const c = rgb(tema.wave).join(",");
  const fora = prog(f, 388.5, 394);
  const onda = `radial-gradient(ellipse 62% 66% at 50% 52%, rgba(${c},0) ${(r - 0.62) * 100}%, rgba(${c},${st * 0.16}) ${(r - 0.42) * 100}%, rgba(${c},${st}) ${(r - 0.04) * 100}%, rgba(${c},${st}) ${(r + lerp(0.06, 0.6, fora)) * 100}%, rgba(${c},0) ${(r + lerp(0.46, 1.3, fora)) * 100}%)`;
  const anima = useCallback(
    (raiz: ShadowRoot) => {
      const balao = raiz.getElementById("msg-v1");
      if (balao) {
        balao.style.opacity = String(prog(f, 386.5, 389));
        balao.style.transformOrigin = "100% 50%";
        balao.style.scale = String(
          lerp(0.5, 1, prog(f, 386.5, 392.5, ease.outExpo)),
        );
      }
      const digitando = raiz.getElementById("digitando");
      if (digitando) digitando.style.opacity = String(prog(f, 391, 392.5));
    },
    [f],
  );
  return (
    <div
      className="camada"
      style={{ filter: b > 0.05 ? `blur(${b}px)` : undefined }}
    >
      <div
        className="o folga"
        style={{
          transform: quadComFolga(1600, 850, [
            [q[0], q[1]],
            [q[2], q[3]],
            [q[4], q[5]],
            [q[6], q[7]],
          ]),
        }}
      >
        <div className="portal">
          <div className="onda">
            <div
              className="abs"
              style={{
                left: 0,
                top: 0,
                transform: `scale(${1600 / 1333})`,
                transformOrigin: "0 0",
              }}
            >
              <Tela nome="chatDesktop" anima={anima} />
            </div>
            {st < 0.01 ? null : (
              <div
                className="abs"
                style={{ inset: 0, background: onda, mixBlendMode: "multiply" }}
              />
            )}
          </div>
          {some < 1 ? (
            <Pasta
              {...textos}
              sobe={() => lerp(0, 0.9, prog(f, 368, 380, ease.outCubic))}
              frente={1}
              leque={1}
              entra={1}
              style={{
                transform: `translate(${lerp(811, BALAO.x, vai) - (571 * k) / 2}px,${lerp(498 + oy * (1 - some), BALAO.y, vai) - (571 * k) / 2}px) scale(${k},${k * 0.99})`,
                opacity: 1 - clamp((some - 0.45) / 0.55) * 0.85,
              }}
            />
          ) : null}
          <div className="fio" />
        </div>
      </div>
    </div>
  );
};
/** Cena 5: a pasta cai no portal do colaborador e a onda confirma o envio. */
export const Portal = Interactive.create({
  Component: PortalInner,
  layout: "absolute-fill",
  schema: {
    ...pastaSchema,
  },
});
