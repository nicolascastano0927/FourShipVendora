"use client";

import { useEffect, useSyncExternalStore } from "react";

// Botón "Letra grande": agranda todo el texto y lo recuerda en este celular.
const CLAVE = "vendora.letraGrande";
const EVENTO = "vendora-letra";

function suscribir(avisar: () => void) {
  window.addEventListener(EVENTO, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(EVENTO, avisar);
    window.removeEventListener("storage", avisar);
  };
}

const leer = () => localStorage.getItem(CLAVE) === "1";

export default function LetraGrande() {
  const activa = useSyncExternalStore(suscribir, leer, () => false);

  useEffect(() => {
    document.body.classList.toggle("letra-grande", activa);
  }, [activa]);

  function cambiar() {
    localStorage.setItem(CLAVE, activa ? "0" : "1");
    window.dispatchEvent(new Event(EVENTO));
  }

  return (
    <button
      type="button"
      onClick={cambiar}
      aria-pressed={activa}
      className="min-h-11 cursor-pointer rounded-[10px] border border-[#2F6352] bg-[#1B4A3C] px-3.5 py-2 font-semibold text-white"
    >
      Letra grande: {activa ? "sí" : "no"}
    </button>
  );
}
