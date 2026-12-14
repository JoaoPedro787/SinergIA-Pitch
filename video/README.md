# SinergIA: vídeo de pitch em Remotion

```bash
npm install
npm run dev      # abre o Remotion Studio
npm run trilha   # gera public/trilha.wav
npm run render   # gera ../output/sinergia-pitch.mp4
npm run lint
```

- **Textos:** todos em `src/SinergiaPitch.tsx`, editáveis também no Studio.
- **Uma cena só:** `npx remotion render 6-Agentes cena.mp4` (composições na pasta "Cenas").
- **Tempos:** presos à trilha de 145 BPM. Mudar o `from` de uma cena exige ajustar `scripts/soundtrack.mjs`.
- **Cores:** `src/lib/theme.ts`.
- **Movimento:** `src/lib/motion.ts` guarda as trajetórias medidas na referência. São calculadas por quadro, então não aparecem como quadros-chave no Studio.

O Remotion é gratuito para pessoas e equipes de até 3. Acima disso, exige licença: https://www.remotion.dev/docs/license/pricing
Fonte Inter sob a licença OFL (`public/fontes/OFL-LICENSE.txt`).
