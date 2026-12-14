import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { ComFontes } from "./lib/texto";
import { temaCss } from "./lib/theme";
import { Agentes } from "./scenes/Agentes";
import { Alivio } from "./scenes/Alivio";
import { Assinatura } from "./scenes/Assinatura";
import { BemEstar } from "./scenes/BemEstar";
import { Chat } from "./scenes/Chat";
import { CenaPasta, Cursor, Portal } from "./scenes/Entrada";
import { Fundo } from "./scenes/Fundo";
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
        durationInFrames={302}
        frase1="Recebeu meu atestado?"
        frase2="Cadê o atestado do João?"
        frase3="Já abonou?"
        frase4="Posso vender férias?"
        frase5="Ele volta quando?"
        frase6="Não ando bem ultimamente"
      />
      <Pergunta
        name="2 · Pergunta"
        from={284}
        durationInFrames={179}
        texto="Dá conta de tudo?"
      />
      <Bolinha name="Bolinha" from={63} durationInFrames={314} />
      <Revelacao
        name="3 · Revelação"
        from={463}
        durationInFrames={221}
        linha="Conheça seu novo"
        destaque="RH com IA"
      />
      <CenaPasta
        name="4 · Pasta"
        from={613}
        durationInFrames={191}
        titulo="Atestados soltos"
        subtitulo="Pasta"
        papel="Atestado médico"
      />
      <Portal
        name="5 · Portal"
        from={804}
        durationInFrames={151}
        titulo="Atestados soltos"
        subtitulo="Pasta"
        papel="Atestado médico"
      />
      <Cursor name="Cursor" from={617} durationInFrames={332} />
      <Agentes
        name="6 · Agentes"
        from={955}
        durationInFrames={497}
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
        name="7 · Painel do RH"
        from={1452}
        durationInFrames={332}
        palavra="Integrado"
        recurso="Painel do RH"
      />
      <Chat
        name="8 · Chat"
        from={1784}
        durationInFrames={339}
        titulo1="Tudo"
        titulo2="pelo"
        titulo3="chat"
      />
      <Estrela name="Estrela" from={1577} durationInFrames={263} />
      <BemEstar
        name="9 · Bem-estar"
        from={2123}
        durationInFrames={421}
        frase="Não ando bem ultimamente"
        teste="Teste rápido de estresse"
        detalhe="8 perguntas · voluntário"
        conversa="Conversa com psicólogo ocupacional"
        etiqueta="Encaminhado"
        destaque="Cuida de"
        resto="quem trabalha."
      />
      <Alivio
        name="10 · Alívio"
        from={2544}
        durationInFrames={282}
        negacao="Chega de"
        dor="correria."
        rotulo="Novo aviso"
        aviso1="Atestado recebido e validado."
        aviso2="Férias: respondido, com a fonte."
        aviso3="Retorno confirmado: dia 15."
        aviso4="Apoio psicológico encaminhado."
      />
      <Assinatura
        name="11 · Assinatura"
        from={2826}
        durationInFrames={213}
        slogan="A IA cuida da rotina. O RH, das pessoas."
      />
      <Audio name="Trilha e efeitos" src={staticFile("trilha.wav")} />
    </ComFontes>
  </AbsoluteFill>
);
