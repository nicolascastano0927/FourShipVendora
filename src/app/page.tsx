import { producto } from "@/content/producto";
import LetraGrande from "@/components/LetraGrande";
import Nichos from "@/components/Nichos";
import Precios from "@/components/Precios";

const envoltura = "mx-auto w-full max-w-[1240px] px-[clamp(1em,3vw,1.5em)]";
const seccion = "py-[clamp(2.5em,6vw,4.5em)]";
const etiqueta = "text-[0.85em] font-bold text-acento";
const titulo2 = "font-display mt-1 mb-4 text-[clamp(1.7em,3.5vw,2.3em)] font-bold";
const tarjeta = "rounded-2xl border border-border bg-card p-5";
const boton =
  "inline-flex min-h-[52px] items-center justify-center rounded-2xl bg-acento px-6 font-bold text-sobre-acento hover:bg-acento2";
const boton2 =
  "inline-flex min-h-[52px] items-center justify-center rounded-2xl border border-border bg-card px-6 font-bold text-foreground hover:bg-card2";

export default function Home() {
  const { portada, garantia, comoFunciona, paraQuien, conexiones, facil, precios, preguntas, cierre, pie, whatsapp } = producto;
  const enlacePrueba = `https://wa.me/${whatsapp.enlace}?text=${encodeURIComponent(whatsapp.mensajePrueba)}`;

  return (
    <div className="flex min-h-screen flex-col">
      {/* Barra de arriba */}
      <header className="sticky top-0 z-10 flex flex-wrap items-center gap-x-4 gap-y-2 bg-[#12352B] px-[clamp(0.8em,2vw,1.2em)] py-2.5 text-white">
        <a href="#" className="mr-auto flex items-center gap-2 text-[1.2em] font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-menta font-display font-bold text-[#12352B]">
            V
          </span>
          {producto.nombre}
        </a>
        <nav className="flex flex-wrap gap-1" aria-label="Secciones">
          <a href="#como-funciona" className="min-h-11 rounded-[10px] px-3.5 py-2.5 font-semibold text-[#DCEBE4] hover:bg-[#1B4A3C]">
            Cómo funciona
          </a>
          <a href="#precios" className="min-h-11 rounded-[10px] px-3.5 py-2.5 font-semibold text-[#DCEBE4] hover:bg-[#1B4A3C]">
            Precios
          </a>
        </nav>
        <LetraGrande />
      </header>

      <main className="flex-1">
        {/* Portada */}
        <section className={seccion}>
          <div className={`${envoltura} flex flex-wrap items-center gap-12`}>
            <div className="flex-[1_1_380px]">
              <div className={etiqueta}>{portada.etiqueta}</div>
              <h1 className="font-display mt-2 mb-5 text-[clamp(2.3em,5vw,3.6em)] font-bold">{portada.titulo}</h1>
              <p className="mb-6 max-w-[34em] text-[1.15em] text-muted">{portada.texto}</p>
              <div className="flex flex-wrap gap-3">
                <a href="#precios" className={boton}>
                  {portada.botonPrincipal}
                </a>
                <a href="#como-funciona" className={boton2}>
                  {portada.botonSecundario}
                </a>
              </div>
              <div className="mt-5 text-[0.95em] text-muted">{portada.confianza}</div>
            </div>
            <div className="flex flex-[1_1_380px] flex-col gap-4">
              <div className="rounded-[20px] bg-hero px-7 py-6 text-white">
                <div className="font-semibold text-[#CDEBDD]">{portada.tarjeta.titulo}</div>
                <div className="font-display text-[clamp(2.2em,5vw,3em)] font-bold">{portada.tarjeta.valor}</div>
                <div className="text-[#E3F3EC]">{portada.tarjeta.detalle}</div>
                <div className="mt-5 flex h-[90px] items-end gap-2" aria-hidden="true">
                  {portada.tarjeta.barras.map((h, i) => (
                    <i
                      key={i}
                      className="flex-1 rounded-md"
                      style={{
                        height: `${h}%`,
                        background: i === 4 ? "#7FD3B0" : i === 3 ? "#4FB08F" : "#2E8A6E",
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className={`${tarjeta} flex items-center gap-3`}>
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-acento text-[0.9em] font-bold text-sobre-acento">
                  WA
                </span>
                <div>
                  <strong>{portada.mensaje.texto}</strong>
                  <div className="text-[0.95em] text-muted">{portada.mensaje.detalle}</div>
                </div>
              </div>
              <div className="text-[0.85em] text-muted">Datos de ejemplo de una tienda ficticia.</div>
            </div>
          </div>
        </section>

        {/* Garantía */}
        <section className="bg-[#12352B] text-white">
          <div className={`${envoltura} flex flex-wrap justify-between gap-5 py-8`}>
            <div className="font-display flex-[1_1_420px] text-[1.45em] font-bold">{garantia.titulo}</div>
            <div className="flex-[1_1_280px] text-[#CFE3DA]">{garantia.texto}</div>
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className={`${seccion} scroll-mt-16`}>
          <div className={envoltura}>
            <div className={etiqueta}>{comoFunciona.etiqueta}</div>
            <h2 className={titulo2}>{comoFunciona.titulo}</h2>
            <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(13em,100%),1fr))]">
              {comoFunciona.pasos.map((p, i) => (
                <div key={p.titulo} className={tarjeta}>
                  <div className="font-display text-[2em] font-bold text-acento">{i + 1}</div>
                  <h3 className="font-display mt-1 mb-2 text-[1.25em] font-bold">{p.titulo}</h3>
                  <p className="text-muted">{p.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Para quién es */}
        <section className={`${seccion} border-y border-border bg-card`}>
          <div className={envoltura}>
            <div className={etiqueta}>{paraQuien.etiqueta}</div>
            <h2 className={titulo2}>{paraQuien.titulo}</h2>
            <p className="mb-5 max-w-[44em] text-muted">{paraQuien.texto}</p>
            <Nichos nichos={paraQuien.nichos} />
          </div>
        </section>

        {/* Conexiones */}
        <section className={seccion}>
          <div className={envoltura}>
            <div className={etiqueta}>{conexiones.etiqueta}</div>
            <h2 className={titulo2}>{conexiones.titulo}</h2>
            <p className="mb-6 max-w-[44em] text-muted">{conexiones.texto}</p>
            <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr))]">
              {conexiones.grupos.map((g) => (
                <div key={g.titulo} className={tarjeta}>
                  <h3 className="font-display mb-2 text-[1.15em] font-bold">{g.titulo}</h3>
                  <div className="text-muted">{g.texto}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fácil para todos */}
        <section className={`${seccion} bg-suave`}>
          <div className={`${envoltura} flex flex-wrap gap-10`}>
            <div className="flex-[1_1_320px]">
              <div className={etiqueta}>{facil.etiqueta}</div>
              <h2 className={titulo2}>{facil.titulo}</h2>
              <p>{facil.texto}</p>
            </div>
            <div className="grid flex-[2_1_500px] gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(13em,100%),1fr))]">
              {facil.puntos.map((p) => (
                <div key={p.titulo} className={tarjeta}>
                  <strong>{p.titulo}</strong>
                  <div className="mt-1 text-muted">{p.texto}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Precios */}
        <section id="precios" className={`${seccion} scroll-mt-16`}>
          <div className={envoltura}>
            <div className={etiqueta}>{precios.etiqueta}</div>
            <Precios
              titulo={precios.titulo}
              planes={precios.planes}
              whatsapp={whatsapp.enlace}
              mensajePrueba={whatsapp.mensajePrueba}
            />
            <p className="mt-6 font-semibold">{precios.pago}</p>
            <p className="mt-2 text-[0.95em] text-muted">{precios.nota}</p>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section className={`${seccion} border-t border-border bg-card`}>
          <div className={`${envoltura} flex flex-wrap gap-10`}>
            <div className="flex-[1_1_280px]">
              <div className={etiqueta}>{preguntas.etiqueta}</div>
              <h2 className={titulo2}>{preguntas.titulo}</h2>
            </div>
            <div className="flex flex-[2_1_500px] flex-col gap-5">
              {preguntas.lista.map((p) => (
                <div key={p.pregunta}>
                  <strong>{p.pregunta}</strong>
                  <div className="mt-1 text-muted">{p.respuesta}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Cierre y pie de página */}
      <footer id="empezar" className="bg-[#12352B] text-white">
        <div className={`${envoltura} flex flex-col items-center gap-4 py-14 text-center`}>
          <h2 className="font-display max-w-[22em] text-[clamp(1.9em,4vw,2.8em)] font-bold">{cierre.titulo}</h2>
          <div className="max-w-[36em] text-[#CFE3DA]">{cierre.texto}</div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={enlacePrueba}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center rounded-2xl bg-menta px-6 font-bold text-[#12352B]"
            >
              {cierre.boton}
            </a>
          </div>
        </div>
        <div
          className={`${envoltura} flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-[#2F6352] py-5 text-[0.9em] text-[#B9D6CA]`}
        >
          <span>{pie.lugar}</span>
          <span>{pie.enlaces}</span>
          <span>Hecho en NEXT</span>
        </div>
      </footer>
    </div>
  );
}
