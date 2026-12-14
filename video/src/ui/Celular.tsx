import React, { useCallback } from "react";
import { clamp, ease, lerp, prog, Pt, quadComFolga } from "../lib/core";
import { PHONE } from "../lib/motion";
import { Tela } from "../telas/Tela";
import { B, T } from "./base";

const CASCAS = 14;
const BARRA = 56.5; // barra de status do aparelho; o resto da tela é o sistema
const ESCALA = 440 / 360; // a tela foi copiada numa janela de 360 px de largura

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

// Quando cada mensagem chega: anexo, dados lidos, confirmação e resposta
const [C0] = PHONE.chat;
const C1 = 558; // mais cedo que na referência, para dar tempo de ler os dados e ver os botões
const CLIQUE = 595;
const C2 = 598;
const C3 = 608;

/** Conversa real, rolando sozinha até a última mensagem, como no sistema. */
const animaConversa = (raiz: ShadowRoot, f: number) => {
  const area = raiz.getElementById("mensagens");
  const el = (id: string) => raiz.getElementById(`msg-${id}`);
  const [anexo, lidos, lidosFim, confirma, fim] = [
    "v1",
    "v2",
    "v2b",
    "v3",
    "v4",
  ].map(el);
  if (!area || !anexo || !lidos || !lidosFim || !confirma || !fim) return;
  area.style.overflow = "hidden";
  const confirmado = f >= CLIQUE + 1;
  lidos.style.display = confirmado ? "none" : "";
  lidosFim.style.display = confirmado ? "" : "none";
  const atual = confirmado ? lidosFim : lidos;

  const chega = (e: HTMLElement, ini: number, lado: string) => {
    e.style.opacity = String(prog(f, ini, ini + 4));
    e.style.transformOrigin = lado;
    e.style.scale = String(lerp(0.6, 1, prog(f, ini, ini + 12, ease.outExpo)));
  };
  chega(anexo, C0, "100% 100%");
  if (!confirmado) chega(lidos, C1, "0 0");
  else lidosFim.style.opacity = "1";
  chega(confirma, C2, "100% 100%");
  chega(fim, C3, "0 0");

  // `offsetTop` ignora transformações, então a medida não depende do 3D nem da própria rolagem
  const ate = (e: HTMLElement) =>
    Math.max(
      0,
      e.offsetTop - area.offsetTop + e.offsetHeight + 12 - area.clientHeight,
    );
  let rola = ate(anexo);
  for (const [e, ini] of [
    [atual, C1],
    [confirma, C2],
    [fim, C3],
  ] as const)
    rola = lerp(
      rola,
      Math.max(rola, ate(e)),
      prog(f, ini - 1, ini + 11, ease.outExpo),
    );
  for (const e of area.children)
    if (e instanceof HTMLElement) e.style.translate = `0 ${-rola}px`;

  const botao = lidos.querySelector<HTMLElement>(".btn-sucesso");
  if (botao) {
    const aperto =
      prog(f, CLIQUE - 4, CLIQUE - 2) * (1 - prog(f, CLIQUE - 1, CLIQUE + 1));
    botao.style.scale = String(1 - 0.07 * aperto);
    botao.style.filter = `brightness(${1 - 0.14 * aperto})`;
  }
};

/** Celular 3D com a página de conversa do próprio sistema. */
export const Celular: React.FC<{ readonly f: number }> = ({ f }) => {
  const q = PHONE.quad(f);
  const Q = [0, 2, 4, 6].map((i) => [q[i], q[i + 1]] as const);
  const [dx, dy] = PHONE.depth(f);
  const anima = useCallback((raiz: ShadowRoot) => animaConversa(raiz, f), [f]);
  return (
    <div className="camada" style={{ opacity: prog(f, 521, 523) }}>
      <Cascas Q={Q} dx={dx} dy={dy} />
      <div className="o folga" style={{ transform: quadComFolga(470, 980, Q) }}>
        <div className="fone">
          <div className="corpo" />
          <div className="tela">
            <B x={0} y={0} w={440} h={BARRA + 1} bg="#fff">
              <T x={70} y={31} t="13:28" s={20} p={600} al="c" />
              <div
                className="abs"
                style={{ left: 338, top: 22, width: 70, height: 18 }}
              >
                <svg viewBox="0 0 70 18" fill="#0f172a">
                  <path d="M0 11h4v6H0zM6 8h4v9H6zM12 4h4v13h-4zM18 0h4v17h-4z" />
                  <rect
                    x="33"
                    y="2.5"
                    width="30"
                    height="14"
                    rx="4.5"
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                  <rect x="36" y="5.5" width="21" height="8" rx="2" />
                  <path d="M65 7c2 .6 2 4.4 0 5z" />
                </svg>
              </div>
            </B>
            <div
              className="abs"
              style={{
                left: 0,
                top: BARRA,
                transform: `scale(${ESCALA})`,
                transformOrigin: "0 0",
              }}
            >
              <Tela nome="chatCelular" anima={anima} />
            </div>
            <B
              x={0}
              y={0}
              w={440}
              h={950}
              bg="#14101a"
              estilo={{ opacity: clamp(PHONE.dim(f)) }}
            />
          </div>
          {/* camada própria com folga em volta: sem ela, a base do recorte sai em degraus */}
          <div className="abs folga" style={{ left: 144, top: -3 }}>
            <div className="entalhe" />
          </div>
        </div>
      </div>
    </div>
  );
};
