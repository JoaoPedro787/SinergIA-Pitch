# DNA visual e de movimento

Medido no vídeo de referência: 1920×1080, 30 fps, 837 quadros (27,9 s). Leia para alterar o motor ou julgar se algo saiu do estilo.

## Linha do tempo (quadros)
| Quadros | Cena | Entrada | Saída |
|---|---|---|---|
| 0-125 | Pílulas | Cada uma nasce achatada (escala X ~25%), cai, gira e assenta com um repique de ±1°. Entradas em 3, 20, 46, 58, 81, 94 | A pilha inteira desce, acelerando |
| 31-163 | Bolinha | Quica nas pílulas, orbita o título | Sai pela esquerda |
| 117-206 | Pergunta | Desce com a pilha; fundo `#ededed`→branco em 123-127 | 146-156 a entreletra abre de 0 a 17 px enquanto o peso pisca 700→300→500→400→700→500; fecha em 166-178; cresce 1,18× em 181-195; encolhe e corta |
| 150-155 | Flash | Corte seco para a cor da marca, texto branco | Corte seco de volta |
| 206-305 | Revelação | Entra em 1,9× e assenta em 1×, ~1 letra por quadro; um degradê azul varre as letras | 258-272 a palavra de destaque é empurrada para fora e a frase cresce 1,7× |
| 270-364 | Pasta | Retângulo abre do centro em 4 quadros; cartões abrem em leque; frente de vidro sobe | 303-324 papel sobe no hover; 331 clique encolhe 7% com halo; 353-364 é arremessada com desfoque |
| 365-402 | Painel | Desfoque 17→0 em 7 quadros; a pasta cai na área pontilhada | 383-400 onda da cor da marca se expande em elipse; painel gira e encolhe |
| 403-426 | Palavra curta | 1,6×→1× | Encolhe a 0,5× em 4 quadros |
| 427-480 | Recurso | Digitado (0,9 quadro por letra) enquanto assenta de 1,4× | Sobe, vira degradê, some |
| 452-518 | Dashboard | Janela sobe; três cartões em atrasos de 5-10 quadros (paralaxe) | Deriva lenta de 1 px/quadro |
| 467-547 | Estrela | Brota no canto da janela | 503-522 cresce ~25% por quadro e gira 100°, cobre a tela; 523-547 encolhe e some no canto oposto |
| 519-638 | Celular | Sobe girando em 3D; fitas crescem pelo comprimento | 578-600 gira de frente e vai à direita, fitas se recolhem; título entra em 3 degraus com 1-2 quadros de atraso; 628-638 tudo sobe acelerando |
| 639-680 | Negação | 1,56×→1×, dois círculos em contorno | Encolhe e some sob as notificações |
| 657-742 | Notificações | Vêm "da câmera" (2×→1×); interface desfocada atrás | 728-742 rolam para cima, a superior 2× mais rápido |
| 743-810 | Logo | Sobe 270 px com fade; slogan palavra a palavra, 1,7 quadro de intervalo | 810-821 escurece |

## Princípios de movimento
1. **Saída exponencial.** 80% do percurso em ~6 quadros, o resto em 15-30.
2. **Nada para.** Depois de assentar, tudo deriva (zoom de 2% ou 1 px/quadro).
3. **Corte no movimento.** A cena seguinte já começa andando, em geral numa escala maior que a anterior. Os cortes secos ficam escondidos na velocidade.
4. **Continuidade de objeto.** Algo atravessa o corte: a bolinha, a pasta, o cursor, a estrela.
5. **Deformação na velocidade.** A bolinha vira cápsula na direção do movimento; não há motion blur, só desfoque no arremesso da pasta.
6. **Atraso em cascata.** Linhas, palavras, cartões e notificações nunca chegam juntos.

## Cor (tokens da referência)
Fundo `#efefef`, `#ededed` nas pílulas, branco na revelação. Marca `#1b5bfe`; pílulas `#2970ff` e `#2b43fd`; bolinha `#2ab0fd`; pasta `#1a5fd8` com vidro `#3a82dd`; estrela `#3a33f0` com brilho `#6f69ff`; fitas `#0050ff` e aço `#3f66bf`; círculos `#2c88f2`→`#8cbef9`; logo `#0023fe`. Dados: turquesa `#16dbcc` e magenta `#e600e0`.
Fundo vivo: duas manchas suaves `#7ca8df` em lados opostos da tela, que orbitam o quadro nas viradas (404-424, 450-466, 670-692, 745-770).

## Tipografia
Inter (Display). Títulos 500, negrito 700, entreletra -0,02em. Tamanhos em repouso: pergunta 100 px, revelação 90, palavra curta 177, recurso 125, chat 170, negação 113, logo 125, slogan 43.

## Mapa do motor
| Arquivo | Conteúdo |
|---|---|
| `motion.js` | Todas as trajetórias medidas, como `track([[quadro, valores…], …])`. Mexa aqui para mudar tempo ou posição |
| `main.js` | Monta a cena; `seek(quadro)` pinta um quadro exato, sem relógio |
| `ui.js` | Pasta, painel, dashboard, cartões, celular, notificações |
| `ribbons.js` | Fitas: pares de bordas traçadas, sombreamento por comprimento, recorte de crescimento |
| `theme.js` | Recoloração por marca |
| `core.js`, `icons.js`, `style.css` | Utilitários, ícones, estilos |

Regras ao editar: toda animação deve ser função pura do quadro (nada de `transition`, `setTimeout` ou `Math.random`), senão o render paralelo sai inconsistente. Depois de qualquer mudança, renderize `assets/examples/workly.json --sheet` e compare com `assets/examples/workly-folha.png`.
