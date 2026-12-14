import React from "react";
import { AGENTE, LARANJA, MAGENTA, VIOLETA } from "../lib/theme";
import { B, Ic, NomeMarca, Simbolo, T } from "./base";
import { NomeIcone } from "./icones";

// Telas do RH redesenhadas a partir de servicos/a0/templates. Todos os números são fictícios.
export const MENU_RH: readonly (readonly [NomeIcone, string, number?])[] = [
  ["casa", "Início"],
  ["prancheta", "Fila de validação", 4],
  ["lista", "Casos"],
  ["alerta", "Alertas", 3],
  ["chat", "Chat de dados"],
  ["caixa", "Mensagens"],
  ["coracao", "Acompanhamento"],
  ["estetoscopio", "Médicos e clínicas"],
  ["texto", "Modelos de mensagem"],
  ["usuarios", "Colaboradores"],
  ["grafico", "Dashboard"],
];
const CINZA = "#64748b";
export const NUMEROS: readonly (readonly [
  string,
  string,
  NomeIcone,
  string,
])[] = [
  ["Fila de validação", "4", "prancheta", VIOLETA],
  ["Casos escalados", "1", "alerta", "#EF4444"],
  ["Alertas abertos", "3", "sino", LARANJA],
  ["Mensagens não lidas", "2", "caixa", "#3B82F6"],
];
const ESTADOS: readonly (readonly [string, number])[] = [
  ["Em acompanhamento", 18],
  ["Sem pendências", 13],
  ["Validado", 9],
  ["Em validação no RH", 4],
  ["Escalado", 1],
];
const HOJE: readonly (readonly [string, string])[] = [
  ["Ativos", "388"],
  ["Afastados hoje", "9"],
  ["De férias hoje", "14"],
  ["Casos abertos hoje", "6"],
];
const ABSENTEISMO = [3.4, 3.9, 3.6, 4.1, 3.5, 3.2, 2.9, 3.1, 2.7];

export const PainelRH: React.FC = () => {
  const linha = ABSENTEISMO.map((v, i) => [40 + i * 80, 190 - (v - 2.2) * 78]);
  const d = linha.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");
  return (
    <>
      <B x={0} y={0} w={1442} h={1010} bg="#f8fafc" />
      <B
        x={0}
        y={0}
        w={262}
        h={1010}
        bg="#fff"
        estilo={{ borderRight: "1.5px solid #e6eaf1" }}
      />
      <B x={32} y={34} w={42} h={42}>
        <Simbolo />
      </B>
      <div className="abs" style={{ left: 80, top: 41 }}>
        <NomeMarca tamanho={30} />
      </div>
      {MENU_RH.map(([ic, t, n], i) => {
        const y = 136 + i * 60;
        const on = i === 0;
        return (
          <React.Fragment key={t}>
            {on ? (
              <B x={16} y={y - 25} w={230} h={50} r={15} bg="#f5f0ff" />
            ) : null}
            <Ic x={44} y={y} s={25} nome={ic} cor={on ? VIOLETA : CINZA} />
            <T
              x={68}
              y={y}
              t={t}
              s={17.5}
              p={on ? 600 : 500}
              cor={on ? VIOLETA : "#475569"}
              max={148}
            />
            {n ? (
              <B x={214} y={y - 12} w={25} h={24} r={12} bg={MAGENTA}>
                <T
                  x={12.5}
                  y={12}
                  t={String(n)}
                  s={14}
                  p={700}
                  cor="#fff"
                  al="c"
                />
              </B>
            ) : null}
          </React.Fragment>
        );
      })}
      <T
        x={300}
        y={62}
        t="Bom trabalho, RH"
        s={35}
        p={700}
        estilo={{ fontFamily: "Poppins" }}
      />
      <T x={300} y={104} t="Os números de hoje" s={19} p={400} cor={CINZA} />
      {NUMEROS.map(([t, v, ic, cor], i) => {
        const on = i === 0;
        return (
          <div
            key={t}
            className="cartao"
            style={{
              left: 300 + i * 279,
              top: 140,
              width: 262,
              height: 148,
              ...(on
                ? {
                    background: `linear-gradient(130deg, ${VIOLETA}, #a21caf)`,
                    border: "none",
                  }
                : null),
            }}
          >
            <B
              x={22}
              y={22}
              w={48}
              h={48}
              r={14}
              bg={on ? "rgba(255,255,255,.2)" : cor + "1c"}
            >
              <Ic x={24} y={24} s={27} nome={ic} cor={on ? "#fff" : cor} />
            </B>
            <T
              x={238}
              y={47}
              t={v}
              s={52}
              p={800}
              cor={on ? "#fff" : "#0f172a"}
              al="d"
              estilo={{ fontFamily: "Poppins" }}
            />
            <T
              x={22}
              y={114}
              t={t}
              s={18.5}
              p={600}
              cor={on ? "#fff" : "#334155"}
              max={220}
            />
          </div>
        );
      })}
      <div
        className="cartao"
        style={{ left: 300, top: 310, width: 690, height: 300 }}
      >
        <T
          x={28}
          y={40}
          t="Casos de atestado por estado"
          s={22}
          p={600}
          estilo={{ fontFamily: "Poppins" }}
        />
        {ESTADOS.map(([t, v], i) => (
          <React.Fragment key={t}>
            <T x={212} y={88 + i * 43} t={t} s={17} cor="#475569" al="d" />
            <B
              x={228}
              y={78 + i * 43}
              w={v * 21}
              h={20}
              r={6}
              bg={VIOLETA}
              estilo={{ opacity: 1 - i * 0.13 }}
            />
            <T
              x={240 + v * 21}
              y={88 + i * 43}
              t={String(v)}
              s={16}
              p={600}
              cor="#334155"
            />
          </React.Fragment>
        ))}
      </div>
      <div
        className="cartao"
        style={{ left: 1010, top: 310, width: 389, height: 300 }}
      >
        <T
          x={28}
          y={40}
          t="Hoje na empresa"
          s={22}
          p={600}
          estilo={{ fontFamily: "Poppins" }}
        />
        {HOJE.map(([t, v], i) => (
          <React.Fragment key={t}>
            <T x={28} y={96 + i * 50} t={t} s={18} cor={CINZA} />
            <T x={360} y={96 + i * 50} t={v} s={19} p={700} al="d" />
          </React.Fragment>
        ))}
      </div>
      <div
        className="cartao"
        style={{ left: 300, top: 632, width: 1099, height: 330 }}
      >
        <T
          x={122}
          y={40}
          t="Absenteísmo por mês (%)"
          s={22}
          p={600}
          estilo={{ fontFamily: "Poppins" }}
        />
        <div
          className="abs"
          style={{ left: 250, top: 50, width: 760, height: 220 }}
        >
          <svg viewBox="0 0 760 220">
            {[40, 90, 140, 190].map((y) => (
              <path
                key={y}
                d={`M20 ${y}H740`}
                stroke="#eef1f6"
                strokeWidth="2"
              />
            ))}
            <path d={`${d}V212H40Z`} fill={VIOLETA} opacity=".09" />
            <path
              d={d}
              fill="none"
              stroke={VIOLETA}
              strokeWidth="4.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {linha.map(([x, y]) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="6"
                fill="#fff"
                stroke={VIOLETA}
                strokeWidth="4"
              />
            ))}
          </svg>
        </div>
      </div>
    </>
  );
};

/** Cartão flutuante da esquerda: um atestado que precisa do olhar do RH. */
export const CartaoFila: React.FC = () => (
  <>
    <T
      x={18}
      y={27}
      t="Fila de validação"
      s={16.5}
      p={700}
      estilo={{ fontFamily: "Poppins" }}
    />
    <T x={18} y={54} t="João P. · Pintura" s={14} cor={CINZA} />
    <B
      x={18}
      y={74}
      w={257}
      h={76}
      r={14}
      bg="#fffbeb"
      estilo={{ border: "1.5px solid #fde68a" }}
    >
      <T x={14} y={24} t="Divergência" s={14.5} p={700} cor="#92400e" />
      <T x={14} y={48} t="Profissional fora da lista" s={14.5} cor="#92400e" />
    </B>
    <B x={18} y={166} w={257} h={34} r={11} bg={VIOLETA}>
      <T x={128} y={17} t="Validar" s={15} p={600} cor="#fff" al="c" />
    </B>
    <B
      x={18}
      y={208}
      w={257}
      h={34}
      r={11}
      bg="#fff"
      estilo={{ border: "1.5px solid #cbd5e1" }}
    >
      <T
        x={128}
        y={16}
        t="Pedir correção"
        s={15}
        p={600}
        cor="#334155"
        al="c"
      />
    </B>
  </>
);

const arco = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const P = (a: number) => {
    const t = ((a - 90) * Math.PI) / 180;
    return `${(cx + r * Math.cos(t)).toFixed(2)} ${(cy + r * Math.sin(t)).toFixed(2)}`;
  };
  return `M${P(a0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${P(a1)}`;
};
const TIPOS: readonly (readonly [string, number, string])[] = [
  ["Médico", 62, VIOLETA],
  ["Odontológico", 23, "#c084fc"],
  ["Comparecimento", 15, "#e9d5ff"],
];
export const CartaoTipos: React.FC = () => {
  const ini = TIPOS.map(
    (_, i) => TIPOS.slice(0, i).reduce((s, x) => s + x[1], 0) * 3.6,
  );
  return (
    <>
      <T
        x={16}
        y={24}
        t="Atestados por tipo"
        s={15.5}
        p={700}
        estilo={{ fontFamily: "Poppins" }}
      />
      <div
        className="abs"
        style={{ left: 0, top: 36, width: 238, height: 112 }}
      >
        <svg viewBox="0 0 238 112">
          {TIPOS.map(([t, v, cor], i) => (
            <path
              key={t}
              d={arco(119, 56, 39, ini[i] + 2, ini[i] + v * 3.6 - 2)}
              fill="none"
              stroke={cor}
              strokeWidth="18"
            />
          ))}
        </svg>
      </div>
      {TIPOS.map(([t, v, cor], i) => (
        <React.Fragment key={t}>
          <B x={18} y={157 + i * 20} w={9} h={9} r={5} bg={cor} />
          <T x={34} y={162 + i * 20} t={t} s={13} cor="#475569" />
          <T x={220} y={162 + i * 20} t={`${v}%`} s={13} p={700} al="d" />
        </React.Fragment>
      ))}
    </>
  );
};

const ATALHOS: readonly (readonly [string, string, NomeIcone, string])[] = [
  [
    "Conversar",
    "Dúvidas e atestados",
    "chat",
    `linear-gradient(135deg, ${VIOLETA}, #c026d3)`,
  ],
  [
    "Registrar ausência",
    "Em 3 passos",
    "arquivoMais",
    "linear-gradient(135deg, #8b5cf6, #6d28d9)",
  ],
  [
    "Meus atestados",
    "Situação e prazos",
    "prancheta",
    "linear-gradient(135deg, #a78bfa, #7c3aed)",
  ],
  [
    "Mensagens",
    "Avisos do RH",
    "caixa",
    `linear-gradient(135deg, ${LARANJA}, ${MAGENTA})`,
  ],
];
/** Cartão flutuante da direita: a tela inicial do colaborador no celular. */
export const CartaoColaborador: React.FC = () => (
  <>
    <B x={0} y={0} w={341} h={900} bg="#f8fafc" />
    <B
      x={0}
      y={0}
      w={341}
      h={66}
      bg="#fff"
      estilo={{ borderBottom: "1.5px solid #e6eaf1" }}
    />
    <Ic x={32} y={33} s={23} nome="menu" cor="#475569" />
    <B x={56} y={18} w={30} h={30}>
      <Simbolo />
    </B>
    <div className="abs" style={{ left: 91, top: 23 }}>
      <NomeMarca tamanho={21} />
    </div>
    <T x={24} y={96} t="Boa tarde," s={15} cor={CINZA} />
    <T
      x={24}
      y={124}
      t="Ana!"
      s={28}
      p={800}
      estilo={{ fontFamily: "Poppins" }}
    />
    <T x={24} y={153} t="Operadora · Montagem" s={13.5} cor={CINZA} />
    {ATALHOS.map(([t, s, ic, bg], i) => (
      <B
        key={t}
        x={22 + (i % 2) * 151}
        y={178 + Math.floor(i / 2) * 152}
        w={143}
        h={142}
        r={20}
        bg={bg}
      >
        <B x={14} y={14} w={40} h={40} r={12} bg="rgba(255,255,255,.22)">
          <Ic x={20} y={20} s={23} nome={ic} cor="#fff" />
        </B>
        <T
          x={14}
          y={88}
          t={t}
          s={14}
          p={700}
          cor="#fff"
          max={106}
          estilo={{ fontFamily: "Poppins" }}
        />
        <T x={14} y={113} t={s} s={12} cor="rgba(255,255,255,.88)" max={118} />
      </B>
    ))}
    <div
      className="cartao"
      style={{ left: 22, top: 490, width: 294, height: 300, borderRadius: 18 }}
    >
      <T x={18} y={26} t="Avisos recentes" s={15} p={600} />
      <B x={18} y={54} w={9} h={9} r={5} bg={AGENTE.a1} />
    </div>
  </>
);
