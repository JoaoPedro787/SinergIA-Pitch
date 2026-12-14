# Roteiro: pitch do SinergIA

Vídeo de 50,6 s para RH de empresas. 1920×1080, 60 fps, sem narração, com trilha e efeitos.
Arquivo: [output/sinergia-pitch.mp4](output/sinergia-pitch.mp4). Projeto: [video/](video/).

**Ideia central:** o RH vive cobrado por mensagens soltas. O SinergIA resolve a rotina e devolve tempo para cuidar das pessoas.

## Cenas

| # | Tempo | O que se vê | Texto na tela | Função |
|---|---|---|---|---|
| 1 | 0,0–4,9 s | Seis mensagens caem e se empilham | "Recebeu meu atestado?" · "Cadê o atestado do João?" · "Já abonou?" · "Posso vender férias?" · "Ele volta quando?" · "Não ando bem ultimamente" | Dor |
| 2 | 4,9–7,7 s | Pergunta sozinha, flash violeta | "Dá conta de tudo?" | Ferida |
| 3 | 7,7–10,2 s | Frase digitada na 1ª virada da música | "Conheça seu novo RH com IA" | Virada |
| 4 | 10,2–13,4 s | Pasta de vidro abre no lugar da palavra | "Atestados soltos", "Atestado médico" | O caos em um objeto |
| 5 | 13,4–15,9 s | A pasta cai na página de conversa do colaborador e vira o anexo | Tela real: "Conversar com o SinergIA", "atestado.pdf" | Um gesto só |
| 6 | 15,9–24,2 s | Três agentes recebem uma mensagem com dois pedidos | "Uma equipe de agentes": Atestados (lê e confere), Orientação (responde com fonte), Acompanhamento (cuida do retorno). Entra a pergunta "Segue meu atestado. E minhas férias?", que reaparece junto das respostas em "Uma resposta só." | Diferencial |
| 7 | 24,2–29,7 s | O início do RH sobe com três telas: fila de validação, absenteísmo por mês e início do colaborador | "Integrado", "Painel do RH" | Prova |
| 8 | 29,7–35,4 s | Celular 3D com fitas no gradiente da marca | "Tudo pelo chat". Conversa real: "atestado.pdf" · "Confira os dados lidos do documento:" · Confirmar · "Confirmo os dados" · "Atestado registrado." | Simplicidade |
| 9 | 35,4–42,4 s | A mensagem sem resposta da cena 1 volta e é acolhida; a música recua | "Não ando bem ultimamente" · "Teste rápido de estresse" · "Conversa com psicólogo ocupacional: encaminhado" · "Cuida de quem trabalha." | Emoção |
| 10 | 42,4–47,1 s | Avisos bons chegam da câmera | "Chega de correria." · "Atestado recebido e validado." · "Férias: respondido, com a fonte." · "Retorno confirmado: dia 15." · "Apoio psicológico encaminhado." | Depois |
| 11 | 47,1–50,6 s | Os dois círculos se cruzam e formam o símbolo | "SinergIA" · "A IA cuida da rotina. O RH, das pessoas." | Assinatura |

As cenas com mais texto param por até 1,7 s no ponto em que ele já está assentado, sempre em batidas inteiras da música.

As cenas 1 e 10 são espelho: cada aviso do fim responde a uma mensagem do começo.

## As telas são as do sistema
As cenas 5, 7, 8 e 10 usam o HTML, o CSS, as fontes e os gráficos copiados do SinergIA em execução (perfis RH e colaborador 10040). Não são redesenhos.

Duas adaptações:
- **Mensagens do fluxo de atestado.** Foram montadas com os templates e os textos do sistema, sem enviar nada a ele. A conversa rola sozinha, como no original.
- **Barra de status do celular** (hora, sinal, bateria). Faz parte do aparelho, não do sistema.

Os textos das cenas 1 a 4, 6, 9 e 11 e os avisos da cena 10 são letreiros do vídeo, não telas.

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
| Teste de estresse e encaminhamento | Agente A3: 8 perguntas, voluntário, psicólogo ocupacional |

## Cuidados antes de publicar
- O teste aparece só como rápido e voluntário, porque a documentação do A3 registra que o modelo tende a responder "associado" e pede revisão.
- O vídeo não afirma conformidade com a LGPD: a proteção de dados está na fase 1, que só observa.
- As telas mostram nomes de colaboradores. São fictícios, mas confira se a base usada na captura continua sendo a de demonstração.
