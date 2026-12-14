# Roteiro: como o vídeo apresenta um produto

## A fórmula
O vídeo é uma história de **sobrecarga → alívio**. Nos primeiros 7 s o produto não aparece: só a dor. Quando ele entra, entra junto com a batida da música.

| # | Tempo | Cena | Função | O espectador pensa |
|---|---|---|---|---|
| 1 | 0,0-4,0 s | Seis pílulas de mensagem caem e se empilham; uma bolinha quica sobre elas | **Dor**, em frases reais | "Essa é a minha vida" |
| 2 | 4,0-6,9 s | Uma pergunta sozinha na tela; flash na cor da marca | **Ferida** | "É, não dou conta" |
| 3 | 6,9-9,0 s | "Conheça seu novo **X**", digitado na batida | **Virada**: categoria do produto | "Ah, existe isso" |
| 4 | 9,0-12,1 s | Uma pasta de vidro abre onde estava a palavra | **Matéria-prima**: o caos do cliente em um objeto | "Isso eu tenho" |
| 5 | 12,1-13,4 s | A pasta é solta no app, em perspectiva; onda de cor confirma | **Esforço mínimo**: um gesto | "É só isso?" |
| 6 | 13,4-17,2 s | "Integrado" → "Recurso" → dashboard sobe | **Prova**: o resultado pronto | "Parece completo" |
| 7 | 17,2-21,3 s | Estrela limpa a tela; celular com chat e título em degraus | **Segundo benefício**, humano e móvel | "Converso com ele" |
| 8 | 21,3-24,7 s | "Chega de **caos**." e notificações boas flutuando | **Depois**: espelho da cena 1 | "Quero essa vida" |
| 9 | 24,7-27,9 s | Logo e slogan | **Assinatura** | lembra o nome |

A cena 8 responde à cena 1: lá as mensagens cobram, aqui elas celebram. Escreva as duas juntas.

## Como escrever cada texto

**`hook.messages` (6 frases, até 30 caracteres).** Frases que o público-alvo *recebe* no WhatsApp, no Slack ou no balcão. Faladas, incompletas, com um pouco de ansiedade. Nunca descreva o problema ("Falta de organização"); cite-o ("Cadê o arquivo?").
Na tela: 1ª enorme e cortada à esquerda; 3ª é a menor pílula, use a mais curta; 6ª é gigante e sai pela direita, só o começo é lido, então ponha o essencial nas três primeiras palavras.

**`hook.question` (até 22).** Uma pergunta de 2 a 4 palavras que resume a pilha. "Não dá conta?", "Perdeu o controle?", "De novo?".

**`reveal.line` + `reveal.accent`.** "Conheça seu novo" + a **categoria** do produto, não o nome. O nome só aparece no fim. "espaço com IA", "financeiro", "time de vendas".

**`object` (a pasta).** O que o cliente já tem hoje e vai jogar no produto: "Dados brutos", "Notas fiscais", "Conversas do WhatsApp". `card` é o que aparece no papel da frente.

**`app` (tela do upload).** Menu real do produto. O botão e a instrução descrevem o gesto de entrada: "Escolher arquivo", "Conectar WhatsApp", "Importar planilha".

**`feature.kicker` + `feature.title`.** Dois tempos: uma palavra curta ("Integrado", "Nativo", "Incluso") e o recurso que mais vende ("Análise financeira").

**`chat`.** Título em três linhas em degrau, curtas ("Fale / com nossa / IA"). A conversa tem três falas: pedido → "Feito. Quer que…?" → "Sim, envia". Ela mostra o produto antecipando o próximo passo. Se o produto não tem chat, use `chat.image` com uma tela do app móvel e troque o título pelo benefício ("No seu / bolso / sempre").

**`payoff`.** `accent` é a negação ("Chega de"), `rest` é a palavra da dor com ponto final ("caos."). As 4 notificações são vitórias concretas, cada uma resolvendo uma das mensagens da cena 1.

**`brand.tagline` (até 42).** Transformação em uma linha: "Transforme mensagens em ação."

## Adaptação por tipo de produto
| Produto | Pasta | Recurso | Segundo benefício |
|---|---|---|---|
| CRM / vendas | Leads soltos | Funil de vendas | Assistente que redige follow-up |
| Financeiro | Notas e extratos | Fluxo de caixa | Pergunte ao seu caixa |
| Saúde | Prontuários antigos | Agenda inteligente | Confirmação por WhatsApp |
| Jurídico | Processos | Prazos automáticos | Resumo de petições |
| Educação | Provas e notas | Painel da turma | Tutor com IA |
| Dev tools | Logs brutos | Monitoramento | Pergunte ao seu sistema |
| E-commerce | Pedidos | Vendas em tempo real | Atendimento automático |

## Exemplo de espelhamento (clínica)
- Cena 1: "Cadê o prontuário?" · "A guia foi autorizada?" · "Alguém confirmou o paciente?"
- Cena 8: "Prontuário assinado." · "Guia autorizada em 2 minutos!" · "Paciente confirmou a consulta."
