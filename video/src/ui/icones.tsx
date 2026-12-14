import React from "react";

// Ícones do próprio produto (servicos/a0/templates/componentes/icones.html), traço no estilo Lucide.
const P = {
  casa: "M3 10.5 12 3l9 7.5 M5 9.5V21h14V9.5 M9.5 21v-6h5v6",
  chat: "M21 12a8.5 8.5 0 0 1-12.4 7.6L3 21l1.4-5.1A8.5 8.5 0 1 1 21 12z",
  arquivoMais:
    "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z M14 3v6h6 M12 12v6M9 15h6",
  prancheta:
    "M8 4h8a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M9 4V3h6v1 M9 10h6M9 14h6M9 18h3",
  caixa:
    "M22 12h-6l-2 3h-4l-2-3H2 M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z",
  usuario: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21a8 8 0 0 1 16 0",
  usuarios:
    "M9 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M2.5 20a6.5 6.5 0 0 1 13 0 M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6",
  coracao:
    "M20.5 8.5a4.5 4.5 0 0 0-8.5-2 4.5 4.5 0 0 0-8.5 2c0 5.5 8.5 11 8.5 11s8.5-5.5 8.5-11z M6 12h3l1.5-2 2 4 1.5-2H18",
  alerta: "M12 3 2 20h20z M12 9v5M12 17.5v.5",
  grafico: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  busca: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M20 20l-4-4",
  enviar: "M22 2 11 13 M22 2 15 22l-4-9-9-4z",
  clipe:
    "M21 11.5 12.5 20a5 5 0 0 1-7-7l9-9a3.3 3.3 0 0 1 4.7 4.7l-9 9a1.7 1.7 0 0 1-2.4-2.4L16 7.5",
  lista:
    "M9 6h11M9 12h11M9 18h11 M4.5 5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z M4.5 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z M4.5 17a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  sino: "M6 9a6 6 0 0 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9z M10 20.5a2 2 0 0 0 4 0",
  estetoscopio:
    "M6 3v6a4 4 0 0 0 8 0V3 M10 13v2a5 5 0 0 0 10 0v-2 M20 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  texto: "M4 6h16M4 12h10M4 18h13",
  ok: "m5 12 4.5 4.5L19 7",
  menu: "M4 6h16M4 12h16M4 18h16",
  engrenagem:
    "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M10.3 3h3.4l.8 2.7 1.7 1 2.7-.7 1.7 3-1.9 2v2l1.9 2-1.7 3-2.7-.7-1.7 1-.8 2.7h-3.4l-.8-2.7-1.7-1-2.7.7-1.7-3 1.9-2v-2l-1.9-2 1.7-3 2.7.7 1.7-1z",
  envio:
    "M12 2.500a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19z M12 16.500V8M8.5 11.3 12 7.800l3.5 3.5",
} as const;
export type NomeIcone = keyof typeof P;

export const Icone: React.FC<{
  readonly nome: NomeIcone;
  readonly traco?: number;
}> = ({ nome, traco = 2 }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={traco}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={P[nome]} />
  </svg>
);

/** Desenho do papel dentro da pasta: um atestado com carimbo e assinatura, sem diagnóstico. */
export const ArteAtestado: React.FC = () => (
  <svg
    viewBox="0 0 226 226"
    fill="none"
    stroke="currentColor"
    strokeWidth="5.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M52 22h86l38 38v138a8 8 0 0 1-8 8H52a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8z" />
    <path d="M138 22v38h38M68 64v32M52 80h32M104 86h52M68 116h88M68 138h88M68 182c10-18 16-18 18-4s8 10 14-2" />
    <circle cx="160" cy="182" r="30" fill="#fff" />
    <path d="m147 183 9 9 18-19" />
  </svg>
);

export const Mao: React.FC = () => (
  <svg viewBox="0 0 80 86" fill="none">
    <path
      d="M18 7c-5 1.5-6.5 5.5-5 10.5l8 29-7-5C9 38 3 41.5 4.5 47c.5 2 2 3.5 3.5 5.5L22 69c2.5 3 3.5 5.5 3.5 12.500H67c0-6 1-9.5 3.5-14.500C75 58 76.5 46 76 35c-.3-7-9.5-7.5-11-1.5-.5-9-12-9.5-13.5-2-1-8-12.5-8.5-14-.5L29.5 12C27.5 7.5 23 5.5 18 7z"
      transform="translate(1.5 1)"
      fill="#fff"
      stroke="currentColor"
      strokeWidth="4.4"
      strokeLinejoin="round"
    />
    <path
      d="M41 46v20M52 46v20M63 46v20"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);
