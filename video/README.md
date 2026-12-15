# SinergIA: vídeo de pitch em Remotion

1920×1080, 60 fps, 35 s, com narração.

```bash
npm install
npm run dev      # abre o Remotion Studio
npm run trilha   # gera public/trilha.wav
npm run render   # gera ../output/sinergia-pitch.mp4
npm run lint
```

## Atualizar as telas do sistema
Com o SinergIA no ar em http://localhost:8000:

```bash
SINERGIA_SENHA=<senha de teste> npm run telas
```

O script entra como `rh` e `10040`, copia HTML, CSS e gráficos para `src/telas/telas.json` e não envia nem altera nada no sistema. Precisa do Chrome e do `uv`. As telas aparecem isoladas no Studio, na pasta "Telas-do-sistema".

## Narração
Os mp3 do ElevenLabs ficam em `audios/` (um por bloco, na ordem de geração; o texto está em `../NARACAO.md`). `npm run narracao` tira o silêncio das pontas, ajusta a velocidade sem mudar o tom, normaliza o volume, grava `public/narracao/*.wav` e `src/lib/narracao.json`. O início e a velocidade de cada fala ficam em `scripts/narracao.mjs`. A trilha desce uns 14 dB sob cada fala (`src/lib/narracao.ts`). Precisa do ffmpeg.

## Onde mexer
- **Textos dos letreiros:** `src/SinergiaPitch.tsx`, editáveis também no Studio.
- **Telas:** `scripts/telas.mjs` define páginas e tamanhos; `scripts/mensagens.py` monta a conversa do atestado com os templates do sistema.
- **Tempo de leitura:** `src/lib/pausas.ts` diz onde cada cena para e por quantas batidas (1 batida = 0,41 s). Depois de mudar, rode `npm run tempos` e `npm run trilha`. As seções da música acompanham os cortes sozinhas.
- **Cortes:** `CORTES`, no mesmo arquivo, tira trechos inteiros da coreografia. Hoje saem a pasta e o portal (254–403) e o bem-estar (838–1036), cada um com um número inteiro de batidas. Para trazer uma cena de volta, tire o trecho de `CORTES`, devolva a camada em `src/SinergiaPitch.tsx`, `scripts/tempos.mjs` e `src/Root.tsx`, e rode `npm run tempos` e `npm run trilha`. A trilha (`scripts/soundtrack.mjs`), o fundo (`src/scenes/Fundo.tsx`) e a saída da revelação (`src/scenes/Revelacao.tsx`) se ajustam sozinhos. Se o portal voltar, use no mínimo 2 batidas na pausa `portal`, que tem uma seção própria na música.
- **Tempos das cenas:** `from` e `durationInFrames` são quadros reais (60 por segundo) e saem de `npm run tempos`. Dentro das cenas, um "quadro" é sempre 1/30 s da coreografia original, sem as pausas (`src/lib/tempo.ts`).
- **Movimento:** `src/lib/motion.ts` guarda as trajetórias medidas na referência. São calculadas por quadro, então não aparecem como quadros-chave no Studio.

## Render final
`npm run render` renderiza em 4K e reduz para 1080p, o que suaviza todas as bordas. O botão Render do Studio não faz isso.
- Trecho: `npm run render -- cena.mp4 --frames=1337-1600` (a cena do celular)
- Guardar também o 4K: `npm run render -- --4k`

O Remotion é gratuito para pessoas e equipes de até 3. Acima disso, exige licença: https://www.remotion.dev/docs/license/pricing
Fonte Inter sob a licença OFL (`public/fontes/OFL-LICENSE.txt`).
