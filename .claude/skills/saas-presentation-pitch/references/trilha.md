# Trilha e efeitos sonoros

`scripts/soundtrack.mjs` sintetiza uma faixa **original** com a mesma anatomia da referência (andamento, seções, paleta, equilíbrio de frequências e volume), já com os efeitos travados nos quadros. É livre para uso comercial.

## Anatomia
**145 BPM** (batida = 0,4138 s = 12,4 quadros), ciclo de 8 batidas, riff de acordes curtos e percussivos, em clima de indie/funk otimista. Volume integrado ≈ -10 LUFS.

| Tempo | Seção | O que toca | Corte da imagem |
|---|---|---|---|
| 0,2-4,9 s | Introdução | Só o riff, sem graves | Pílulas |
| 4,9-5,7 s | Silêncio | Estalos secos | Flash na cor da marca |
| 6,8 s | **1ª virada** | Bumbo e palma, ainda sem baixo | "Conheça seu novo" |
| 11,8-13,0 s | Respiro | Tudo para; ruído crescente | Pasta arremessada |
| 13,4 s | **2ª virada** | Banda completa com baixo | "Integrado" |
| 13,4-26,6 s | Corpo | Ciclos completos com um buraco na 5ª batida | Dashboard, celular, notificações |
| 26,7-27,9 s | Final | Tônica sustentada | Logo e escurecimento |

A energia sobe em duas viradas, cada uma precedida de silêncio. É o silêncio que faz a virada bater; não o preencha.

## Efeitos
| Som | Quadros | Função |
|---|---|---|
| Estalo grave subindo | 3, 20, 46, 58, 81, 94 | Cada pílula que cai |
| Tiques de teclado | 206-217, 425-438 | Texto digitado |
| Dois bipes ascendentes (Ré#5→Ré6) | 270-273, 463-466 | Objeto novo aparece |
| Clique (12,5 + 6,3 kHz) | 331, 389 | Mouse pressiona e solta |
| Acorde de sucesso (Sol5-Si5-Ré6) | 389, 639 | Arquivo aceito, "Chega de…" |
| Sopro com subgrave | 108, 450, 503-538, 654, 727 | Subida do dashboard, estrela, notificações, logo |
| Brilho agudo | 538-541, 745 | Estrela some, logo chega |

## Trocar a música
- **Música licenciada + efeitos da skill:** `"audio": {"bed": "musica.mp3"}` no JSON (relativo à pasta dele). Para encaixar, escolha algo perto de 145 BPM (ou 72,5) e corte para que a batida forte caia em 6,87 s.
- **Faixa pronta, sem efeitos:** `--audio faixa.mp3` ou `"audio": {"file": "faixa.mp3"}`. Aceita também um vídeo, do qual usa só o áudio.
- **Outro tom:** `"audio": {"key": -3}` (semitons). **Só efeitos:** `{"music": false}`. **Só música:** `{"sfx": false}`. **Mudo:** `--audio none`.

Só use música de terceiros se o usuário tiver licença para ela. A trilha do vídeo de referência não acompanha a skill porque pertence ao autor; se o usuário quiser ouvi-la num teste interno, `--audio <video-dele>` resolve, mas avise que publicar exige licença.

Ouvir só a trilha: `node scripts/soundtrack.mjs -o trilha.wav --config pitch.json`.
