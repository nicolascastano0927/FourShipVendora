"use client";

import { useState } from "react";

type Nicho = { nombre: string; tienda: string; mensaje: string; ciclo: string };

// Selector de tipo de negocio con el celular que muestra el mensaje de ejemplo.
export default function Nichos({ nichos }: { nichos: Nicho[] }) {
  const [elegido, setElegido] = useState(0);
  const n = nichos[elegido];

  return (
    <div className="flex flex-wrap items-center gap-10">
      <div className="flex flex-[1_1_380px] flex-wrap gap-2">
        {nichos.map((x, i) => (
          <button
            key={x.nombre}
            type="button"
            onClick={() => setElegido(i)}
            aria-pressed={elegido === i}
            className={`min-h-11 cursor-pointer whitespace-nowrap rounded-xl border px-4 py-2.5 font-semibold ${
              elegido === i
                ? "border-bosque bg-bosque text-white"
                : "border-border bg-card text-foreground hover:bg-card2"
            }`}
          >
            {x.nombre}
          </button>
        ))}
      </div>
      <div className="flex flex-[1_1_380px] justify-center">
        <div className="w-full max-w-[320px] rounded-[34px] bg-[#12352B] p-3">
          <div className="flex min-h-[360px] flex-col gap-3 rounded-3xl bg-[light-dark(#ECE5DB,#1E2A25)] px-3.5 pb-5 pt-4">
            <div className="text-center font-bold text-[light-dark(#12352B,#CFE3DA)]">{n.tienda}</div>
            <div className="whitespace-pre-line rounded-[4px_14px_14px_14px] bg-card px-3.5 py-3 text-[0.94em]">
              {n.mensaje}
            </div>
            <div className="rounded-xl bg-acento p-3 text-center text-[0.94em] font-semibold text-sobre-acento">
              Pedir con envío a mi casa
            </div>
            <div className="text-center text-[0.85em] text-muted">{n.ciclo}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
