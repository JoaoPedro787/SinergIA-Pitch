# Referência do `pitch.json`

Caminhos de imagem e fonte: `/project/arquivo.png`, relativo à pasta do JSON. Aspas e apóstrofos tipográficos (’ “ ”) ficam melhores que os retos.

## `brand`
| Campo | Obrigatório | Notas |
|---|---|---|
| `name` | sim | até 16 caracteres |
| `tagline` | sim | até 42 |
| `primary` | sim | `#rrggbb`. Gera toda a paleta em OKLCH mantendo os contrastes da referência |
| `logo` | não | PNG/SVG com fundo transparente; substitui o nome na cena final |
| `logoHeight` | não | px, padrão 130 |
| `ink` | não | cor dos títulos, padrão preto |
| `font` | não | `{"file": "/project/x.woff2", "weight": "100 900"}`. Precisa ter os pesos 300-700 |
| `palette` | não | sobrescreve tokens de `assets/engine/theme.js`: `flash`, `pillA`, `pillB`, `ball`, `folder`, `star`, `ribbon`, `steel`, `circleA`, `logo`, `teal`, `magenta`… |

## `hook`, `reveal`, `feature`
`hook.messages` (6, até 30 caracteres), `hook.question` (até 22), `reveal.line` (até 18), `reveal.accent` (até 18), `feature.kicker` (até 12), `feature.title` (até 24).

## `object` (pasta)
`title`, `subtitle`, `card`, `art`. Ilustrações: `reviews`, `documents`, `data`, `messages`, `invoices`, `calls`, ou `{"svg": "<svg viewBox='0 0 240 160' stroke='currentColor' …>"}`.

## `app` (painel em perspectiva e menu)
`nav`: 5 a 9 itens `{icon, label}`; `active` (índice, padrão 0); `help`, `upgrade`, `button`, `or`, `prompt`.
Ícones: `home transfer user chart card hand tools bulb gear bell search upload mail file calendar chat bolt shield box team spark send`, ou `{"svg": "…"}` com `fill="currentColor"`.

## `dashboard`
**Com screenshot (o mais fiel ao produto):** `image` preenche a janela de 1442×1010, alinhada ao topo esquerdo. Use captura larga, em modo claro. Só os 880 px de cima aparecem.
**Desenhado:** `logo` ou `logoImage`, `title`, `search`, `avatar` (opcional), `cardsTitle`, `seeAll`, `cards` (2: `label`, `value`, `a: [rótulo, valor]`, `b: [rótulo, valor]`, `footer`), `listTitle`, `list` (3: `icon`, `title`, `sub`, `value`, `tone: up|down`), `chartTitle`, `legend` (2), `bars` (7: `label`, `a`, `b`), `axis` (6, opcional), `pieTitle`, `pie` (4: `label`, `value`), `footer` (2).

`floats`: três cartões sobrepostos. Cada um aceita `image` ou os campos desenhados:
- `sales` (293×255): `title`, `value`, `badge`, `range`, `axis` (3), `days` (5), `breakdown` (3 pares)
- `report` (238×221): `title`, `filter`, `slices` (3: `label`, `value`)
- `mobile` (341×530 visíveis): `title`, `cardsTitle`, `add`, `chartTitle`, `chartValue`

## `chat`
`headline` (3 linhas, até 10 caracteres cada), `title`, `agent`, `role`, `you`, `ai`, `messages` (3: `{from: user|ai, text}`, até 34), `placeholder`, `footer`, `avatar` (opcional). `image` troca o chat por uma tela de celular na proporção 440×950.

## `payoff`
`accent`, `rest`, `notificationTitle`, `notifications` (4, até 40), `activity` (`title`, `subtitle` ou `image`). `ghost` (opcional) controla a interface desfocada ao fundo: `person`, `columns` (3), `mobile` (imagem), `dashboard` (`image` ou `title`, `stats`, `chart`, `side`…). Sem `ghost`, ela é derivada dos textos do próprio produto.

## `audio` (opcional)
Veja `trilha.md`. `{"file": "/caminho/trilha.mp3"}`, `{"bed": "musica.mp3"}`, `{"key": -2}`, `{"music": false}`, `{"sfx": false}`.

## Comandos
```
render.mjs cfg.json --check
render.mjs cfg.json --sheet folha.png
render.mjs cfg.json --stills 152,323,624 -o dir/
render.mjs cfg.json -o out.mp4 [--fps 60] [--crf 10] [--workers 2] [--audio arquivo|none] [--from 390 --to 530]
```
Números de quadro são sempre da linha do tempo de 30 fps, mesmo com `--fps 60`.
