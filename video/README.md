# SinergIA: vídeo de pitch em Remotion

1920×1080, 60 fps, 30 s.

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

## Onde mexer
- **Textos dos letreiros:** `src/SinergiaPitch.tsx`, editáveis também no Studio.
- **Telas:** `scripts/telas.mjs` define páginas e tamanhos; `scripts/mensagens.py` monta a conversa do atestado com os templates do sistema.
- **Duração e tempo de leitura:** `src/lib/pausas.ts` tem os `CORTES` (trechos da coreografia original que não entram: a pasta com o portal e o bem-estar) e as `PAUSAS` (onde cada cena para e por quantas batidas; 1 batida = 0,41 s, 0 = sem pausa). Hoje só as respostas dos agentes têm uma batida, e cada batida a mais soma 0,41 s ao vídeo. Depois de mudar, rode `npm run tempos` e `npm run trilha`. As seções da música acompanham os cortes sozinhas, e os efeitos que caem num trecho cortado não tocam.
- **Tempos das cenas:** `from` e `durationInFrames` são quadros reais (60 por segundo) e saem de `npm run tempos`. Dentro das cenas, um "quadro" é sempre 1/30 s da coreografia original, sem as pausas (`src/lib/tempo.ts`).
- **Movimento:** `src/lib/motion.ts` guarda as trajetórias medidas na referência. São calculadas por quadro, então não aparecem como quadros-chave no Studio.

## Render final
`npm run render` renderiza em 4K e reduz para 1080p, o que suaviza todas as bordas. O botão Render do Studio não faz isso.
- Trecho: `npm run render -- cena.mp4 --frames=1163-1402` (a cena do celular)
- Guardar também o 4K: `npm run render -- --4k`

O Remotion é gratuito para pessoas e equipes de até 3. Acima disso, exige licença: https://www.remotion.dev/docs/license/pricing
Fonte Inter sob a licença OFL (`public/fontes/OFL-LICENSE.txt`).
