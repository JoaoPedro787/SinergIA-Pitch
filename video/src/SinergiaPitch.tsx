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
        durationInFrames={126}
        frase1="Recebeu meu atestado?"
        frase2="Cadê o atestado do João?"
        frase3="Já abonou?"
        frase4="Posso vender férias?"
        frase5="Ele volta quando?"
        frase6="Não ando bem ultimamente"
      />
      <Pergunta
        name="2 · Pergunta"
        from={117}
        durationInFrames={90}
        texto="Dá conta de tudo?"
      />
      <Bolinha name="Bolinha" from={32} durationInFrames={132} />
      <Revelacao
        name="3 · Revelação"
        from={207}
        durationInFrames={98}
        linha="Conheça seu novo"
        destaque="RH com IA"
      />
      <CenaPasta
        name="4 · Pasta"
        from={270}
        durationInFrames={95}
        titulo="Atestados soltos"
        subtitulo="Pasta"
        papel="Atestado médico"
      />
      <Portal
        name="5 · Portal"
        from={365}
        durationInFrames={38}
        titulo="Atestados soltos"
        subtitulo="Pasta"
        papel="Atestado médico"
        botao="Enviar atestado"
        ou="ou"
        instrucao="Arraste a foto ou o PDF"
      />
      <Cursor name="Cursor" from={272} durationInFrames={128} />
      <Agentes
        name="6 · Agentes"
        from={403}
        durationInFrames={199}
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
        from={602}
        durationInFrames={116}
        palavra="Integrado"
        recurso="Painel do RH"
      />
      <Chat
        name="8 · Chat"
        from={718}
        durationInFrames={120}
        titulo1="Tudo"
        titulo2="pelo"
        titulo3="chat"
        pedido="Segue meu atestado"
        resposta="Li aqui: 2 dias. Confere?"
        confirma="Confirmar"
      />
      <Estrela name="Estrela" from={665} durationInFrames={81} />
      <BemEstar
        name="9 · Bem-estar"
        from={838}
        durationInFrames={198}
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
        from={1036}
        durationInFrames={104}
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
        from={1140}
        durationInFrames={94}
        slogan="A IA cuida da rotina. O RH, das pessoas."
      />
      <Audio name="Trilha e efeitos" src={staticFile("trilha.wav")} />
    </ComFontes>
  </AbsoluteFill>
);
