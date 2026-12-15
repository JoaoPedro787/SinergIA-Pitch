#!/usr/bin/env node
// Prepara a narração: pega os mp3 do ElevenLabs em audios/ (na ordem em que foram gerados), tira o silêncio das pontas,
// ajusta a velocidade sem mudar o tom, normaliza o volume e grava public/narracao/<bloco>.wav.
// Também grava src/lib/narracao.json (início e duração de cada fala), que o vídeo usa para encaixar o áudio e baixar a trilha.
// Precisa do ffmpeg. Mudou um início ou uma velocidade? Rode `npm run narracao`.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

// `inicio` em segundos do vídeo final; `tempo` é a velocidade (1 = como foi gravado). Os blocos seguem NARACAO.md.
const BLOCOS = [
  { nome: "n1", gerado: "19_35_58", inicio: 0.3, tempo: 1.05 },
  { nome: "n2", gerado: "19_37_05", inicio: 5.5, tempo: 1 },
  { nome: "n3", gerado: "19_37_43", inicio: 8.4, tempo: 1 },
  { nome: "n4a", gerado: "19_38_14", inicio: 10.4, tempo: 1.15 },
  { nome: "n4b", gerado: "19_38_39", inicio: 14.85, tempo: 1.1 },
  { nome: "n5", gerado: "19_51_07", inicio: 19.1, tempo: 1.15 },
  { nome: "n6", gerado: "19_40_30", inicio: 24.1, tempo: 1 },
  { nome: "n7", gerado: "19_41_10", inicio: 28.5, tempo: 1 },
];

const origem = "audios";
const destino = "public/narracao";
// `gerado` é a hora no nome do mp3 (ElevenLabs_<data>T<hh_mm_ss>...), que diz qual áudio é de qual bloco. Trocar uma fala é
// pôr o mp3 novo em audios/ e mudar o `gerado` do bloco. Mp3 sem bloco (como a fala final, removida) é ignorado.
const todos = fs.readdirSync(origem).filter((f) => f.endsWith(".mp3"));
const arquivos = BLOCOS.map((b) => {
  const f = todos.filter((t) => t.includes(`T${b.gerado}`));
  if (f.length !== 1)
    throw new Error(`Bloco ${b.nome}: esperava 1 áudio com T${b.gerado} em ${origem}/ e achei ${f.length}.`);
  return f[0];
});

const ffmpeg = (args) => {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(r.stderr || "ffmpeg falhou");
};
const duracao = (f) =>
  parseFloat(
    spawnSync(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f],
      { encoding: "utf8" },
    ).stdout,
  );

const aparar =
  "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse";
fs.mkdirSync(destino, { recursive: true });
const falas = BLOCOS.map((b, i) => {
  const saida = path.join(destino, `${b.nome}.wav`);
  ffmpeg([
    "-i",
    path.join(origem, arquivos[i]),
    "-af",
    `${aparar},atempo=${b.tempo},loudnorm=I=-14:TP=-1:LRA=7`,
    "-ar",
    "44100",
    "-ac",
    "1",
    saida,
  ]);
  const dura = Math.round(duracao(saida) * 1000) / 1000;
  console.log(`${b.nome}: ${b.inicio.toFixed(2)} s → ${(b.inicio + dura).toFixed(2)} s (${dura.toFixed(2)} s)`);
  return { nome: b.nome, arquivo: `narracao/${b.nome}.wav`, inicio: b.inicio, dura };
});
fs.writeFileSync("src/lib/narracao.json", JSON.stringify(falas, null, 2) + "\n");
