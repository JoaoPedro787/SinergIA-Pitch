#!/usr/bin/env node
// Vídeo final: renderiza em 4K a 60 fps e reduz para 1080p. Cada pixel final é a média de quatro, o que suaviza toda aresta
// (o Chrome não suaviza bem as bordas de objetos em 3D, como o celular).
//   node scripts/render.mjs [saida.mp4] [--frames=1436-1675] [--4k]   (--4k guarda também a versão em 4K)
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const saida = args.find((a) => !a.startsWith("--")) ?? "../output/sinergia-pitch.mp4";
const quadros = args.filter((a) => a.startsWith("--frames="));
const grande = saida.replace(/\.mp4$/, "-4k.mp4");
const roda = (cmd, a) => {
  const r = spawnSync(cmd, a, { stdio: "inherit" });
  if (r.status) process.exit(r.status ?? 1);
};
fs.mkdirSync(path.dirname(path.resolve(saida)), { recursive: true });
roda("npx", ["remotion", "render", "SinergiaPitch", grande, "--scale=2", "--crf=8", "--image-format=jpeg", "--jpeg-quality=100", "--concurrency=10", "--log=error", ...quadros]);
roda("ffmpeg", ["-v", "error", "-y", "-i", grande, "-vf", "scale=1920:1080:flags=area:in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p",
  "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
  "-movflags", "+faststart", "-c:a", "copy", saida]);
if (!args.includes("--4k")) fs.rmSync(grande);
console.log(`✓ ${saida}`);
