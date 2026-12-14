import { loadFont } from "@remotion/fonts";
import { measureText } from "@remotion/layout-utils";
import React, { useEffect, useState } from "react";
import {
  cancelRender,
  continueRender,
  delayRender,
  staticFile,
} from "remotion";

/** Arquivos de fonte do próprio sistema, com nomes à parte para não se misturar com as do vídeo. */
export const FONTES_SITE = {
  inter: "Inter Sistema",
  poppins: "Poppins Sistema",
};

const carregar = Promise.all([
  ...["400", "500", "600", "700"].map((weight) =>
    loadFont({
      family: FONTES_SITE.inter,
      url: staticFile(`fontes/site/inter-${weight}.woff2`),
      weight,
    }),
  ),
  ...["500", "600", "700", "800"].map((weight) =>
    loadFont({
      family: FONTES_SITE.poppins,
      url: staticFile(`fontes/site/poppins-${weight}.woff2`),
      weight,
    }),
  ),
  loadFont({
    family: "Inter",
    url: staticFile("fontes/InterVariable.woff2"),
    weight: "100 900",
  }),
  ...["600", "700", "800"].map((weight) =>
    loadFont({
      family: "Poppins",
      url: staticFile(`fontes/poppins-${weight}.woff2`),
      weight,
    }),
  ),
]);

/** Só mostra o conteúdo depois das fontes, porque os textos são medidos para caber. */
export const ComFontes: React.FC<{ readonly children: React.ReactNode }> = ({
  children,
}) => {
  const [pronto, setPronto] = useState(false);
  const [handle] = useState(() => delayRender("Carregando fontes"));
  useEffect(() => {
    carregar
      .then(() => {
        setPronto(true);
        continueRender(handle);
      })
      .catch(cancelRender);
  }, [handle]);
  return pronto ? children : null;
};

type Opc = {
  readonly peso?: number;
  readonly entreletra?: string;
  readonly fonte?: string;
};

export const largura = (
  texto: string,
  tamanho: number,
  { peso = 500, entreletra = "-0.02em", fonte = "Inter" }: Opc = {},
) =>
  measureText({
    text: texto,
    fontFamily: fonte,
    fontSize: tamanho,
    fontWeight: peso,
    letterSpacing: entreletra,
    additionalStyles: { whiteSpace: "pre" },
  }).width;

/** Diminui a fonte (nunca aumenta) até o texto caber em maxW. */
export const caber = (
  texto: string,
  maxW: number,
  tamanho: number,
  opc?: Opc,
) => {
  const w = largura(texto, tamanho, opc);
  return w > maxW ? (tamanho * maxW) / w : tamanho;
};

type LetrasProps = {
  readonly texto: string;
  readonly opacidade: (i: number, n: number) => number;
  readonly estilo?: React.CSSProperties;
};
/** Texto em letras separadas, para o efeito de digitação. O índice conta os espaços. */
export const Letras: React.FC<LetrasProps> = ({ texto, opacidade, estilo }) => {
  const n = Math.max(2, texto.length);
  return (
    <>
      {[...texto].map((c, i) => (
        <span
          key={i}
          className="letra"
          style={{ ...estilo, opacity: opacidade(i, n) }}
        >
          {c}
        </span>
      ))}
    </>
  );
};
