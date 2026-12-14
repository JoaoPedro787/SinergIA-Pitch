import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import { cancelRender, continueRender, delayRender } from "remotion";
import { FONTES_SITE } from "../lib/texto";
import dados from "./telas.json";

// As telas reais do SinergIA: HTML, CSS e gráficos copiados do sistema em execução por scripts/telas.mjs.
// Cada tela vive num Shadow DOM, então o CSS do sistema não encosta no CSS do vídeo.
export type NomeTela = keyof typeof dados.telas;

/** Devolve o miolo e a posição final do bloco { ... } que começa em i. */
const bloco = (css: string, i: number) => {
  let n = 0;
  let j = i;
  for (; j < css.length; j++) {
    if (css[j] === "{") n++;
    else if (css[j] === "}" && --n === 0) break;
  }
  return { miolo: css.slice(i + 1, j), fim: j + 1 };
};

const PROPRIEDADES = (dados.css.match(/@property[^{]*\{[^}]*\}/g) ?? []).join(
  "",
);
const BASE = dados.css
  .replace(/@property[^{]*\{[^}]*\}/g, "")
  .replace(/@font-face\{[^}]*\}/g, "")
  .replace(/"Inter"/g, `"${FONTES_SITE.inter}"`)
  .replace(/"Poppins"/g, `"${FONTES_SITE.poppins}"`);

/** CSS do sistema como o navegador aplicaria numa janela de w × h: resolve as larguras responsivas e a unidade vh. */
const cssPara = (w: number, h: number) => {
  let saida = "";
  let resto = BASE;
  for (;;) {
    const m = resto.match(/@media \(min-width:([\d.]+)rem\)/);
    if (!m || m.index === undefined) break;
    const { miolo, fim } = bloco(resto, m.index + m[0].length);
    saida += resto.slice(0, m.index) + (w >= Number(m[1]) * 16 ? miolo : "");
    resto = resto.slice(fim);
  }
  return (saida + resto).replace(
    /(?<!\\\()\b(\d+)vh\b/g,
    (_, v) => `${(Number(v) * h) / 100}px`,
  );
};

// @property só vale no documento, não dentro do Shadow DOM
const registrar = () => {
  if (document.getElementById("site-propriedades")) return;
  const s = document.createElement("style");
  s.id = "site-propriedades";
  s.textContent = PROPRIEDADES;
  document.head.appendChild(s);
};

type Props = {
  readonly nome: NomeTela;
  readonly style?: React.CSSProperties;
  /** Ajusta elementos da tela neste quadro. Deve ser função pura do quadro. */
  readonly anima?: (raiz: ShadowRoot) => void;
};

/** Tela do sistema no tamanho natural dela. Para ampliar, use `scale` em quem a contém. */
export const Tela: React.FC<Props> = ({ nome, style, anima }) => {
  const t = dados.telas[nome];
  const ref = useRef<HTMLDivElement>(null);
  const [handle] = useState(() => delayRender(`Tela ${nome}`));
  const css = useMemo(() => cssPara(t.w, t.h), [t.w, t.h]);

  useLayoutEffect(() => {
    const host = ref.current;
    if (!host) return;
    registrar();
    const raiz = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    raiz.innerHTML = `<style>${css}</style><div class="${t.classe}" style="min-height:0;background:transparent">${t.html}</div>`;
    Promise.all([...raiz.querySelectorAll("img")].map((i) => i.decode()))
      .then(() => continueRender(handle))
      .catch(cancelRender);
  }, [css, handle, t]);

  useLayoutEffect(() => {
    const raiz = ref.current?.shadowRoot;
    if (raiz && anima) anima(raiz);
  });

  return (
    <div
      ref={ref}
      className="tela-site"
      style={{ width: t.largura, height: t.altura, ...style }}
    />
  );
};

export const medidas = (nome: NomeTela) => ({
  w: dados.telas[nome].largura,
  h: dados.telas[nome].altura,
});
export const TELAS = Object.keys(dados.telas) as NomeTela[];
