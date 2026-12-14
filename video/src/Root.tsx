import React from "react";
import { Composition, Folder, Sequence, Still } from "remotion";
import { SinergiaPitch } from "./SinergiaPitch";
import { medidas, Tela, TELAS } from "./telas/Tela";
import { ComFontes } from "./lib/texto";
import { FPS, TOTAL } from "./lib/tempo";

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
    ["1-Mensagens", 0, 252],
    ["2-Pergunta", 234, 414],
    ["3-Revelacao", 414, 540],
    ["4-Pasta", 540, 730],
    ["5-Portal", 730, 806],
    ["6-Agentes", 806, 1204],
    ["7-Painel", 1204, 1436],
    ["8-Chat", 1436, 1676],
    ["9-BemEstar", 1676, 2072],
    ["10-Alivio", 2072, 2280],
    ["11-Assinatura", 2280, TOTAL],
  ] as const
).map(([id, a, z]) => ({ id, duracao: z - a, componente: recorte(a) }));

const VerTela: React.FC<{ readonly nome: (typeof TELAS)[number] }> = ({
  nome,
}) => (
  <ComFontes>
    <Tela nome={nome} />
  </ComFontes>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="SinergiaPitch"
      component={SinergiaPitch}
      durationInFrames={TOTAL}
      fps={FPS}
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
          fps={FPS}
          width={1920}
          height={1080}
        />
      ))}
    </Folder>
    <Folder name="Telas-do-sistema">
      {TELAS.map((nome) => (
        <Still
          key={nome}
          id={`Tela-${nome}`}
          component={VerTela}
          defaultProps={{ nome }}
          width={medidas(nome).w}
          height={medidas(nome).h}
        />
      ))}
    </Folder>
  </>
);
