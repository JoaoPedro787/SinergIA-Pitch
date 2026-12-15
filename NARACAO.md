# Narração: pitch do SinergIA

Roteiro de locução para o vídeo de 35 s descrito em [ROTEIRO.md](ROTEIRO.md). Não altera o vídeo: serve de texto para gravar ou gerar a voz em outra plataforma.

## Conceito

**Quem fala:** o próprio RH, em primeira pessoa. É a pessoa que abriu a caixa de entrada às 8h e agora apresenta o reforço que contratou. A voz vive a dor das cenas 1 e 2 e o alívio das cenas 7 e 8.

**Tom:** leve, de quem conta a história depois de sobreviver a ela. O humor vem da ironia seca e de exageros pequenos ("Tá tudo sob controle"), nunca de piada pronta. Sem tom de comercial.

**Regra principal: a voz não lê a tela.** O vídeo já mostra as mensagens, a pergunta, o título, os nomes dos agentes, o painel, o chat, os avisos e o slogan. A narração entra por cima com o que a imagem não diz: o que o RH sente, a piada, o comentário. Nenhuma frase da tela é repetida.

| Na tela | Na voz |
|---|---|
| Seis mensagens caindo | O RH se apresentando e a piada do expediente |
| "Dá conta de tudo?" | A resposta ironizada, sem repetir a pergunta |
| "Conheça seu novo RH com IA" | "Chamei reforço" |
| Os três agentes e o nome de cada um | "Três colegas novos" e a inveja de quem trabalha sozinho |
| "Integrado" e "Painel do RH" | A piada da planilha de quarenta abas |
| "Tudo pelo chat" | O colaborador só conversa, até no ônibus |
| Os avisos "Atestado recebido e validado" etc. | A volta à manhã da cena 1: agora só chega notícia boa |
| "A IA cuida da rotina. O RH, das pessoas." | Nada: o final fica em silêncio, para o símbolo e o slogan serem lidos |

## Texto para gravar

Os tempos são do vídeo final (35 s) e valem como alvo, com folga de cerca de 0,3 s. A coluna "Quadro" é o `from` sugerido no Remotion (60 fps) para o áudio de cada bloco.

| # | Cena (tempo) | Fala | Palavras | Entra em | Quadro |
|---|---|---|---|---|---|
| 1 | Mensagens (0,0–5,4 s) | **"Oi, eu sou o RH. Meu expediente começou... antes de mim."** | 11 | 0,3 s | 18 |
| 2 | Pergunta (5,1–8,1 s) | **"Claro. Tá tudo sob controle."** | 5 | 5,5 s | 330 |
| 3 | Revelação (8,1–10,1 s) | **"Então eu chamei reforço."** | 4 | 8,4 s | 504 |
| 4a | Agentes (10,1–18,8 s) | **"Chegaram três colegas novos. Não pedem aumento, não somem na sexta."** | 10 | 10,4 s | 624 |
| 4b | | **"Duas dúvidas numa mensagem só? Eles dão conta. Que inveja."** | 10 | 14,85 s | 891 |
| 5 | Painel do RH (18,8–23,9 s) | **"Eu enxergo tudo num lugar só. Adeus, planilha de quarenta abas."** | 11 | 19,1 s | 1146 |
| 6 | Chat (23,9–28,4 s) | **"Pro colaborador é só conversar. Dá pra fazer até no ônibus."** | 11 | 24,1 s | 1446 |
| 7 | Alívio (28,4–31,8 s) | **"E aquela minha manhã? Agora só chega notícia boa."** | 9 | 28,5 s | 1710 |
| 8 | Assinatura (31,8–35,0 s) | *Sem fala (removida): o símbolo e o slogan ficam em silêncio.* | 0 | n/a | n/a |

Total: cerca de 71 palavras em 35 s de vídeo, com os últimos 3 s sem voz. É pouco de propósito, para o vídeo respirar e a música aparecer.

## Pronto para o ElevenLabs

Cole **um bloco por geração**, sem o título. As tags entre colchetes dirigem a voz e **não são faladas**. As pausas usam `[pause]`, reticências e quebras de linha: os modelos v3 e v4 **não aceitam** `<break time="..."/>`.

**Configuração sugerida**
- **Modelo:** Eleven v3 (ou v4, se estiver disponível na sua conta), que são os que entendem audio tags.
- **Voz:** escolha uma voz brasileira com boa variação de emoção. Voz plana ignora as tags. Teste a mesma frase do bloco 2 em 2 ou 3 vozes antes de gravar tudo.
- **Estabilidade:** mais baixa (perfil "Creative" ou "Natural") deixa a voz mais reativa às tags. Mais alta deixa tudo mais uniforme. Comece pelo meio e ajuste de ouvido.
- **Mesma voz e mesmos ajustes nos 8 blocos**, para a voz não mudar de uma cena para outra.

**Blocos (copiar e colar)**

`n1`
```
[tired] Oi, eu sou o RH. Meu expediente começou... [sighs] antes de mim.
```

`n2`
```
[sarcastically] Claro. [pause] Tá tudo sob controle.
```

`n3`
```
[relieved] Então eu chamei reforço.
```

`n4a`
```
[upbeat] Chegaram três colegas novos. Não pedem aumento, [mischievously] não somem na sexta.
```

`n4b`
```
[curious] Duas dúvidas numa mensagem só? [pause] Eles dão conta. [grumbling] Que inveja.
```

`n5`
```
[calm] Eu enxergo tudo num lugar só. [exhales] Adeus, planilha de quarenta abas.
```

`n6`
```
[casual] Pro colaborador é só conversar. [laughs softly] Dá pra fazer até no ônibus.
```

`n7`
```
[content] E aquela minha manhã? [pause] Agora só chega notícia boa.
```

**Sobre as tags**
- **Documentadas pelo ElevenLabs:** `[sighs]`, `[laughs]`, `[whispers]`, `[curious]`, `[mischievously]` e `[pause]`.
- **Descritivas e livres:** `[tired]`, `[sarcastically]`, `[relieved]`, `[upbeat]`, `[grumbling]`, `[calm]`, `[casual]`, `[content]`, `[softly]`, `[exhales]` e `[laughs softly]` são instruções de estilo. O modelo costuma interpretá-las, mas sem garantia: a documentação diz que as tags não são infalíveis. Se uma não surtir efeito, troque por outra parecida (por exemplo, `[sarcastic]` no lugar de `[sarcastically]`) ou apague.
- **Tag lida em voz alta:** se a voz falar a tag em vez de interpretá-la, a voz não combina com aquela emoção. Troque a voz ou tire a tag.
- **Sem tag, o texto da tabela acima vale.** A versão com tags é só para a geração.

**Ajustes só para o TTS**
- Se a voz ler "RH" errado, escreva **"érre agá"** só na geração.
- Se "Pro" ou "pra" saírem duros, use "Para o" e "Para".

## Direção de voz, cena a cena

1. **Mensagens.** Simpático e cansado, como quem acabou de sentar. A pausa depois de "começou" faz a piada. Depois de "mim" a voz para: de 4,3 s até 5,1 s ficam só as mensagens e a bolinha quicando, que é o tempo de ler a pilha.
2. **Pergunta.** O flash violeta cai no meio da frase. A fala é irônica, com um sorriso forçado, e "controle" sai mais baixo que o resto. Uma batida de silêncio antes de "Claro" ajuda.
3. **Revelação.** Alívio. Mais leve e um pouco mais rápida, sem anunciar nada. A fala acontece enquanto a frase é digitada e não repete o que está escrito nela.
4. **Agentes.** O ritmo sobe um grau.
   - **4a:** tom de quem apresenta os colegas novos, com um sorriso em "não somem na sexta".
   - **4b:** a mensagem do colaborador parte do núcleo perto dos 14 s, e a fala começa junto. "Eles dão conta" devolve a cena 2, e "Que inveja" sai meio resmungado. A pausa de 2 batidas de "Uma resposta só." fica **sem voz**.
5. **Painel.** Calma. O gráfico se acomoda no ritmo da pausa de 2 batidas, e a voz acompanha a cena e termina junto com ela, perto de 24 s.
6. **Chat.** Conversa de corredor, mais próxima do microfone. A pausa de 1 batida na conferência dos dados fica sem voz.
7. **Alívio.** Satisfação. A fala volta à primeira cena de propósito, e a pausa depois de "manhã" deixa o espectador fazer a comparação sozinho. Cada aviso chega sozinho na tela, sem narração por cima.
8. **Assinatura.** Sem voz. O símbolo se forma e o slogan aparece sozinhos, só com a música.

## Pronúncia
- **RH:** "érre agá" em todas as falas.
- **"Pro" e "pra":** o texto usa a forma falada, de propósito. Se a plataforma de voz ler com rigidez, troque por "para o" e "para" nos blocos 6 e 8.

## Variantes de piada (trocar uma por uma, se alguma não soar bem)

| Cena | Principal | Alternativa |
|---|---|---|
| 1 | "Meu expediente começou... antes de mim." | "Ainda nem tomei café e já tenho reunião com meu celular." |
| 2 | "Claro. Tá tudo sob controle." | "Dou, sim. Só não olhem pro meu café." |
| 3 | "Então eu chamei reforço." | "Aí eu pedi socorro." |
| 4a | "Não pedem aumento, não somem na sexta." | "Não pedem aumento, nem atestado." |
| 4b | "Eles dão conta. Que inveja." | "Eu levaria uma tarde e dois cafés." |
| 5 | "Adeus, planilha de quarenta abas." | "Nunca mais perco o arquivo 'final_v7'." |
| 6 | "Dá pra fazer até no ônibus." | "Até quem odeia sistema se vira." |
| 7 | "Agora só chega notícia boa." | "Hoje a caixa de entrada me dá bom dia." |

## O que a narração não pode dizer

Vale o que o [ROTEIRO.md](ROTEIRO.md) já registra ("Cuidados antes de publicar"):

- **Nada de conformidade com a LGPD** ou promessa de proteção de dados. Isso está na fase 1 do produto, que só observa.
- **Nada sobre o teste de estresse** ou diagnóstico. O vídeo mostra só o encaminhamento, e a voz nem toca no aviso "Apoio psicológico encaminhado".
- **Nada de "substitui o RH".** O RH da narração continua sendo quem cuida das pessoas. As piadas sobre os agentes são sobre rotina, nunca sobre trocar gente.
- **Nada de números ou resultados** ("economiza 80%", "em 2 segundos"), porque o vídeo não os mostra nem os comprova.
- As piadas "não pedem aumento", "não somem na sexta" e "planilha de quarenta abas" são exageros de humor. Se o público for mais formal, troque pelas alternativas da tabela.

## Como ficou na montagem

O vídeo cresceu de 33,3 s para 35 s: foram somadas 4 batidas de pausa (1 na chegada dos agentes, 2 na resposta deles, 1 no painel), para a voz falar quase no ritmo original. As falas 4a, 4b e 5 ainda foram levemente aceleradas, sem mudar o tom (1,1× a 1,15×), e a primeira em 1,05×. As demais entram na velocidade original. A fala final foi removida: o `audios/` ainda guarda esse mp3, mas o script o ignora. Os pontos de entrada reais estão em `video/scripts/narracao.mjs`.

## Notas para a gravação e a montagem

- **Gere um arquivo por bloco** com os textos de "Pronto para o ElevenLabs" (`n1.wav`, `n2.wav`, `n3.wav`, `n4a.wav`, `n4b.wav`, `n5.wav`, `n6.wav`, `n7.wav`). Assim cada fala encaixa no seu `from` sem refazer a locução inteira se o tempo mudar.
- **Os tempos dependem das pausas.** Se mudar `PAUSAS` ou `CORTES` em `video/src/lib/pausas.ts`, as cenas mudam de lugar: rode `npm run tempos` e refaça a tabela de entradas acima.
- **Duração.** Cada fala deve caber na janela da cena. Se uma ficar comprida, corte da fala, não acelere a voz. O mais fácil de cortar: "Eles dão conta" (4b) e "Dá pra fazer até no ônibus" (6).
- **Mixagem.** A trilha e os efeitos já estão em `public/trilha.wav`. A montagem já abaixa a trilha uns 14 dB sob cada fala, com descida rápida antes e volta lenta depois (`video/src/lib/narracao.ts`). Se ainda cobrir a voz, diminua `ABAIXA` lá.
- **Respiros.** Os trechos sem voz fazem parte do roteiro: 4,3–5,1 s (pilha de mensagens), o fim da cena 3, a pausa da resposta dos agentes na cena 4, o fim da cena 5 (gráficos), a conferência da cena 6 e os últimos instantes do vídeo.
- **Conferir depois da primeira gravação.** Os pontos de entrada vêm dos tempos do roteiro e da coreografia das cenas. Se o gesto na tela cair meio segundo fora do ponto da fala (por exemplo, a mensagem saindo do núcleo na cena 4), ajuste o `from` do bloco.
