#!/usr/bin/env node
// Copia as telas reais do SinergIA (HTML, CSS e gráficos) para src/telas/telas.json. Só lê páginas: não envia mensagem nem muda dado.
//   SINERGIA_SENHA=… node scripts/telas.mjs [http://localhost:8000] [pasta do projeto]
// Os logins vêm de SINERGIA_RH e SINERGIA_COLABORADOR (padrão: rh e 10040).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import puppeteer from "puppeteer-core";

const base = process.argv[2] ?? "http://localhost:8000";
const projeto = process.argv[3] ?? "../../llm-multiagent-hr-wellbeing";
const senha = process.env.SINERGIA_SENHA;
if (!senha) throw new Error("Defina SINERGIA_SENHA com a senha de teste.");
const contas = { rh: process.env.SINERGIA_RH ?? "rh", colaborador: process.env.SINERGIA_COLABORADOR ?? "10040" };
const baloes = JSON.parse(execFileSync("uv", ["run", "--no-project", "--with", "jinja2", "python", "scripts/mensagens.py", projeto], { encoding: "utf8" }));

// recorte: seletor do pedaço da página (padrão: a página inteira); baloes: quantas mensagens do fluxo de atestado acrescentar
const TELAS = {
  rhInicio: { conta: "rh", url: "/rh", w: 1200, h: 842 },
  absenteismo: { conta: "rh", url: "/dashboard?aba=absenteismo", w: 1440, h: 1010, recorte: "figure" },
  fila: { conta: "rh", url: "/rh/fila", w: 1440, h: 1010, recorte: "#fila" },
  inicioCelular: { conta: "colaborador", url: "/", w: 360, h: 900 },
  chatCelular: { conta: "colaborador", url: "/chat", w: 360, h: 731, baloes: 5 },
  chatDesktop: { conta: "colaborador", url: "/chat", w: 1333, h: 708, baloes: 1 },
};

const nav = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome-stable", headless: true, args: ["--lang=pt-BR", "--hide-scrollbars"] });
const sessoes = {};
for (const [k, login] of Object.entries(contas)) {
  const ctx = await nav.createBrowserContext();
  const p = await ctx.newPage();
  await p.goto(base + "/entrar");
  await p.type("#login", login);
  await p.type("#senha", senha);
  await Promise.all([p.waitForNavigation(), p.click("form button")]);
  if (p.url().includes("/entrar")) throw new Error(`Login recusado para ${login}`);
  sessoes[k] = ctx;
}
const telas = {};
const simbolo = "data:image/svg+xml;base64," + Buffer.from(await (await fetch(base + "/static/img/simbolo.svg")).arrayBuffer()).toString("base64");
for (const [nome, t] of Object.entries(TELAS)) {
  const p = await sessoes[t.conta].newPage();
  await p.setViewport({ width: t.w, height: t.h, deviceScaleFactor: 4 });
  await p.goto(base + t.url, { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 1500));
  if (t.baloes) await p.evaluate((html) => document.getElementById("sentinela").insertAdjacentHTML("beforebegin", html), baloes.slice(0, t.baloes).join(""));
  const r = await p.evaluate(
    ({ recorte, simbolo }) => {
      const raiz = recorte ? document.querySelector(recorte) : document.body;
      const { width, height } = raiz.getBoundingClientRect();
      raiz.querySelectorAll("canvas").forEach((c) => {
        const i = document.createElement("img");
        i.src = c.toDataURL("image/png");
        i.setAttribute("style", `display:block;width:${c.clientWidth}px;height:${c.clientHeight}px;max-width:none`);
        c.replaceWith(i);
      });
      raiz.querySelectorAll("script,template,input[type=hidden],#toasts").forEach((e) => e.remove());
      raiz.querySelectorAll("*").forEach((e) => {
        [...e.attributes].filter((a) => /^(hx-|href$|action$|for$|aria-)/.test(a.name)).forEach((a) => (a.name === "href" ? e.setAttribute("href", "#") : e.removeAttribute(a.name)));
        if (e.tagName === "IMG" && e.getAttribute("src")?.includes("simbolo.svg")) e.src = simbolo;
      });
      const html = (recorte ? raiz.outerHTML : raiz.innerHTML).replace(/<!--[\s\S]*?-->/g, "").replace(/\s{2,}/g, " ");
      return { classe: document.body.className, html, largura: Math.round(width), altura: Math.round(height) };
    },
    { recorte: t.recorte, simbolo },
  );
  telas[nome] = { w: t.w, h: t.h, ...r };
  if (process.env.GABARITO) {
    await p.setViewport({ width: t.w, height: t.h, deviceScaleFactor: 1 });
    const alvo = t.recorte ? await p.$(t.recorte) : p;
    await alvo.screenshot({ path: `${process.env.GABARITO}/${nome}.png` });
  }
  await p.close();
}
await nav.close();
const css = await (await fetch(base + "/static/css/app.css")).text();
fs.writeFileSync("src/telas/telas.json", JSON.stringify({ css, telas }, null, 1));
console.log("✓", Object.entries(telas).map(([k, v]) => `${k} ${v.largura}×${v.altura}`).join(" · "));
