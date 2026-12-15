import type { Metadata } from "next";
import "../vendora.css";
import BarraVendora from "@/components/BarraVendora";
import AppVendora from "@/components/AppVendora";

export const metadata: Metadata = {
  title: "Vendora · La app",
  description: "Ventas, clientes, cuentas, mensajes, ventas en línea, envíos y conexiones en un solo lugar.",
};

export default function PaginaApp() {
  return (
    <div className="vd flex min-h-screen flex-col">
      <BarraVendora actual="app" />
      <AppVendora />
      <footer className="pie">
        <span>Vendora · Medellín y Bogotá, Colombia</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
