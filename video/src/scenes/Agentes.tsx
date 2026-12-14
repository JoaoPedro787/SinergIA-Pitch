import React from "react";
import { Interactive } from "remotion";
import { arrive, at, clamp, ease, lerp, prog } from "../lib/core";
import { Letras, caber, largura } from "../lib/texto";
import { BATIDA, useQuadro } from "../lib/tempo";
import { AGENTE, TINTA, VIOLETA } from "../lib/theme";
import { B, Ic, Simbolo, T } from "../ui/base";
import { NomeIcone } from "../ui/icones";

type Props = {
  readonly titulo: string;
  readonly agente1: string;
  readonly funcao1: string;
  readonly agente2: string;
  readonly funcao2: string;
  readonly agente3: string;
  readonly funcao3: string;
  readonly mensagem: string;
  readonly desfecho: string;
  readonly resposta1: string;
  readonly resposta2: string;
};

const b = (k: number) => k * BATIDA - 0.4; // batida k dentro da cena
const NUCLEO = { x: 960, y: 480 };
const CARTOES = { y: 832, w: 520, h: 196, x: [380, 960, 1540] };
const TOPO = CARTOES.y - CARTOES.h / 2;

// curva do núcleo até o topo de cada cartão
const ponto = (x1: number, t: number) => {
  const y0 = NUCLEO.y + 60;
  const c1 = [NUCLEO.x, y0 + 170];
  const c2 = [x1, TOPO - 170];
  const u = 1 - t;
  const f = (p0: number, p1: number, p2: number, p3: number) =>
    u ** 3 * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t ** 3 * p3;
  return [f(NUCLEO.x, c1[0], c2[0], x1), f(y0, c1[1], c2[1], TOPO)] as const;
};
const curva = (x1: number) =>
  `M${NUCLEO.x} ${NUCLEO.y + 60}C${NUCLEO.x} ${NUCLEO.y + 230} ${x1} ${TOPO - 170} ${x1} ${TOPO}`;

const IDA = [121, 134];
const VOLTA = [137, 144];

const AgentesInner: React.FC<Props> = (p) => {
  const f = useQuadro(403, 0);
  const sai = prog(f, b(12) - 7, b(12) + 1, ease.inCubic); // cartões e linhas saem
  const fim = prog(f, 190, 199, ease.inCubic); // a cena encolhe para o corte
  const sobe = prog(f, 42, 60, ease.inOut);
  const sT = lerp(1.5, 1, arrive(f, 0, 24)) * lerp(1, 0.56, sobe);
  const entraNucleo = arrive(f, b(4) - 1, 20);
  const bate = [119, 144].reduce(
    (s, q) => s + (f >= q ? Math.exp(-(f - q) / 4) : 0),
    0,
  );
  const agentes: readonly (readonly [string, string, NomeIcone, string])[] = [
    [p.agente1, p.funcao1, "prancheta", AGENTE.a1],
    [p.agente2, p.funcao2, "chat", AGENTE.a2],
    [p.agente3, p.funcao3, "coracao", AGENTE.a3],
  ];
  const chupa = prog(f, b(9), b(9) + 8, ease.inCubic);
  const tamMsg = 42;
  const wMsg = largura(p.mensagem, tamMsg, { peso: 600 }) + 100;
  const sDesf = lerp(1.5, 1, arrive(f, b(12), 22));
  return (
    <div
      className="camada"
      style={{
        transform: `scale(${lerp(1 + f * 0.00008, 0.5, fim)})`,
        opacity: 1 - fim,
      }}
    >
      {f < b(12) + 1 ? (
        <div
          className="c0 display"
          style={{
            fontSize: caber(p.titulo, 1400, 128),
            color: TINTA,
            opacity: 1 - sai,
            transform: at(960, lerp(532, 138, sobe) - sai * 120, sT),
          }}
        >
          <Letras
            texto={p.titulo}
            opacidade={(i, n) => clamp((f + 3 - (i * 17) / (n - 1)) / 1.4)}
          />
        </div>
      ) : null}

      <svg
        viewBox="0 0 1920 1080"
        className="abs"
        style={{ inset: 0, opacity: 1 - sai }}
      >
        {CARTOES.x.map((x, i) => (
          <path
            key={x}
            d={curva(x)}
            pathLength={1}
            fill="none"
            stroke="#cbb8f3"
            strokeWidth="4"
            strokeDasharray="1 1"
            strokeDashoffset={1 - arrive(f, b(5 + i) - 3, 14)}
            opacity={f > b(5 + i) - 3 ? 1 : 0}
          />
        ))}
        {[0, 1].map((i) => {
          const ida = prog(f, IDA[0], IDA[1], ease.inOut);
          const volta = prog(f, VOLTA[0], VOLTA[1], ease.inOut);
          if (f < IDA[0] || f > VOLTA[1]) return null;
          return [0, 1, 2, 3].map((k) => {
            const t =
              f < VOLTA[0]
                ? clamp(ida - k * 0.045)
                : clamp(1 - volta + k * 0.045);
            const [x, y] = ponto(CARTOES.x[i], t);
            return (
              <circle
                key={`${i}${k}`}
                cx={x}
                cy={y}
                r={15 - k * 3}
                fill={VIOLETA}
                opacity={1 - k * 0.22}
              />
            );
          });
        })}
      </svg>

      {f >= b(4) - 1 && f < b(12) + 1 ? (
        <div
          className="o"
          style={{
            width: 232,
            height: 232,
            borderRadius: 232,
            background: "#fff",
            boxShadow: `0 16px 60px rgba(80,40,170,.16), 0 0 0 ${26 * bate}px rgba(124,58,237,${0.16 * bate})`,
            opacity: prog(f, b(4) - 1, b(4) + 4) * (1 - sai),
            transform: at(
              NUCLEO.x,
              NUCLEO.y,
              lerp(0.5, 1, entraNucleo) * (1 + 0.09 * bate),
            ),
          }}
        >
          <B x={46} y={46} w={140} h={140}>
            <Simbolo abre={1 - arrive(f, b(4) + 2, 18)} />
          </B>
        </div>
      ) : null}

      {agentes.map(([nome, funcao, ic, cor], i) => {
        const ini = b(5 + i);
        if (f < ini || f > b(12) + 1) return null;
        const e = arrive(f, ini, 11); // assenta antes da pausa
        const ativo = i < 2 ? prog(f, IDA[1] - 1 + i, IDA[1] + 4 + i) : 0;
        return (
          <div
            key={nome}
            className="o"
            style={{
              width: CARTOES.w,
              height: CARTOES.h,
              background: "#fff",
              borderRadius: 38,
              boxShadow: `0 14px 50px rgba(70,50,130,.12), inset 0 0 0 ${3.5 * ativo}px ${VIOLETA}`,
              opacity: prog(f, ini, ini + 4) * (1 - sai),
              transform: at(
                CARTOES.x[i],
                lerp(CARTOES.y + 190, CARTOES.y, e) + sai * 260,
                lerp(0.8, 1, e) * (1 + 0.03 * Math.sin(ativo * Math.PI)),
              ),
            }}
          >
            <B
              x={34}
              y={46}
              w={104}
              h={104}
              r={30}
              bg={ativo > 0.5 ? VIOLETA : "#f1eafe"}
            >
              <Ic
                x={52}
                y={52}
                s={56}
                nome={ativo > 0.5 ? "ok" : ic}
                cor={ativo > 0.5 ? "#fff" : VIOLETA}
                traco={ativo > 0.5 ? 2.6 : 1.9}
              />
            </B>
            <T
              x={166}
              y={77}
              t={nome}
              s={40}
              p={600}
              max={306}
              estilo={{ letterSpacing: "-0.02em" }}
            />
            <T
              x={166}
              y={124}
              t={funcao}
              s={32}
              p={400}
              cor="#64748b"
              max={320}
            />
            <B x={478} y={26} w={16} h={16} r={8} bg={cor} />
          </div>
        );
      })}

      {f >= b(8) - 2 && chupa < 1 ? (
        <div
          className="o pilula"
          style={{
            width: wMsg,
            height: 98,
            background: VIOLETA,
            fontSize: tamMsg,
            fontWeight: 600,
            boxShadow: "0 18px 50px rgba(90,40,190,.3)",
            opacity:
              prog(f, b(8) - 2, b(8) + 3) * (1 - clamp((chupa - 0.75) * 4)),
            transform: at(
              960,
              lerp(282, NUCLEO.y, chupa),
              lerp(1.9, 1, arrive(f, b(8) - 2, 18)) * lerp(1, 0.08, chupa),
            ),
          }}
        >
          {p.mensagem}
        </div>
      ) : null}

      {f >= b(12) ? (
        <>
          <div
            className="c0 display"
            style={{
              fontSize: caber(p.desfecho, 1300, 134),
              color: TINTA,
              opacity: prog(f, b(12), b(12) + 3),
              transform: at(960, 196, sDesf),
            }}
          >
            {p.desfecho}
          </div>
          {/* a pergunta continua na tela, como numa conversa, alinhada à direita do cartão */}
          <div
            className="o pilula"
            style={{
              width: wMsg,
              height: 98,
              background: VIOLETA,
              borderRadius: "49px 49px 14px 49px",
              fontSize: tamMsg,
              fontWeight: 600,
              boxShadow: "0 18px 50px rgba(90,40,190,.25)",
              opacity: prog(f, b(12), b(12) + 4),
              transform: at(
                1440 - wMsg / 2,
                lerp(500, 438, arrive(f, b(12), 18)),
                lerp(0.6, 1, arrive(f, b(12), 16)),
              ),
            }}
          >
            {p.mensagem}
          </div>
          <div
            className="o"
            style={{
              width: 960,
              height: 356,
              background: "#fff",
              borderRadius: "14px 48px 48px 48px",
              boxShadow: "0 22px 80px rgba(70,50,130,.15)",
              opacity: prog(f, b(12) + 1, b(12) + 6),
              transform: at(
                960,
                lerp(540, 716, arrive(f, b(12) + 1, 20)),
                lerp(0.3, 1, arrive(f, b(12) + 1, 18)),
              ),
            }}
          >
            <B x={44} y={46} w={92} h={92}>
              <Simbolo />
            </B>
            {[p.resposta1, p.resposta2].map((t, i) => {
              const e = arrive(f, b(12.25 + i * 0.5), 14);
              return (
                <div
                  key={i}
                  className="abs"
                  style={{
                    left: 176,
                    top: 46 + i * 140,
                    opacity: prog(
                      f,
                      b(12.25 + i * 0.5),
                      b(12.25 + i * 0.5) + 5,
                    ),
                    transform: `translateY(${(1 - e) * 40}px)`,
                  }}
                >
                  <B x={0} y={8} w={18} h={18} r={9} bg={agentes[i][3]} />
                  <T x={34} y={17} t={agentes[i][0]} s={30} cor="#64748b" />
                  <T
                    x={0}
                    y={72}
                    t={t}
                    s={46}
                    p={600}
                    max={740}
                    estilo={{ letterSpacing: "-0.02em" }}
                  />
                </div>
              );
            })}
          </div>
        </>
      ) : null}
    </div>
  );
};

/** Cena 6 (nova): três agentes trabalham juntos e o colaborador recebe uma resposta só. 16 batidas. */
export const Agentes = Interactive.create({
  Component: AgentesInner,
  layout: "absolute-fill",
  schema: {
    titulo: { type: "string", default: "", description: "Título" },
    agente1: { type: "string", default: "", description: "Agente 1" },
    funcao1: {
      type: "string",
      default: "",
      description: "O que o agente 1 faz",
    },
    agente2: { type: "string", default: "", description: "Agente 2" },
    funcao2: {
      type: "string",
      default: "",
      description: "O que o agente 2 faz",
    },
    agente3: { type: "string", default: "", description: "Agente 3" },
    funcao3: {
      type: "string",
      default: "",
      description: "O que o agente 3 faz",
    },
    mensagem: {
      type: "string",
      default: "",
      description: "Mensagem com dois pedidos",
    },
    desfecho: { type: "string", default: "", description: "Desfecho" },
    resposta1: {
      type: "string",
      default: "",
      description: "Resposta do agente 1",
    },
    resposta2: {
      type: "string",
      default: "",
      description: "Resposta do agente 2",
    },
  },
});
