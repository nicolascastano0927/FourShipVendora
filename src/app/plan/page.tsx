import type { Metadata } from "next";
import "../vendora.css";
import BarraVendora from "@/components/BarraVendora";

export const metadata: Metadata = {
  title: "Vendora · Plan de negocio",
  description: "Cómo gana plata Vendora, hoja de ruta, metas, arquitectura, competencia y riesgos.",
};

const pesos = (n: number) => "$" + Math.round(n).toLocaleString("es-CO");

const resumen = [
  { k: "El problema", t: "Los negocios pierden clientes sin darse cuenta, venden en línea con el inventario desordenado y enviar les quita tiempo." },
  { k: "La solución", t: "Clientes agrupados solos, mensajes de WhatsApp en el momento justo, inventario conectado y guías de envío en un clic." },
  { k: "La promesa", t: "Vendemos resultados, no software: el panel muestra en pesos cuánto recuperó el negocio cada mes." },
  { k: "La regla", t: "Se construye para todos los nichos, pero se sale a vender a uno a la vez, empezando por mascotas y ropa o cosmética." },
];

const ingresos = [
  ["Mensualidad", "Planes Emprende, Negocio y Crece según funciones y tamaño", "$49.900 a $179.900 al mes ($499.000 a $1.799.000 al año)", "Mes 1"],
  ["Envíos", "Tarifa por volumen con agregadores y un margen pequeño por guía", "Por validar con agregadores", "Mes 3"],
  ["Mensajes masivos", "API oficial de WhatsApp cobrada al costo (unos US$0,0125 por mensaje de marketing en Colombia)", "Sin margen: es un servicio", "Mes 3"],
  ["Punto de venta y factura", "Sistema completo con factura electrónica de un proveedor autorizado", "Incluido en Pro", "Mes 8 a 18"],
  ["Crédito para inventario", "Comisión por cada crédito que otorga un aliado financiero con el historial de ventas", "Por negociar", "Año 2"],
];

const fases = [
  ["Semanas 1 a 6", "Servicio manual", "10 negocios de 2 nichos. Clientes y WhatsApp a mano. Cobrar desde el día uno.", "6 de 10 recuperan más de 3 veces lo que pagan; 5 renuevan."],
  ["Meses 2 a 4", "Automatizar", "Segmentos solos, campañas, panel de dinero recuperado y enlace de compra con pago y envío.", "50 negocios pagando y menos de 4 % de cancelaciones al mes."],
  ["Meses 4 a 8", "Venta en línea", "Inventario conectado con MercadoLibre primero, luego Shopify. Envíos con varias transportadoras.", "El costo de conseguir un cliente se recupera en menos de 4 meses."],
  ["Meses 8 a 18", "Sistema principal", "Punto de venta con factura electrónica. Abrir nichos nuevos con plantillas propias.", "300 negocios y unos 80 millones al mes."],
  ["Después", "Crédito y expansión", "Crédito para inventario con aliados. Perú o México con el mismo producto.", ""],
];

const metas: [string, string, number, number][] = [
  ["Mes 6", "50", 180000, 9],
  ["Mes 12", "120", 200000, 24],
  ["Mes 24", "400", 220000, 88],
  ["Mes 36", "1.000+", 300000, 300],
];

const capas = [
  { t: "1. Lo que ve el usuario", c: "cg", l: ["App web instalable en el celular", "Modo letra grande y botones de 48 px", "Funciona con internet lento: guarda la venta y la sube después"], n: "Next.js 16, React 19 y Tailwind 4, como el prototipo actual." },
  { t: "2. El núcleo", c: "cb", l: ["Base de datos Postgres, una cuenta por negocio", "Inicio de sesión con WorkOS: dueña y vendedoras", "Tareas programadas: segmentos, ciclos de recompra, campañas", "Cola de trabajos para sincronizar inventario sin errores"], n: "Desplegado en Vercel. Cada mensaje queda registrado para medir ventas atribuidas." },
  { t: "3. Conectores", c: "co", l: ["WhatsApp Cloud API · enlaces wa.me al inicio", "MercadoLibre · Shopify · Tiendanube", "Agregador de envíos · Mercado Envíos", "Wompi · Bold · Mercado Pago · Alegra · Siigo · Excel"], n: "Cada conector es un módulo aparte con la misma forma: conectar, sincronizar, desconectar." },
];

const competencia = [
  ["Alegra · Siigo", "Factura electrónica, contabilidad, punto de venta", "Traer clientes de vuelta; se conecta con ellos en lugar de reemplazarlos"],
  ["Bold · Wompi · Treinta", "Pagos, datáfonos, crédito a tenderos", "Clientes, mensajes y venta en línea; los pagos entran como conexión"],
  ["Shopify · Tiendanube", "Tienda en línea y punto de venta", "Recompra por WhatsApp y MercadoLibre en el mismo inventario, a precio de negocio pequeño"],
  ["Treble · Mercately · Leadsales · Kommo", "Marketing y ventas por WhatsApp", "Ciclos de recompra por producto, inventario y envíos en el mismo lugar"],
];

const riesgos = [
  ["No ven resultados", "Menos de 3 veces lo que pagan", "Medir cada venta atribuida y ajustar mensajes por nicho"],
  ["Dejan de usarlo", "Más de 7 % de cancelaciones al mes", "Acompañamiento en persona y tareas diarias de un minuto"],
  ["Bloquean el WhatsApp", "Reportes de spam", "Solo clientes con autorización y API oficial al crecer"],
  ["Datos personales", "Quejas o requerimientos de la SIC", "Autorización por cliente (Ley 1581) y nunca vender datos"],
  ["Se acaba la caja", "Menos de 6 meses de caja", "Cobrar desde el mes 1 y convocatorias públicas"],
];

export default function PaginaPlan() {
  return (
    <div className="vd flex min-h-screen flex-col">
      <BarraVendora actual="plan" />
      <div className="wrap" style={{ paddingBlock: "2.5em 4em", display: "flex", flexDirection: "column", gap: "2.8em", width: "100%" }}>
        <div className="cols" style={{ alignItems: "flex-end" }}>
          <div style={{ flex: "2 1 520px" }}>
            <div className="k">Plan de negocio · diciembre 2026</div>
            <h1 className="lh1" style={{ fontSize: "clamp(2.1em,4.5vw,3.2em)" }}>
              Vendora: el sistema que hace que los clientes vuelvan a comprar
            </h1>
            <p className="mut" style={{ fontSize: "1.12em", margin: 0 }}>
              Recuperar clientes por WhatsApp, vender en MercadoLibre y Shopify con un solo inventario y enviar a domicilio, desde un solo lugar. Para cualquier negocio con productos y clientes que repiten.
            </p>
          </div>
          <div className="card dark" style={{ flex: "1 1 300px", borderColor: "transparent" }}>
            <div style={{ color: "#B9D6CA", fontWeight: 600 }}>Veredicto</div>
            <div className="h" style={{ fontSize: "1.35em", fontWeight: 700, margin: ".3em 0" }}>
              Buena idea, riesgo controlado
            </div>
            <div className="mut">Se prueba en 6 semanas con 10 negocios. Se sigue solo si 6 de 10 recuperan más de 3 veces lo que pagan y 5 renuevan.</div>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(250px,100%),1fr))" }}>
          {resumen.map((r) => (
            <div className="card" key={r.k}>
              <div className="k">{r.k}</div>
              <p style={{ margin: ".5em 0 0" }}>{r.t}</p>
            </div>
          ))}
        </div>

        <section>
          <div className="k">Cómo gana plata</div>
          <h2 className="h2">Fuentes de ingreso</h2>
          <div className="scroll">
            <table style={{ minWidth: 720 }}>
              <thead>
                <tr>
                  <th style={{ width: "20%" }}>Fuente</th>
                  <th style={{ width: "40%" }}>Cómo funciona</th>
                  <th style={{ width: "22%" }}>Precio o supuesto</th>
                  <th style={{ width: "18%" }}>Desde</th>
                </tr>
              </thead>
              <tbody>
                {ingresos.map((f) => (
                  <tr key={f[0]}>
                    <th scope="row">{f[0]}</th>
                    <td>{f[1]}</td>
                    <td>{f[2]}</td>
                    <td>{f[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div className="k">Hoja de ruta</div>
          <h2 className="h2">Cinco fases, cada una con su filtro</h2>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(210px,100%),1fr))" }}>
            {fases.map((p) => (
              <div className="card step" key={p[0]}>
                <div className="h" style={{ fontWeight: 700, color: "var(--acc)" }}>
                  {p[0]}
                </div>
                <strong>{p[1]}</strong>
                <div className="mut">{p[2]}</div>
                {p[3] ? (
                  <div className="gate">
                    <strong>Filtro:</strong> {p[3]}
                  </div>
                ) : (
                  <div className="gate cg">Aquí se vuelve atractivo para inversionistas.</div>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="cols">
          <section>
            <div className="k">Metas de referencia</div>
            <h2 className="h2">Metas, no pronósticos</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: ".7em" }}>
              {metas.map((g) => (
                <div className="card" style={{ padding: ".9em 1.1em" }} key={g[0]}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <strong>
                      {g[0]} · {g[1]} negocios
                    </strong>
                    <span className="h" style={{ fontWeight: 700, fontSize: "1.2em" }}>
                      ~{g[3]} M al mes
                    </span>
                  </div>
                  <div className="bar" style={{ height: 12 }}>
                    <i style={{ height: 12, width: `${Math.max(3, g[3] / 3)}%` }} />
                  </div>
                  <div className="note" style={{ marginTop: ".35em" }}>
                    ~{pesos(g[2])} por negocio
                  </div>
                </div>
              ))}
            </div>
            <div className="note" style={{ marginTop: ".8em" }}>
              Barras proporcionales al ingreso mensual. Cambio aproximado de 4.000 COP por dólar.
            </div>
          </section>
          <section>
            <div className="k">Escenarios</div>
            <h2 className="h2">¿Cuánta plata se puede ganar?</h2>
            <div className="card" style={{ display: "flex", flexDirection: "column", gap: ".7em" }}>
              <div>
                <strong>No funciona:</strong> se sabe en 6 semanas y se pierde poco.
              </div>
              <div>
                <strong>Negocio pequeño y sano:</strong> 150 a 300 clientes, 25 a 60 millones al mes. El más probable si se ejecuta bien.
              </div>
              <div>
                <strong>Buen negocio:</strong> 400 a 1.000 clientes, 90 a 300 millones al mes. Necesita buen equipo comercial.
              </div>
              <div>
                <strong>Empresa grande:</strong> varios nichos, crédito y otros países. Poco probable, pero existe.
              </div>
            </div>
          </section>
        </div>

        <section>
          <div className="k">Arquitectura técnica</div>
          <h2 className="h2">Cómo se construye y se conecta todo</h2>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(290px,100%),1fr))" }}>
            {capas.map((c) => (
              <div className="card" style={{ display: "flex", flexDirection: "column", gap: ".55em" }} key={c.t}>
                <h3 style={{ margin: 0 }}>{c.t}</h3>
                {c.l.map((x) => (
                  <div className={`layer ${c.c}`} key={x}>
                    {x}
                  </div>
                ))}
                <div className="note">{c.n}</div>
              </div>
            ))}
          </div>
          <div className="card" style={{ background: "var(--card2)", marginTop: "1em" }}>
            <strong>Decisión clave:</strong> los conectores se construyen uno a la vez, en el orden en que los piden los clientes. Al inicio WhatsApp se usa con enlaces gratuitos y la API oficial llega cuando haya volumen, para no arriesgar que bloqueen el número.
          </div>
        </section>

        <section>
          <div className="k">Competencia</div>
          <h2 className="h2">Dónde gana Vendora</h2>
          <div className="scroll">
            <table style={{ minWidth: 720 }}>
              <thead>
                <tr>
                  <th style={{ width: "24%" }}>Competidor</th>
                  <th style={{ width: "38%" }}>Qué hace bien</th>
                  <th style={{ width: "38%" }}>Dónde gana Vendora</th>
                </tr>
              </thead>
              <tbody>
                {competencia.map((c) => (
                  <tr key={c[0]}>
                    <th scope="row">{c[0]}</th>
                    <td>{c[1]}</td>
                    <td>{c[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="cols">
          <section style={{ flex: "2 1 520px" }}>
            <div className="k">Riesgos</div>
            <h2 className="h2">Qué puede salir mal y cómo se cubre</h2>
            <div className="scroll">
              <table style={{ minWidth: 580 }}>
                <thead>
                  <tr>
                    <th style={{ width: "30%" }}>Riesgo</th>
                    <th style={{ width: "30%" }}>Señal de alerta</th>
                    <th style={{ width: "40%" }}>Cómo se cubre</th>
                  </tr>
                </thead>
                <tbody>
                  {riesgos.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row">{r[0]}</th>
                      <td>{r[1]}</td>
                      <td>{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section style={{ flex: "1 1 320px" }}>
            <div className="k">Lo que no haremos</div>
            <h2 className="h2">Fuera del plan</h2>
            <div className="card" style={{ display: "flex", flexDirection: "column", gap: ".7em" }}>
              <div>
                <strong>Marketplace de proveedores:</strong> Frubana y Merqueo cerraron tras levantar más de US$270 millones.
              </div>
              <div>
                <strong>Procesar pagos:</strong> comisiones a la baja y competencia fuerte.
              </div>
              <div>
                <strong>Tiendas de barrio:</strong> no repiten por WhatsApp y no pueden pagar.
              </div>
              <div>
                <strong>Buscar inversión antes de 50 clientes pagando.</strong>
              </div>
            </div>
          </section>
        </div>

        <section className="card dark" style={{ borderColor: "transparent", padding: "2em" }}>
          <div className="cols">
            <div style={{ flex: "1 1 280px" }}>
              <div style={{ color: "#CDEBDD", fontWeight: 700 }}>Próximas 6 semanas</div>
              <h2 style={{ fontSize: "1.9em", margin: ".3em 0 0" }}>Lo que hay que hacer ya</h2>
            </div>
            <ol style={{ flex: "2 1 480px", margin: 0, paddingLeft: "1.3em", display: "flex", flexDirection: "column", gap: ".5em", color: "#EAF6F0", listStyle: "decimal" }}>
              <li>Publicar la demo y la página de venta.</li>
              <li>Visitar 50 a 80 negocios de mascotas y de ropa o cosmética en una zona con muchos negocios juntos.</li>
              <li>Cerrar 10 pilotos pagados a $150.000.</li>
              <li>Cargar sus clientes, enviar los mensajes a mano y medir cada venta recuperada.</li>
              <li>Semana 6: decidir con el filtro si se sigue, se ajusta el nicho o se para.</li>
            </ol>
          </div>
        </section>
      </div>
      <footer className="pie" style={{ marginTop: "auto" }}>
        <span>Vendora · Medellín y Bogotá, Colombia</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
