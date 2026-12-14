#!/usr/bin/env node
// Reescreve `from` e `durationInFrames` de src/SinergiaPitch.tsx a partir das pausas de src/lib/pausas.ts.
import fs from "node:fs";
import { novo } from "../src/lib/pausas.ts";

// começo e fim de cada camada na coreografia original (quadros de 1/30 s)
const CAMADAS = {
  "1 · Mensagens": [0, 126],
  "2 · Pergunta": [117, 206.5],
  Bolinha: [31.5, 163.5],
  "3 · Revelação": [206.5, 305],
  "4 · Pasta": [269.5, 365],
  "5 · Portal": [365, 403],
  Cursor: [271.5, 400],
  "6 · Agentes": [403, 602],
  "7 · Painel do RH": [602, 718],
  "8 · Chat": [718, 838],
  Estrela: [664.5, 746],
  "9 · Bem-estar": [838, 1036],
  "10 · Alívio": [1036, 1140],
  "11 · Assinatura": [1140, 1234],
};
const arquivo = "src/SinergiaPitch.tsx";
let s = fs.readFileSync(arquivo, "utf8");
for (const [nome, [a, z]] of Object.entries(CAMADAS)) {
  const de = Math.round(novo(a) * 2);
  const dura = Math.round(novo(z) * 2) - de;
  const i = s.indexOf(`name="${nome}"`);
  if (i < 0) throw new Error(`Camada não encontrada: ${nome}`);
  const j = s.indexOf("/>", i);
  const trecho = s
    .slice(i, j)
    .replace(/from=\{\d+\}/, `from={${de}}`)
    .replace(/durationInFrames=\{\d+\}/, `durationInFrames={${dura}}`);
  s = s.slice(0, i) + trecho + s.slice(j);
  console.log(nome.padEnd(18), `${(de / 60).toFixed(1)}s`.padStart(6), "+", `${(dura / 60).toFixed(1)}s`);
}
fs.writeFileSync(arquivo, s);
