import { Audio } from "@remotion/media";
import React from "react";
import { Sequence, staticFile, useVideoConfig } from "remotion";
import { FALAS } from "../lib/narracao";

/** A voz do RH. Cada fala é um arquivo que entra no seu ponto; veja scripts/narracao.mjs e NARACAO.md. */
export const Narracao: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {FALAS.map((f) => (
        <Sequence
          key={f.nome}
          name={`Voz ${f.nome}`}
          from={Math.round(f.inicio * fps)}
          durationInFrames={Math.ceil(f.dura * fps) + 1}
          layout="none"
        >
          <Audio src={staticFile(f.arquivo)} />
        </Sequence>
      ))}
    </>
  );
};
