import React from "react";
import { clamp, ease, lerp, prog, Pt, quadComFolga } from "../lib/core";
import { PHONE } from "../lib/motion";
import { VIOLETA } from "../lib/theme";
import { B, Ic, Simbolo, T } from "./base";

const CASCAS = 14;

const Cascas: React.FC<{
  readonly Q: readonly Pt[];
  readonly dx: number;
  readonly dy: number;
}> = ({ Q, dx, dy }) => (
  <>
    {Array.from({ length: CASCAS }, (_, i) => {
      const k = 1 - i / CASCAS;
      const q = Q.map(
        ([x, y], c) => [x + dx * k, y + dy * k * (c < 2 ? 0.35 : 1)] as const,
      );
      return (
        <div
          key={i}
          className="o folga"
          style={{ transform: quadComFolga(470, 980, q) }}
        >
          <div
            className="fone casca"
            style={{
              background:
                i < 2
                  ? "#a39bb5"
                  : "linear-gradient(100deg, #e8e4f1, #bfb8d0 45%, #e8e4f1)",
            }}
          />
        </div>
      );
    })}
  </>
);

const Balao: React.FC<{
  readonly f: number;
  readonly ini: number;
  readonly y: number;
  readonly h: number;
  readonly w: number;
  readonly meu?: boolean;
  readonly children: React.ReactNode;
}> = ({ f, ini, y, h, w, meu, children }) => {
  const abre = prog(f, ini + 1, ini + 7, ease.outCubic);
  return (
    <div
      className="abs"
      style={{
        top: y,
        width: w,
        height: h,
        ...(meu ? { right: 20 } : { left: 20 }),
        borderRadius: meu ? "26px 26px 8px 26px" : "8px 26px 26px 26px",
        background: meu ? VIOLETA : "#fff",
        color: meu ? "#fff" : "#0f172a",
        border: meu ? "none" : "1.5px solid #e2e8f0",
        boxShadow: "0 3px 10px rgba(30,20,70,.07)",
        opacity: prog(f, ini, ini + 5),
        transform: `scale(${lerp(0.4, 1, abre)})`,
        transformOrigin: meu ? "100% 100%" : "0 0",
      }}
    >
      <div style={{ opacity: prog(f, ini + 4, ini + 11) }}>{children}</div>
    </div>
  );
};

type Props = {
  readonly f: number;
  readonly pedido: string;
  readonly resposta: string;
  readonly confirma: string;
};
/** Celular 3D com o chat do colaborador (gabarito: templates/paginas/chat.html). */
export const Celular: React.FC<Props> = ({ f, pedido, resposta, confirma }) => {
  const q = PHONE.quad(f);
  const Q = [0, 2, 4, 6].map((i) => [q[i], q[i + 1]] as const);
  const [dx, dy] = PHONE.depth(f);
  const [c0, c1, c2] = PHONE.chat;
  const toque = prog(f, c2 - 4, c2 - 1) * (1 - prog(f, c2 + 2, c2 + 8));
  return (
    <div className="camada" style={{ opacity: prog(f, 521, 523) }}>
      <Cascas Q={Q} dx={dx} dy={dy} />
      <div className="o folga" style={{ transform: quadComFolga(470, 980, Q) }}>
        <div className="fone">
          <div className="corpo" />
          <div className="tela">
            <B
              x={0}
              y={0}
              w={440}
              h={142}
              bg="#fff"
              estilo={{ borderBottom: "1.5px solid #e6eaf1" }}
            />
            <B x={24} y={78} w={46} h={46}>
              <Simbolo />
            </B>
            <T
              x={82}
              y={92}
              t="Conversar com o SinergIA"
              s={22}
              p={700}
              max={300}
              estilo={{ fontFamily: "Poppins" }}
            />
            <T
              x={82}
              y={118}
              t="Tire dúvidas e envie atestados"
              s={16}
              p={400}
              cor="#64748b"
            />
            <Balao f={f} ini={c0} y={176} h={196} w={290} meu>
              <B
                x={18}
                y={18}
                w={254}
                h={112}
                r={14}
                bg="rgba(255,255,255,.95)"
              >
                {[0, 1, 2, 3].map((i) => (
                  <B
                    key={i}
                    x={22}
                    y={44 + i * 15}
                    w={[150, 120, 140, 70][i]}
                    h={6}
                    r={3}
                    bg="#d8ccf5"
                  />
                ))}
                <B x={22} y={18} w={96} h={10} r={5} bg={VIOLETA} />
                <B
                  x={196}
                  y={62}
                  w={38}
                  h={38}
                  r={19}
                  estilo={{ border: `3px solid ${VIOLETA}` }}
                >
                  <Ic
                    x={16}
                    y={16}
                    s={20}
                    nome="ok"
                    cor={VIOLETA}
                    traco={2.8}
                  />
                </B>
              </B>
              <Ic x={32} y={162} s={23} nome="clipe" cor="#fff" />
              <T x={52} y={162} t={pedido} s={21} p={600} max={222} />
            </Balao>
            <div
              className="abs"
              style={{ left: 20, top: 398, opacity: prog(f, c1 - 1, c1 + 5) }}
            >
              <B x={0} y={0} w={128} h={28} r={14} bg="#dbeafe">
                <T
                  x={64}
                  y={14}
                  t="A1 · Atestados"
                  s={14.5}
                  p={700}
                  cor="#1e40af"
                  al="c"
                />
              </B>
            </div>
            <Balao f={f} ini={c1} y={434} h={146} w={330}>
              <T x={22} y={36} t={resposta} s={22.5} p={600} max={288} />
              <B
                x={22}
                y={74}
                w={146}
                h={50}
                r={14}
                bg={VIOLETA}
                estilo={{ transform: `scale(${1 - 0.08 * toque})` }}
              >
                <T
                  x={73}
                  y={25}
                  t="Confirmar"
                  s={19}
                  p={600}
                  cor="#fff"
                  al="c"
                />
              </B>
              <B
                x={180}
                y={74}
                w={122}
                h={50}
                r={14}
                bg="#fff"
                estilo={{ border: "1.5px solid #cbd5e1" }}
              >
                <T
                  x={59}
                  y={24}
                  t="Corrigir"
                  s={19}
                  p={600}
                  cor="#334155"
                  al="c"
                />
              </B>
            </Balao>
            <Balao f={f} ini={c2} y={608} h={60} w={150} meu>
              <T x={75} y={30} t={confirma} s={21} p={600} al="c" />
            </Balao>
            <B
              x={0}
              y={842}
              w={440}
              h={108}
              bg="#fff"
              estilo={{ borderTop: "1.5px solid #e6eaf1" }}
            />
            <B
              x={22}
              y={862}
              w={50}
              h={50}
              r={15}
              bg="#fff"
              estilo={{ border: "1.5px solid #cbd5e1" }}
            >
              <Ic x={24} y={24} s={25} nome="clipe" cor="#475569" />
            </B>
            <B
              x={84}
              y={862}
              w={266}
              h={50}
              r={15}
              bg="#fff"
              estilo={{ border: "1.5px solid #cbd5e1" }}
            >
              <T
                x={18}
                y={24}
                t="Escreva sua mensagem…"
                s={18}
                p={400}
                cor="#94a3b8"
              />
            </B>
            <B x={362} y={862} w={56} h={50} r={15} bg={VIOLETA}>
              <Ic x={28} y={25} s={25} nome="enviar" cor="#fff" />
            </B>
            <B
              x={0}
              y={0}
              w={440}
              h={950}
              bg="#14101a"
              estilo={{ opacity: clamp(PHONE.dim(f)) }}
            />
          </div>
          <div className="entalhe" />
        </div>
      </div>
    </div>
  );
};
