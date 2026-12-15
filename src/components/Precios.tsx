"use client";

import { useState } from "react";

type Plan = { nombre: string; precio: number; texto: string; incluye: string[]; destacado: string };

const pesos = (n: number) => "$" + Math.round(n).toLocaleString("es-CO");

// Precios con opción mensual o anual (2 meses gratis).
export default function Precios({
  titulo,
  planes,
  whatsapp,
  mensajePrueba,
}: {
  titulo: string;
  planes: Plan[];
  whatsapp: string;
  mensajePrueba: string;
}) {
  const [anual, setAnual] = useState(false);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-[clamp(1.7em,3.5vw,2.3em)] font-bold">{titulo}</h2>
        <div className="flex gap-1.5">
          {[
            { valor: false, texto: "Mensual" },
            { valor: true, texto: "Anual · 2 meses gratis" },
          ].map((op) => (
            <button
              key={op.texto}
              type="button"
              onClick={() => setAnual(op.valor)}
              aria-pressed={anual === op.valor}
              className={`min-h-11 cursor-pointer whitespace-nowrap rounded-xl border px-4 py-2.5 font-semibold ${
                anual === op.valor
                  ? "border-bosque bg-bosque text-white"
                  : "border-border bg-card text-foreground hover:bg-card2"
              }`}
            >
              {op.texto}
            </button>
          ))}
        </div>
      </div>
      <div className="grid items-stretch gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))]">
        {planes.map((p) => {
          const alto = !!p.destacado;
          const gratis = p.precio === 0;
          const precioMes = anual ? (p.precio * 10) / 12 : p.precio;
          const mensaje = gratis
            ? mensajePrueba
            : `Hola, quiero el plan ${p.nombre} de Vendora (${pesos(precioMes)}/mes, pago ${anual ? "anual" : "mensual"})`;
          const enlace = `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`;
          return (
            <div
              key={p.nombre}
              className={`flex flex-col rounded-[20px] border p-6 ${
                alto ? "border-bosque bg-bosque text-white" : "border-border bg-card"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-[1.4em] font-bold">{p.nombre}</h3>
                {alto && (
                  <span className="rounded-full bg-menta px-2.5 py-0.5 text-[0.82em] font-semibold text-[#12352B]">
                    {p.destacado}
                  </span>
                )}
              </div>
              <div className={alto ? "text-[#CFE3DA]" : "text-muted"}>{p.texto}</div>
              <div className="mt-4">
                <span className="font-display text-[2.3em] font-bold">{pesos(precioMes)}</span>
                <span className={alto ? "text-[#CFE3DA]" : "text-muted"}>{gratis ? " por 30 días" : " /mes"}</span>
              </div>
              <div className={`text-[0.9em] ${alto ? "text-[#CFE3DA]" : "text-muted"}`}>
                {gratis ? "Sin tarjeta" : anual ? "Pago anual" : "Pago mes a mes"}
              </div>
              {p.incluye.map((f) => (
                <div key={f} className="mt-2 flex gap-2">
                  <span aria-hidden="true">✓</span>
                  <span>{f}</span>
                </div>
              ))}
              <div className="min-h-6 flex-1" />
              <a
                href={enlace}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[52px] items-center justify-center rounded-2xl px-6 font-bold ${
                  alto ? "bg-menta text-[#12352B]" : "bg-acento text-sobre-acento hover:bg-acento2"
                }`}
              >
                {gratis ? "Probar gratis 30 días" : `Elegir ${p.nombre}`}
              </a>
            </div>
          );
        })}
      </div>
    </>
  );
}
