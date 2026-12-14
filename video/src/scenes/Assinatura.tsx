import React from "react";
import { Interactive } from "remotion";
import { arrive, at } from "../lib/core";
import { LOGO } from "../lib/motion";
import { caber } from "../lib/texto";
import { useReferencia } from "../lib/tempo";
import { NomeMarca, Simbolo } from "../ui/base";

const AssinaturaInner: React.FC<{ readonly slogan: string }> = ({ slogan }) => {
  const f = useReferencia(743);
  const palavras = slogan.split(" ");
  const passo = Math.min(LOGO.word.step, 9 / Math.max(1, palavras.length - 1));
  return (
    <>
      <div
        className="o"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 26,
          opacity: LOGO.a(f),
          transform: at(960, LOGO.y(f) - 28, 1),
        }}
      >
        <div style={{ width: 168, height: 168 }}>
          <Simbolo abre={0.4 * (1 - arrive(f, 747, 24))} />
        </div>
        <NomeMarca tamanho={150} />
      </div>
      <div
        className="c0"
        style={{
          fontSize: caber(slogan, 1300, 46, { peso: 600 }),
          fontWeight: 600,
          color: "#38383b",
          letterSpacing: "-.012em",
          lineHeight: 1.25,
          transform: at(960, 660, 1),
        }}
      >
        {palavras.map((w, i) => {
          const t = f - LOGO.word.start - i * passo;
          return (
            <React.Fragment key={i}>
              <span
                style={{
                  display: "inline-block",
                  transform: `translateY(${LOGO.word.y(t)}px)`,
                  opacity: LOGO.word.a(t),
                }}
              >
                {w}
              </span>
              {i < palavras.length - 1 ? " " : null}
            </React.Fragment>
          );
        })}
      </div>
      <div
        className="camada"
        style={{ background: "#000", opacity: f > 810 ? LOGO.fade(f) : 0 }}
      />
    </>
  );
};
/** Cena 11: logo e slogan. */
export const Assinatura = Interactive.create({
  Component: AssinaturaInner,
  layout: "absolute-fill",
  schema: { slogan: { type: "string", default: "", description: "Slogan" } },
});
