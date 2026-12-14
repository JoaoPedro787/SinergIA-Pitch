---
name: saas-presentation-pitch
description: Cria vídeos de pitch/apresentação de produto SaaS em motion graphics (MP4 1080p, ~28 s, com trilha e efeitos sonoros) no estilo "SaaS explainer" - pílulas de mensagens caindo, pergunta com flash da cor da marca, "Conheça seu novo…", pasta de vidro, app em perspectiva, dashboard, limpeza em estrela, celular 3D com fitas, notificações e logo. Use sempre que o usuário pedir vídeo de pitch, vídeo de apresentação ou lançamento de produto, explainer, promo, teaser, motion graphics, demo animada ou "um vídeo igual ao do Workly" para um SaaS, app, plataforma ou startup, mesmo que não diga "skill" nem "motion graphics". Also triggers in English - product pitch video, SaaS explainer, launch video, promo video, animated product demo. Não é para slides/pitch deck em PPT, edição de vídeo filmado ou locução.
---

# SaaS Presentation Pitch

Produz um vídeo de 27,9 s que apresenta um produto SaaS sem narração: só texto, interface animada, trilha e efeitos. O motor em `assets/engine/` reproduz, quadro a quadro, o ritmo, as curvas, as transições e o acabamento de um vídeo de referência (todas as trajetórias foram medidas nele). Seu trabalho é a **direção**: entender o produto e escrever um `pitch.json`. Não é preciso animar nada.

Requisitos: Node ≥ 22, Chrome/Chromium, ffmpeg. Sem `npm install`.

## Fluxo

### 1. Entender o produto
Procure no que já existe (conversa, repositório, site, README, tela do app) antes de perguntar. Você precisa saber:

- nome, o que faz, para quem, promessa em uma frase;
- cor principal da marca e, se houver, logo e screenshots;
- as frases reais que o cliente fala/recebe **antes** de ter o produto (é o gancho);
- o que o usuário coloca no produto (arquivo, conversa, pedido) e o recurso que mais vende;
- idioma do público.

Pergunte só o que faltar e mudar o resultado, de uma vez. Números, nomes e depoimentos exibidos na interface são ilustrativos: não apresente como dado real algo que o usuário não forneceu, e avise na entrega o que é fictício.

### 2. Escrever o `pitch.json`
Copie `assets/examples/workly.json` (a recriação da referência) para uma pasta do projeto, por exemplo `pitch/pitch.json`, e troque **todos** os textos. Leia antes:

- `references/roteiro.md`: a fórmula narrativa, o papel de cada texto e como adaptá-la a qualquer produto. É o que faz o vídeo convencer, não pule.
- `references/config.md`: todos os campos, limites de caracteres, ícones, uso de logo/screenshots/fonte.

O texto precisa ser curto porque o tempo é fixo: cada cena dura o que a música manda. O motor reduz a fonte de textos longos para nada vazar, mas letra pequena perde o impacto que define o estilo. Prefira reescrever.

### 3. Conferir em quadros parados
```bash
node <skill>/scripts/render.mjs pitch/pitch.json --check
node <skill>/scripts/render.mjs pitch/pitch.json --sheet pitch/folha.png
```
Abra a folha e compare com `assets/examples/workly-folha.png`, que é o alvo: mesma composição, mesmo peso, só muda o conteúdo. Procure sobra de conteúdo de outro produto, texto encolhido demais, cor com pouco contraste e imagem cortada. Amplie o que estiver em dúvida com `--stills 152,323,502,624 -o pitch/stills`. Corrigir aqui custa segundos.

### 4. Renderizar
```bash
node <skill>/scripts/render.mjs pitch/pitch.json -o pitch/pitch.mp4
```
Leva cerca de 40 s. `--fps 60` deixa mais fluido; `--crf 10` aumenta a qualidade. A trilha é gerada automaticamente e sincronizada com a imagem.

### 5. Entregar
Confirme com `ffprobe` que há vídeo e áudio com ~27,9 s e olhe ao menos a folha do resultado final. Entregue o MP4, diga o que é fictício e ofereça ajustes de texto, cor ou trilha (são só mudanças no JSON).

## O que preservar
O que faz o vídeo parecer "aquele vídeo" é o conjunto abaixo. Mude só se o usuário pedir.

- **Ordem e duração das cenas.** Cada corte cai numa virada da música (145 BPM). Alterar a duração de uma cena desencaixa todas as seguintes.
- **Uma cor.** Fundo quase branco (`#efefef`/branco), texto preto e uma única família de cor, a da marca. O motor recolore tudo a partir de `brand.primary`.
- **Uma fonte.** Inter peso 500-700, entreletra negativa.
- **Uma ideia por tela**, 2 a 4 palavras, centralizada.
- **Curvas de saída exponencial.** Tudo chega rápido e assenta devagar; nada se move em velocidade constante.

Para mexer no motor (nova cena, novo tempo, outro formato), leia `references/dna-visual.md`: tem a tabela de cenas por quadro, as curvas e o mapa dos arquivos. Para trocar ou ajustar a trilha, leia `references/trilha.md`.

## Problemas comuns
| Sintoma | Causa e correção |
|---|---|
| `Config incompleto` | O validador exige todo texto que aparece na tela, para não vazar conteúdo de exemplo. Preencha o campo indicado. |
| Cor lavada ou escura demais | `brand.primary` muito clara (amarelo, lima): use um tom mais escuro da marca ou ajuste tokens em `brand.palette`. |
| Chrome não encontrado | Defina `CHROME_PATH=/caminho/do/chrome`. |
| Render lento ou sem memória | `--workers 2`. |
| Imagem não aparece | Caminhos começam com `/project/` e são relativos à pasta do JSON. |
