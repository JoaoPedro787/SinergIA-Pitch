import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { volumeTrilha } from "./lib/narracao";
import { ComFontes } from "./lib/texto";
import { FPS } from "./lib/tempo";
import { temaCss } from "./lib/theme";
import { Agentes } from "./scenes/Agentes";
import { Alivio } from "./scenes/Alivio";
import { Assinatura } from "./scenes/Assinatura";
import { Chat } from "./scenes/Chat";
import { Fundo } from "./scenes/Fundo";
import { Narracao } from "./scenes/Narracao";
import { Estrela, Painel } from "./scenes/Painel";
import { Bolinha, Pergunta } from "./scenes/Pergunta";
import { Pilulas } from "./scenes/Pilulas";
import { Revelacao } from "./scenes/Revelacao";
import "./style.css";

// Todos os textos do vídeo estão aqui e podem ser editados no Remotion Studio.
// Os tempos estão presos à trilha (145 BPM): mudar um `from` desencaixa a cena da batida.
export const SinergiaPitch: React.FC = () => (
  <AbsoluteFill className="palco" style={temaCss}>
    <ComFontes>
      <Fundo />
      <Pilulas
        name="1 · Mensagens"
        durationInFrames={326}
        frase1="Recebeu meu atestado?"
        frase2="Cadê o atestado do João?"
        frase3="Já abonou?"
        frase4="Posso vender férias?"
        frase5="Ele volta quando?"
        frase6="Não ando bem ultimamente"
      />
      <Pergunta
        name="2 · Pergunta"
        from={308}
        durationInFrames={179}
        texto="Dá conta de tudo?"
      />
      <Bolinha name="Bolinha" from={63} durationInFrames={338} />
      <Revelacao
        name="3 · Revelação"
        from={487}
        durationInFrames={120}
        linha="Conheça seu novo"
        destaque="RH com IA"
      />
      <Agentes
        name="4 · Agentes"
        from={607}
        durationInFrames={522}
        titulo="Uma equipe de agentes"
        agente1="Atestados"
        funcao1="Lê e confere"
        agente2="Orientação"
        funcao2="Responde com fonte"
        agente3="Acompanhamento"
        funcao3="Cuida do retorno"
        mensagem="Segue meu atestado. E minhas férias?"
        desfecho="Uma resposta só."
        resposta1="Li aqui: 2 dias. Confere?"
        resposta2="Dá para vender até 10 dias."
      />
      <Painel
        name="5 · Painel do RH"
        from={1129}
        durationInFrames={307}
        palavra="Integrado"
        recurso="Painel do RH"
      />
      <Chat
        name="6 · Chat"
        from={1436}
        durationInFrames={265}
        titulo1="Tudo"
        titulo2="pelo"
        titulo3="chat"
      />
      <Estrela name="Estrela" from={1254} durationInFrames={238} />
      <Alivio
        name="7 · Alívio"
        from={1701}
        durationInFrames={208}
        negacao="Chega de"
        dor="correria."
        rotulo="Novo aviso"
        aviso1="Atestado recebido e validado."
        aviso2="Férias: respondido, com a fonte."
        aviso3="Retorno confirmado: dia 15."
        aviso4="Apoio psicológico encaminhado."
      />
      <Assinatura
        name="8 · Assinatura"
        from={1909}
        durationInFrames={188}
        slogan="A IA cuida da rotina. O RH, das pessoas."
      />
      <Audio
        name="Trilha e efeitos"
        src={staticFile("trilha.wav")}
        volume={(f) => volumeTrilha(f / FPS)}
      />
      <Narracao />
    </ComFontes>
  </AbsoluteFill>
);
