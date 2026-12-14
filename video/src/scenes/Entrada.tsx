import React from "react";
import { Interactive } from "remotion";
import { at, clamp, ease, lerp, prog, quadComFolga } from "../lib/core";
import { CUT, FOLDER, PANEL } from "../lib/motion";
import { rgb, tema, VIOLETA } from "../lib/theme";
import { useReferencia } from "../lib/tempo";
import { B, Ic, T } from "../ui/base";
import { Icone, Mao, NomeIcone } from "../ui/icones";
import { Pasta } from "../ui/Pasta";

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
  const f = useReferencia(270);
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
  const f = useReferencia(272);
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

// Menu real do colaborador (servicos/a0/web/visual.py)
const MENU: readonly (readonly [NomeIcone, string])[] = [
  ["casa", "Início"],
  ["chat", "Conversar"],
  ["arquivoMais", "Registrar ausência"],
  ["prancheta", "Meus atestados"],
  ["caixa", "Mensagens"],
  ["usuario", "Meus dados"],
];

type PortalProps = PastaProps & {
  readonly botao: string;
  readonly ou: string;
  readonly instrucao: string;
};
const PortalInner: React.FC<PortalProps> = ({
  botao,
  ou,
  instrucao,
  ...textos
}) => {
  const f = useReferencia(365);
  const q = PANEL.quad(f);
  const b = PANEL.blur(f);
  const g = PANEL.box(f);
  const L = lerp(450, 423, g);
  const tp = lerp(336, 317, g);
  const W = lerp(1147, 1174, g) - L;
  const H = lerp(653, 655, g) - tp;
  const pr = PANEL.prompt(f);
  const [oy, some] = PANEL.object(f);
  const k = 0.492 * (1 - some * 0.82);
  const [r, st] = PANEL.wave(f);
  const c = rgb(tema.wave).join(",");
  const fora = prog(f, 388.5, 394);
  const onda = `radial-gradient(ellipse 62% 66% at 50% 52%, rgba(${c},0) ${(r - 0.62) * 100}%, rgba(${c},${st * 0.16}) ${(r - 0.42) * 100}%, rgba(${c},${st}) ${(r - 0.04) * 100}%, rgba(${c},${st}) ${(r + lerp(0.06, 0.6, fora)) * 100}%, rgba(${c},0) ${(r + lerp(0.46, 1.3, fora)) * 100}%)`;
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
          <div
            className="onda"
            style={{ background: st < 0.01 ? undefined : onda }}
          />
          <div className="divisa" />
          {MENU.map(([ic, t], i) => {
            const y = 150 + i * 72;
            const on = i === 1;
            return (
              <React.Fragment key={t}>
                {on ? (
                  <B
                    x={1}
                    y={y - 28}
                    w={7}
                    h={56}
                    bg={VIOLETA}
                    estilo={{ borderRadius: "0 8px 8px 0" }}
                  />
                ) : null}
                <Ic
                  x={62}
                  y={y}
                  s={29}
                  nome={ic}
                  cor={on ? VIOLETA : "#a3a3ab"}
                />
                <T
                  x={94}
                  y={y}
                  t={t}
                  s={22}
                  cor={on ? VIOLETA : "#9d9da6"}
                  max={180}
                />
              </React.Fragment>
            );
          })}
          <T x={41} y={741} t="Ana Souza" s={21} p={600} cor="#5b5b63" />
          <T x={41} y={770} t="Funcionário" s={18} cor="#9d9da6" />
          <div
            className="abs"
            style={{ left: L, top: tp, width: W, height: H }}
          >
            <svg style={{ overflow: "visible" }}>
              <rect
                width={W}
                height={H}
                rx="18"
                fill="none"
                stroke="#c9ccd2"
                strokeWidth="3.2"
                strokeDasharray="11 9"
                opacity={lerp(0.55, 1, prog(f, 384, 392))}
              />
            </svg>
            <div
              className="abs"
              style={{
                inset: 0,
                opacity: pr,
                transform: `scale(${lerp(0.8, 1, ease.outCubic(pr))})`,
              }}
            >
              <div className="botao">
                <div style={{ width: 31, height: 31 }}>
                  <Icone nome="envio" traco={2.2} />
                </div>
                {botao}
              </div>
              <T x={W / 2} y={202} t={ou} s={21} p={400} cor="#7d8084" al="c" />
              <T x={W / 2} y={246} t={instrucao} s={25} cor="#3f4348" al="c" />
            </div>
          </div>
          {some < 1 ? (
            <Pasta
              {...textos}
              sobe={() => lerp(0, 0.9, prog(f, 368, 380, ease.outCubic))}
              frente={1}
              leque={1}
              entra={1}
              style={{
                transform: `translate(${811 - (571 * k) / 2 + some * 4}px,${498 + oy - (571 * k) / 2}px) scale(${k},${k * 0.99})`,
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
    botao: { type: "string", default: "", description: "Botão" },
    ou: { type: "string", default: "", description: "Separador" },
    instrucao: { type: "string", default: "", description: "Instrução" },
  },
});
