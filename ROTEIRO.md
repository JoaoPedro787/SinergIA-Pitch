# Roteiro: pitch do SinergIA

Pitch de 35 s para RH de empresas. 1920×1080, 60 fps, com trilha, efeitos e narração do RH (texto em [NARACAO.md](NARACAO.md)).
Arquivo: [output/sinergia-pitch.mp4](output/sinergia-pitch.mp4). Projeto: [video/](video/).

**Ideia central:** o RH vive cobrado por mensagens soltas. O SinergIA resolve a rotina e devolve tempo para cuidar das pessoas.

## Cenas

| # | Tempo | O que se vê | Texto na tela | Função |
|---|---|---|---|---|
| 1 | 0,0–5,4 s | Seis mensagens caem e se empilham | "Recebeu meu atestado?" · "Cadê o atestado do João?" · "Já abonou?" · "Posso vender férias?" · "Ele volta quando?" · "Não ando bem ultimamente" | Dor |
| 2 | 5,1–8,1 s | Pergunta sozinha, flash violeta | "Dá conta de tudo?" | Ferida |
| 3 | 8,1–10,1 s | Frase digitada na 1ª virada da música; sai encolhendo enquanto o fundo fica cinza | "Conheça seu novo RH com IA" | Virada |
| 4 | 10,1–18,8 s | Três agentes recebem uma mensagem com dois pedidos | "Uma equipe de agentes": Atestados (lê e confere), Orientação (responde com fonte), Acompanhamento (cuida do retorno). Entra a pergunta "Segue meu atestado. E minhas férias?", que reaparece junto das respostas em "Uma resposta só." | Diferencial |
| 5 | 18,8–23,9 s | O início do RH sobe com três telas: fila de validação, absenteísmo por mês e início do colaborador | "Integrado", "Painel do RH" | Prova |
| 6 | 23,9–28,4 s | Celular 3D com fitas no gradiente da marca | "Tudo pelo chat". Conversa real: "atestado.pdf" · "Confira os dados lidos do documento:" · Confirmar · "Confirmo os dados" · "Atestado registrado." | Simplicidade |
| 7 | 28,4–31,8 s | Avisos bons chegam da câmera | "Chega de correria." · "Atestado recebido e validado." · "Férias: respondido, com a fonte." · "Retorno confirmado: dia 15." · "Apoio psicológico encaminhado." | Depois |
| 8 | 31,8–35,0 s | Os dois círculos se cruzam e formam o símbolo | "SinergIA" · "A IA cuida da rotina. O RH, das pessoas." | Assinatura |

Seis pontos param para leitura, somando 13 batidas (5,4 s), sempre em batidas inteiras da música: a pilha de mensagens (3, com a bolinha quicando), a revelação (1), a chegada dos agentes (1), a resposta dos agentes (4), o painel (3) e a conferência no chat (1). As pausas dos agentes e do painel dão tempo para a voz falar em ritmo natural.

As cenas 1 e 7 são espelho: cada aviso do fim responde a uma mensagem do começo. "Não ando bem ultimamente" é respondida por "Apoio psicológico encaminhado".

**Fora do pitch de 30 s:** a pasta e o portal (o atestado arrastado para a conversa) e a cena do bem-estar (teste de estresse e encaminhamento). Continuam no código e voltam tirando os trechos de `CORTES` em `video/src/lib/pausas.ts`. A versão de 50,6 s está no histórico do git.

## As telas são as do sistema
As cenas 5, 6 e 7 usam o HTML, o CSS, as fontes e os gráficos copiados do SinergIA em execução (perfis RH e colaborador 10040). Não são redesenhos.

Duas adaptações:
- **Mensagens do fluxo de atestado.** Foram montadas com os templates e os textos do sistema, sem enviar nada a ele. A conversa rola sozinha, como no original.
- **Barra de status do celular** (hora, sinal, bateria). Faz parte do aparelho, não do sistema.

Os textos das cenas 1 a 4 e 8 e os avisos da cena 7 são letreiros do vídeo, não telas.

## O que é fictício
- Os números e nomes nas telas vêm da base de demonstração (Metalúrgica Horizonte), como estava em 14/12/2026.
- Os dados do atestado na conversa: Dra. Helena Prado, CRM-SP 104233, 2 dias.
- O nome João e a data de retorno nos letreiros.

## De onde vem cada afirmação
| No vídeo | No produto |
|---|---|
| Lê o atestado e pede confirmação | Agente A1: leitura de imagem ou PDF, com Confirmar e Corrigir |
| Responde com fonte | Agente A2: respostas com a base documental citada |
| Vender até 10 dias de férias | Base "Benefícios e Direitos Trabalhistas" do A2 |
| Dois pedidos, uma resposta | Várias intenções na mesma mensagem do chat |
| Apoio psicológico encaminhado | Agente A3: teste voluntário de 8 perguntas e encaminhamento ao psicólogo ocupacional |

## Cuidados antes de publicar
- O pitch não mostra o teste de estresse, só o encaminhamento. Se a cena do bem-estar voltar, o teste deve aparecer só como rápido e voluntário: a documentação do A3 registra que o modelo tende a responder "associado" e pede revisão.
- O vídeo não afirma conformidade com a LGPD: a proteção de dados está na fase 1, que só observa.
- As telas mostram nomes de colaboradores. São fictícios, mas confira se a base usada na captura continua sendo a de demonstração.
