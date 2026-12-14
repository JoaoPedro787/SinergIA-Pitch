import React from "react";
import { Composition, Folder, Sequence, Still } from "remotion";
import { SinergiaPitch } from "./SinergiaPitch";
import { medidas, Tela, TELAS } from "./telas/Tela";
import { ComFontes } from "./lib/texto";
import { FPS, real, TOTAL } from "./lib/tempo";

// Recortes do vídeo completo, para rever ou renderizar uma cena isolada sem duplicar textos (em quadros da coreografia original).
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
    ["2-Pergunta", 117, 206.5],
    ["3-Revelacao", 206.5, 269.5],
    ["4-Pasta", 269.5, 365],
    ["5-Portal", 365, 403],
    ["6-Agentes", 403, 602],
    ["7-Painel", 602, 718],
    ["8-Chat", 718, 838],
    ["9-BemEstar", 838, 1036],
    ["10-Alivio", 1036, 1140],
    ["11-Assinatura", 1140, 1234],
  ] as const
).map(([id, a, z]) => ({
  id,
  duracao: real(z) - real(a),
  componente: recorte(real(a)),
}));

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
