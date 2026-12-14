import React from "react";
import { Composition, Folder, Sequence } from "remotion";
import { SinergiaPitch } from "./SinergiaPitch";
import { TOTAL } from "./lib/tempo";

// Recortes do vídeo completo, para rever ou renderizar uma cena isolada sem duplicar textos.
const recorte = (inicio: number): React.FC => {
  const Recorte: React.FC = () => (
    <Sequence from={-inicio} name="Vídeo completo">
      <SinergiaPitch />
    </Sequence>
  );
  return Recorte;
};
const CENAS = (
  [
    ["1-Mensagens", 0, 126],
    ["2-Pergunta", 117, 207],
    ["3-Revelacao", 207, 270],
    ["4-Pasta", 270, 365],
    ["5-Portal", 365, 403],
    ["6-Agentes", 403, 602],
    ["7-Painel", 602, 718],
    ["8-Chat", 718, 838],
    ["9-BemEstar", 838, 1036],
    ["10-Alivio", 1036, 1140],
    ["11-Assinatura", 1140, TOTAL],
  ] as const
).map(([id, a, z]) => ({ id, duracao: z - a, componente: recorte(a) }));

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="SinergiaPitch"
      component={SinergiaPitch}
      durationInFrames={TOTAL}
      fps={30}
      width={1920}
      height={1080}
    />
    <Folder name="Cenas">
      {CENAS.map((c) => (
        <Composition
          key={c.id}
          id={c.id}
          component={c.componente}
          durationInFrames={c.duracao}
          fps={30}
          width={1920}
          height={1080}
        />
      ))}
    </Folder>
  </>
);
