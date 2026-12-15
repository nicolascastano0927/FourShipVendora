import Link from "next/link";
import LetraGrande from "@/components/LetraGrande";

// Barra verde de arriba con el logo y las 3 pestañas, igual al prototipo.
const pestanas = [
  { href: "/app", texto: "La app", id: "app" },
  { href: "/", texto: "Página de venta", id: "pagina" },
  { href: "/plan", texto: "Plan de negocio", id: "plan" },
] as const;

export default function BarraVendora({ actual }: { actual: "app" | "pagina" | "plan" }) {
  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center gap-x-4 gap-y-2 bg-[#12352B] px-[clamp(0.8em,2vw,1.2em)] py-2.5 text-white">
      <Link href="/" className="mr-auto flex items-center gap-2 text-[1.2em] font-bold text-white">
        {/* Logo E1 de Vendora: dos trazos menta y uno blanco que sube */}
        <svg className="h-8 w-8 flex-none" viewBox="8 4 104 112" aria-hidden="true">
          <g fill="none" strokeWidth="11" strokeLinecap="round">
            <path stroke="#7FD3B0" d="M20 26L54 88M40 18L62 60" />
            <path stroke="#FFFFFF" d="M66 102L97 12" />
          </g>
        </svg>
        Vendora
      </Link>
      <nav className="flex flex-wrap gap-1" aria-label="Vistas">
        {pestanas.map((p) => (
          <Link
            key={p.id}
            href={p.href}
            aria-current={actual === p.id ? "page" : undefined}
            className={`min-h-11 rounded-[10px] px-3.5 py-2.5 font-semibold ${
              actual === p.id ? "bg-[#E3F1EB] text-[#12352B]" : "text-[#DCEBE4] hover:bg-[#1B4A3C]"
            }`}
          >
            {p.texto}
          </Link>
        ))}
      </nav>
      <LetraGrande />
    </header>
  );
}
