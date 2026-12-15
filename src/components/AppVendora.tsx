"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import * as E from "@/content/ejemplo";

// La app de Vendora con sus 8 pantallas, igual al prototipo. Todo con datos de ejemplo.

const pesos = (n: number) => "$" + Math.round(n).toLocaleString("es-CO");
const ids = E.pantallas.map((p) => p.id) as readonly string[];

// La pantalla actual vive en la dirección (/app#clientes) para poder volver con "atrás".
function suscribirHash(avisar: () => void) {
  window.addEventListener("hashchange", avisar);
  return () => window.removeEventListener("hashchange", avisar);
}
function leerHash(): E.PantallaId {
  const h = window.location.hash.slice(1);
  return (ids.includes(h) ? h : "inicio") as E.PantallaId;
}

function Barras({ datos }: { datos: { texto: string; barra: number; valor: string; color?: string }[] }) {
  return (
    <>
      {datos.map((d) => (
        <div className="hb" key={d.texto}>
          <span>{d.texto}</span>
          <span className="t">
            <i style={{ width: `${d.barra}%`, background: d.color }} />
          </span>
          <b>{d.valor}</b>
        </div>
      ))}
    </>
  );
}

function Fechas({ datos }: { datos: { mes: string; dia: number; titulo: string; cuando: string; nota: string }[] }) {
  return (
    <>
      {datos.map((f) => (
        <div className="cal" key={f.titulo}>
          <div className="d">
            <small>{f.mes}</small>
            {f.dia}
          </div>
          <div>
            <strong>{f.titulo}</strong> <span className="note">{f.cuando}</span>
            <div className="note">{f.nota}</div>
          </div>
        </div>
      ))}
    </>
  );
}

type Kpi = { titulo: string; valor: string; detalle?: string; barra?: number; bueno?: boolean };
function Kpis({ datos }: { datos: Kpi[] }) {
  return (
    <div className="grid">
      {datos.map((k) => (
        <div className="card kpi" key={k.titulo}>
          <div className="mut">{k.titulo}</div>
          <div className="v">{k.valor}</div>
          {k.detalle && (
            <div className={k.bueno ? "" : "mut"} style={{ fontSize: ".9em", ...(k.bueno ? { color: "var(--gI)", fontWeight: 600 } : {}) }}>
              {k.detalle}
            </div>
          )}
          {k.barra !== undefined && (
            <div className="bar">
              <i style={{ width: `${k.barra}%` }} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const chipGrupo: Record<string, string> = { VIP: "cp", Frecuente: "cg", Nuevo: "cb", "En riesgo": "co", Perdido: "cn" };

export default function AppVendora() {
  const actual = useSyncExternalStore(suscribirHash, leerHash, () => "inicio" as E.PantallaId);
  const pantalla = E.pantallas.find((p) => p.id === actual)!;

  // Estado de cada pantalla
  const [grupo, setGrupo] = useState("Todos");
  const [elegido, setElegido] = useState<number | null>(null);
  const [enviados, setEnviados] = useState<Record<number, boolean>>({});
  const [nicho, setNicho] = useState("ropa");
  const [programados, setProgramados] = useState<Record<string, boolean>>({});
  const [carrito, setCarrito] = useState<number[]>([]);
  const [pago, setPago] = useState("Tarjeta");
  const [ventaOk, setVentaOk] = useState("");
  const [transportadora, setTransportadora] = useState("inter");
  const [guia, setGuia] = useState("");
  const [conexiones, setConexiones] = useState(E.conexionesIniciales);

  function ir(id: string, conGrupo?: string) {
    if (conGrupo) setGrupo(conGrupo);
    if (id === "venta") setVentaOk("");
    window.location.assign("#" + id);
    window.scrollTo(0, 0);
  }

  const total = carrito.reduce((a, i) => a + E.productosVenta[i].precio, 0);

  function guardarVenta(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const nombre = (form.elements.namedItem("vname") as HTMLInputElement).value.trim() || "El cliente";
    setVentaOk(
      nombre +
        (total ? ` compró ${pesos(total)} con ${pago.toLowerCase()}.` : " quedó registrado.") +
        " El inventario se descontó también en MercadoLibre y Shopify, y quedó en tu lista de clientes.",
    );
    setCarrito([]);
    form.reset();
  }

  const listaClientes = E.clientes.map((c, i) => ({ c, i })).filter(({ c }) => grupo === "Todos" || c.grupo === grupo);
  const datosNicho = E.nichos.find((n) => n.id === nicho)!;
  const maxDia = Math.max(...E.ventas30);
  const max6 = Math.max(...E.ganancia6Meses.map((p) => Math.abs(p.valor)));
  let conectadas = 0;
  let totalConexiones = 0;

  return (
    <div className="app">
      <nav className="side" aria-label="Menú de la app">
        <div className="mut" style={{ color: "#B9D6CA", fontSize: ".85em", padding: ".2em .85em .6em" }}>
          {E.negocio.nombre} · {E.negocio.ciudad}
        </div>
        <div className="navlist">
          {E.pantallas.map((p) => (
            <button key={p.id} className="nav" aria-current={actual === p.id ? "page" : undefined} onClick={() => ir(p.id)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={p.icono} />
              </svg>
              <span>{p.menu}</span>
              {E.avisosMenu[p.id] && <span className="badge">{E.avisosMenu[p.id]}</span>}
            </button>
          ))}
        </div>
        <div className="plan">
          <div style={{ color: "#B9D6CA", fontSize: ".85em" }}>Tu plan</div>
          <b style={{ color: "#fff" }}>{E.negocio.plan}</b>
          <div>{E.negocio.planNota}</div>
        </div>
      </nav>

      <main className="main">
        <div className="row">
          <div style={{ flex: "1 1 260px" }}>
            <h1 style={{ margin: 0, fontSize: "1.75em" }}>{pantalla.titulo}</h1>
            <div className="mut">{pantalla.sub}</div>
          </div>
          <button className="btn2">Ayuda por WhatsApp</button>
          <button className="btn" onClick={() => ir("venta")}>
            + Registrar venta
          </button>
        </div>
        <div className="note">Datos de ejemplo de una tienda ficticia.</div>

        {/* ---------- INICIO ---------- */}
        {actual === "inicio" && (
          <section className="stack">
            <div className="hero">
              <div style={{ flex: "1 1 300px" }}>
                <div style={{ color: "#CDEBDD", fontWeight: 600 }}>Dinero recuperado este mes</div>
                <div className="big">{E.recuperado.valor}</div>
                <div style={{ color: "#E3F3EC" }}>
                  {E.recuperado.clientes} clientes volvieron a comprar gracias a tus mensajes. Tu plan cuesta {E.recuperado.plan}.
                </div>
              </div>
              <div className="row">
                {[
                  ["Mensajes enviados", E.recuperado.enviados],
                  ["Respondieron", E.recuperado.respondieron],
                  ["Compraron", E.recuperado.compraron],
                ].map(([t, v]) => (
                  <div className="mini" key={t}>
                    <span style={{ fontSize: ".8em", color: "#CDEBDD" }}>{t}</span>
                    <b>{v}</b>
                  </div>
                ))}
              </div>
            </div>
            <Kpis datos={E.kpisInicio} />
            <div className="card" style={{ padding: "1.4em" }}>
              <h2 style={{ margin: "0 0 .2em", fontSize: "1.3em" }}>Lo que te recomendamos hacer hoy</h2>
              <div className="mut" style={{ marginBottom: ".9em" }}>
                Cada tarea toma menos de un minuto.
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: ".7em" }}>
                {E.tareasHoy.map((t) => (
                  <div className={`todo ${t.color}`} key={t.fuerte}>
                    <div>
                      <strong>{t.fuerte}</strong> {t.texto}
                    </div>
                    <button className={t.principal ? "btn" : "btn2"} onClick={() => ir(t.ir, "grupo" in t ? t.grupo : undefined)}>
                      {t.boton}
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="row" style={{ alignItems: "stretch", gap: "1.2em" }}>
              <div className="card" style={{ flex: "2 1 460px" }}>
                <h2 style={{ margin: "0 0 1em", fontSize: "1.1em" }}>Ventas de los últimos 30 días</h2>
                <div className="bars">
                  {E.ventas30.map((v, i) => (
                    <i
                      key={i}
                      className={i === E.ventas30.length - 1 ? "today" : ""}
                      style={{ height: `${v ? Math.max(2, (v / maxDia) * 100) : 0}%` }}
                      title={pesos(v * 10000)}
                    />
                  ))}
                </div>
                <div className="row note" style={{ justifyContent: "space-between", marginTop: ".4em" }}>
                  <span>16 de nov</span>
                  <span>1 de dic</span>
                  <span>15 de dic</span>
                </div>
              </div>
              <div className="card" style={{ flex: "1 1 280px" }}>
                <h2 style={{ margin: "0 0 .4em", fontSize: "1.1em" }}>Meta del mes</h2>
                <div className="h" style={{ fontSize: "2em", fontWeight: 700 }}>
                  {E.meta.porcentaje} %
                </div>
                <div className="mut" style={{ marginBottom: ".6em" }}>
                  {E.meta.texto}
                </div>
                <div className="bar">
                  <i style={{ width: `${E.meta.porcentaje}%` }} />
                </div>
                <div className="note" style={{ marginTop: ".7em" }}>
                  A este ritmo cierras el mes en <strong style={{ color: "var(--ink)" }}>{E.meta.proyeccion}</strong>; te faltarían {E.meta.falta}.
                </div>
              </div>
            </div>
            <div className="row" style={{ alignItems: "stretch", gap: "1.2em" }}>
              <div className="card" style={{ flex: "2 1 460px" }}>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <h2 style={{ margin: 0, fontSize: "1.1em" }}>Clientes que se están yendo</h2>
                  <button className="btn2" onClick={() => ir("clientes", "En riesgo")}>
                    Ver todos
                  </button>
                </div>
                <div className="note" style={{ margin: ".3em 0 .4em" }}>
                  Ordenados por lo que han gastado. Escríbeles antes de perderlos.
                </div>
                {E.seEstanYendo.map((c) => (
                  <div className="gl" key={c.nombre}>
                    <div>
                      <strong>{c.nombre}</strong>
                      <div className="note">
                        Última compra hace {c.dias} días · solía venir cada {c.cada} días · le gusta {c.gusta}
                      </div>
                    </div>
                    <div className="row" style={{ gap: ".7em" }}>
                      <span>{pesos(c.gastado)}</span>
                      <button className="btn2" style={{ color: "var(--gI)" }} onClick={() => ir("clientes", "En riesgo")}>
                        Escribir por WhatsApp
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="card" style={{ flex: "1 1 280px" }}>
                <h2 style={{ margin: "0 0 .6em", fontSize: "1.1em" }}>Tus clientes hoy</h2>
                {E.gruposHoy.map((g) => (
                  <div className="li" key={g.grupo}>
                    <span className={`chip ${g.chip}`}>{g.grupo}</span>
                    <span>{g.cantidad}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="row" style={{ alignItems: "stretch", gap: "1.2em" }}>
              <div className="card" style={{ flex: "1 1 380px" }}>
                <h2 style={{ margin: "0 0 .4em", fontSize: "1.1em" }}>Lo más vendido (30 días)</h2>
                {E.masVendido.map((p) => (
                  <div className="gl" key={p.nombre}>
                    <div style={{ flex: "1 1 200px" }}>
                      <strong>{p.nombre}</strong>
                      <div className="note">
                        {p.unidades} unidades · quedan {p.quedan}
                        {p.reponer && (
                          <>
                            {" · "}
                            <span className="neg" style={{ fontWeight: 700 }}>
                              reponer
                            </span>
                          </>
                        )}
                      </div>
                      <div className="bar">
                        <i style={{ width: `${p.barra}%`, background: p.reponer ? "#E8833A" : undefined }} />
                      </div>
                    </div>
                    <span>$ {p.total.toLocaleString("es-CO")}</span>
                  </div>
                ))}
                <div className="note" style={{ marginTop: ".5em" }}>
                  Barras según lo vendido en pesos. Naranja: hay que reponer.
                </div>
              </div>
              <div className="card" style={{ flex: "1 1 380px" }}>
                <h2 style={{ margin: "0 0 .4em", fontSize: "1.1em" }}>Calendario de ventas</h2>
                <Fechas datos={E.calendario} />
              </div>
            </div>
          </section>
        )}

        {/* ---------- REGISTRAR VENTA ---------- */}
        {actual === "venta" && (
          <section className="row" style={{ alignItems: "flex-start", gap: "1.2em" }}>
            <form className="card" onSubmit={guardarVenta} style={{ flex: "2 1 420px", display: "flex", flexDirection: "column", gap: "1.1em", padding: "1.5em" }}>
              <div>
                <h3 style={{ margin: 0, fontSize: "1.1em" }}>1. ¿Quién compra?</h3>
                <div className="row" style={{ marginTop: ".5em", alignItems: "flex-start" }}>
                  <label style={{ flex: "1 1 200px" }}>
                    <span className="mut" style={{ fontSize: ".9em" }}>Celular del cliente</span>
                    <input className="in" name="vtel" type="tel" inputMode="tel" placeholder="300 123 4567" />
                  </label>
                  <label style={{ flex: "1 1 200px" }}>
                    <span className="mut" style={{ fontSize: ".9em" }}>Nombre</span>
                    <input className="in" name="vname" type="text" placeholder="Camila Restrepo" />
                  </label>
                </div>
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: "1.1em" }}>2. ¿Qué lleva?</h3>
                <div className="row" style={{ marginTop: ".5em" }}>
                  {E.productosVenta.map((p, i) => (
                    <button type="button" className="btn2" key={p.nombre} onClick={() => setCarrito([...carrito, i])}>
                      + {p.nombre} · {pesos(p.precio)}
                    </button>
                  ))}
                  <button type="button" className="btn2" onClick={() => setCarrito([])}>
                    Vaciar
                  </button>
                </div>
                <div className="mut" style={{ marginTop: ".5em" }}>
                  {carrito.length ? carrito.map((i) => E.productosVenta[i].nombre).join(", ") + " · Total " + pesos(total) : "Toca un producto para agregarlo."}
                </div>
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: "1.1em" }}>3. ¿Cómo paga?</h3>
                <div className="row" style={{ marginTop: ".5em" }}>
                  {E.formasDePago.map((f) => (
                    <button type="button" className="btn2" key={f} aria-pressed={pago === f} onClick={() => setPago(f)}>
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <label style={{ display: "flex", gap: ".7em", alignItems: "flex-start", background: "var(--card2)", borderRadius: 12, padding: ".9em" }}>
                <input type="checkbox" defaultChecked style={{ width: 22, height: 22, marginTop: 2, flex: "none" }} />
                <span>El cliente autoriza que le escribamos por WhatsApp con novedades y promociones (Ley 1581 de datos personales).</span>
              </label>
              <div className="row">
                <button className="btn" type="submit" style={{ fontSize: "1.08em", padding: ".85em 1.5em" }}>
                  Guardar venta{total ? " · " + pesos(total) : ""}
                </button>
                <button className="btn2" type="button">
                  Emitir factura electrónica
                </button>
              </div>
            </form>
            <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "1em" }}>
              {ventaOk && (
                <div className="card cg" style={{ borderColor: "transparent" }}>
                  <h3 style={{ margin: 0, fontSize: "1.2em" }}>Venta guardada</h3>
                  <div style={{ marginTop: ".4em" }}>{ventaOk}</div>
                </div>
              )}
              <div className="card">
                <strong>Así de fácil</strong>
                <div className="mut" style={{ marginTop: ".3em" }}>
                  Tres pasos, botones grandes y sin palabras técnicas. Funciona desde el celular y se instala como una app.
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ---------- CLIENTES ---------- */}
        {actual === "clientes" && (
          <section className="stack" style={{ gap: "1em" }}>
            <Kpis datos={E.kpisClientes} />
            <div className="row" style={{ alignItems: "stretch", gap: "1.2em" }}>
              <div className="card" style={{ flex: "2 1 420px" }}>
                <h2 style={{ margin: 0, fontSize: "1.1em" }}>Cómo están repartidos tus clientes</h2>
                <div className="seg" aria-hidden="true">
                  {E.gruposHoy.map((g) => (
                    <i key={g.grupo} style={{ width: `${(g.cantidad / 140) * 100}%`, background: g.color }} />
                  ))}
                </div>
                <div className="leg">
                  {E.gruposHoy.map((g) => (
                    <span key={g.grupo} style={{ ["--c" as string]: g.color }}>
                      {g.grupo} {g.cantidad}
                    </span>
                  ))}
                </div>
              </div>
              <div className="card" style={{ flex: "1 1 300px" }}>
                <h2 style={{ margin: "0 0 .4em", fontSize: "1.1em" }}>Clientes nuevos por mes</h2>
                <Barras datos={E.clientesNuevosPorMes.map((m) => ({ texto: m.mes, barra: m.barra, valor: String(m.cantidad) }))} />
              </div>
            </div>
            <div className="row" style={{ gap: ".5em" }}>
              {["Todos", "VIP", "Frecuente", "Nuevo", "En riesgo", "Perdido"].map((g) => (
                <button key={g} className="btn2" aria-pressed={grupo === g} onClick={() => setGrupo(g)}>
                  {g} · {g === "Todos" ? E.clientes.length : E.clientes.filter((c) => c.grupo === g).length}
                </button>
              ))}
            </div>
            <div className="row" style={{ alignItems: "flex-start", gap: "1.2em" }}>
              <div className="scroll" style={{ flex: "2 1 520px" }}>
                <table style={{ minWidth: 640 }}>
                  <thead>
                    <tr>
                      <th style={{ width: "26%" }}>Cliente</th>
                      <th style={{ width: "14%" }}>Grupo</th>
                      <th style={{ width: "16%" }}>Última compra</th>
                      <th style={{ width: "16%" }}>Ha comprado</th>
                      <th style={{ width: "14%" }}>Le gusta</th>
                      <th style={{ width: "14%" }}>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {listaClientes.map(({ c, i }) => (
                      <tr key={c.nombre}>
                        <td>
                          <div style={{ fontWeight: 600 }}>{c.nombre}</div>
                          <div className="mut" style={{ fontSize: ".82em" }}>
                            {c.celular}
                          </div>
                        </td>
                        <td>
                          <span className={`chip ${chipGrupo[c.grupo]}`}>{c.grupo}</span>
                        </td>
                        <td>{c.ultimaCompra}</td>
                        <td>{pesos(c.gastado)}</td>
                        <td>{c.leGusta}</td>
                        <td>
                          <button className={enviados[i] ? "btn2" : "btn"} onClick={() => setElegido(i)}>
                            {enviados[i] ? "Enviado ✓" : "Escribir"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="card" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: ".8em" }}>
                {elegido === null ? (
                  <>
                    <h3 style={{ margin: 0, fontSize: "1.1em" }}>Escoge un cliente</h3>
                    <div className="mut">Toca “Escribir” y te dejamos el mensaje listo según lo que esa persona compra. Tú solo lo envías.</div>
                  </>
                ) : (
                  (() => {
                    const c = E.clientes[elegido];
                    const f = c.nombre.split(" ")[0];
                    const it = c.leGusta.toLowerCase();
                    const msg =
                      c.grupo === "VIP"
                        ? `Hola ${f}, como eres de nuestras clientas favoritas te mostramos primero lo nuevo en ${it}. Tienes 10 % de descuento esta semana.\n\nMíralo y pídelo con envío a tu casa: ${E.negocio.enlaceTienda}`
                        : `Hola ${f}, ¡te extrañamos en ${E.negocio.nombre}! Llegaron ${it} nuevos en tu talla.\n\nMíralos y pídelos con envío a tu casa: ${E.negocio.enlaceTienda}`;
                    return (
                      <>
                        <h3 style={{ margin: 0, fontSize: "1.15em" }}>Mensaje para {f}</h3>
                        <label className="mut" htmlFor="msgEdit" style={{ fontSize: ".85em" }}>
                          Puedes editarlo antes de enviarlo
                        </label>
                        <textarea key={elegido} id="msgEdit" className="in" rows={6} defaultValue={msg} style={{ resize: "vertical", background: "var(--g)", borderColor: "transparent" }} />
                        <div className="note">El enlace lleva a la tienda en línea con pago y envío a domicilio.</div>
                        <div className="row">
                          <button className="btn" onClick={() => setEnviados({ ...enviados, [elegido]: true })}>
                            {enviados[elegido] ? "Enviado ✓" : "Enviar por WhatsApp"}
                          </button>
                          <button className="btn2" onClick={() => setElegido(null)}>
                            Cerrar
                          </button>
                        </div>
                      </>
                    );
                  })()
                )}
              </div>
            </div>
          </section>
        )}

        {/* ---------- CUENTAS ---------- */}
        {actual === "cuentas" && (
          <section className="stack">
            <div className="row" style={{ alignItems: "stretch", gap: "1.2em" }}>
              <div className="card" style={{ flex: "2 1 460px", padding: "1.4em" }}>
                <h2 style={{ margin: "0 0 .6em", fontSize: "1.15em" }}>{E.estadoResultados.titulo}</h2>
                {E.estadoResultados.filas.map((f) => (
                  <div key={f.texto} className={`pl ${f.tipo === "sub" ? "sub" : "tot"}`}>
                    <span>{f.texto}</span>
                    <span className={f.tipo === "neg" ? "neg" : ""}>{f.valor}</span>
                  </div>
                ))}
                <div className="note" style={{ marginTop: ".8em" }}>
                  {E.estadoResultados.nota}
                </div>
              </div>
              <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "1.2em" }}>
                <div className="card">
                  <h2 style={{ margin: "0 0 .6em", fontSize: "1.05em" }}>Presupuesto: meta de ventas</h2>
                  <div className="mut" style={{ marginBottom: ".6em" }}>
                    {E.meta.texto}
                  </div>
                  <div className="ob">
                    <i style={{ width: `${E.meta.porcentaje}%` }} />
                  </div>
                  <div className="note" style={{ marginTop: ".7em" }}>
                    Para cubrir gastos fijos necesitas vender al menos <strong style={{ color: "var(--ink)" }}>$16,6 M</strong> al mes.
                  </div>
                </div>
                {[
                  { t: "Ventas por canal", d: E.ventasPorCanal },
                  { t: "Cómo te pagan", d: E.comoTePagan },
                ].map((b) => (
                  <div className="card" key={b.t}>
                    <h2 style={{ margin: "0 0 .5em", fontSize: "1.05em" }}>{b.t}</h2>
                    {b.d.map((x) => (
                      <div className="li" key={x.canal}>
                        <span>{x.canal}</span>
                        <span>
                          {x.valor}
                          <small>{x.pct}</small>
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="row" style={{ alignItems: "stretch", gap: "1.2em" }}>
              <div className="card" style={{ flex: "1 1 340px" }}>
                <h2 style={{ margin: "0 0 .5em", fontSize: "1.1em" }}>¿En qué se va la plata?</h2>
                <Barras datos={E.gastos.map((g) => ({ ...g, color: "#E8833A" }))} />
                <div className="note" style={{ marginTop: ".5em" }}>
                  Gastos fijos: $9,37 M al mes.
                </div>
              </div>
              <div className="card" style={{ flex: "1 1 340px" }}>
                <h2 style={{ margin: "0 0 .5em", fontSize: "1.1em" }}>Lo más vendido y su margen</h2>
                <Barras datos={E.margenProductos.map((m) => ({ texto: m.texto, barra: m.margen, valor: `${m.margen} %` }))} />
                <div className="note" style={{ marginTop: ".5em" }}>
                  Margen = lo que queda después de pagar la mercancía.
                </div>
              </div>
              <div className="card" style={{ flex: "1 1 300px" }}>
                <h2 style={{ margin: "0 0 .4em", fontSize: "1.1em" }}>Fechas que mueven la caja</h2>
                <Fechas datos={E.fechasCaja} />
              </div>
            </div>
            <div className="card" style={{ padding: "1.4em" }}>
              <h2 style={{ margin: "0 0 1em", fontSize: "1.15em" }}>Ganancia o pérdida de los últimos 6 meses</h2>
              <div className="pm">
                {E.ganancia6Meses.map((p) => {
                  const h = (Math.abs(p.valor) / max6) * 85;
                  const lbl = (p.valor < 0 ? "-" : "") + "$" + (Math.abs(p.valor) / 1e6).toLocaleString("es-CO", { maximumFractionDigits: 1 }) + " M";
                  return (
                    <div key={p.mes}>
                      <div className="up">
                        {p.valor >= 0 && (
                          <>
                            <span>{lbl}</span>
                            <i style={{ height: `${h}%` }} />
                          </>
                        )}
                      </div>
                      <div className="dn">
                        {p.valor < 0 && (
                          <>
                            <i style={{ height: `${h}%` }} />
                            <span className="neg">{lbl}</span>
                          </>
                        )}
                        <span className="mut" style={{ marginTop: "auto" }}>
                          {p.mes}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="note" style={{ marginTop: ".8em" }}>
                Diciembre va en curso. Valores de ejemplo para julio a noviembre.
              </div>
            </div>
          </section>
        )}

        {/* ---------- MENSAJES ---------- */}
        {actual === "mensajes" && (
          <section className="stack" style={{ gap: "1.1em" }}>
            <div className="card row" style={{ gap: ".5em" }}>
              <strong style={{ marginRight: ".4em" }}>Tipo de negocio:</strong>
              <span className="row" style={{ gap: ".5em" }}>
                {E.nichos.map((n) => (
                  <button key={n.id} className="btn2" aria-pressed={nicho === n.id} onClick={() => setNicho(n.id)}>
                    {n.nombre}
                  </button>
                ))}
              </span>
            </div>
            <div className="row" style={{ alignItems: "flex-start", gap: "1.2em" }}>
              <div style={{ flex: "2 1 420px", display: "flex", flexDirection: "column", gap: ".9em" }}>
                {datosNicho.campanas.map((c) => {
                  const clave = nicho + c.titulo;
                  return (
                    <div className="card row" key={clave}>
                      <div style={{ flex: "1 1 260px" }}>
                        <h3 style={{ margin: 0, fontSize: "1.1em" }}>{c.titulo}</h3>
                        <div className="mut">{c.texto}</div>
                        <div style={{ fontSize: ".88em", marginTop: ".35em" }}>
                          Le llega a <strong>{c.clientes} clientes</strong> · costo aprox. {pesos(c.clientes * 46)}
                        </div>
                      </div>
                      <button className={programados[clave] ? "btn2" : "btn"} onClick={() => setProgramados({ ...programados, [clave]: true })}>
                        {programados[clave] ? "Programado ✓" : "Programar envío"}
                      </button>
                    </div>
                  );
                })}
              </div>
              <div style={{ flex: "1 1 280px", display: "flex", justifyContent: "center" }}>
                <div className="phone">
                  <div className="screen">
                    <div style={{ fontWeight: 700, color: "light-dark(#12352B,#CFE3DA)", fontSize: ".92em", textAlign: "center" }}>{datosNicho.tienda} · WhatsApp</div>
                    <div className="bub">{datosNicho.mensaje}</div>
                    <div className="buy">Comprar y recibir en casa</div>
                    <div className="bub2">¡Sí! Me lo envían mañana</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="row" style={{ alignItems: "stretch", gap: "1.2em" }}>
              <div className="card" style={{ flex: "1 1 320px" }}>
                <h2 style={{ margin: "0 0 .5em", fontSize: "1.1em" }}>Del mensaje a la venta</h2>
                <Barras datos={E.embudoMensajes} />
                <div className="note" style={{ marginTop: ".5em" }}>
                  De cada 10 mensajes, 1 termina en una compra.
                </div>
              </div>
              <div className="card" style={{ flex: "1 1 320px" }}>
                <h2 style={{ margin: "0 0 .5em", fontSize: "1.1em" }}>Ventas logradas por mensaje</h2>
                <Barras datos={E.ventasPorMensaje} />
                <div className="note" style={{ marginTop: ".5em" }}>
                  Costo de los 212 mensajes: unos $9.800.
                </div>
              </div>
              <div className="card" style={{ flex: "1 1 320px" }}>
                <h2 style={{ margin: "0 0 .4em", fontSize: "1.1em" }}>Fechas para preparar mensajes</h2>
                <Fechas datos={E.fechasMensajes} />
              </div>
            </div>
            <h2 style={{ margin: ".3em 0 0", fontSize: "1.25em" }}>Resultados de mensajes anteriores</h2>
            <div className="scroll">
              <table style={{ minWidth: 620 }}>
                <thead>
                  <tr>
                    <th style={{ width: "34%" }}>Mensaje</th>
                    <th style={{ width: "14%" }}>Enviados</th>
                    <th style={{ width: "16%" }}>Respondieron</th>
                    <th style={{ width: "14%" }}>Compraron</th>
                    <th style={{ width: "22%" }}>Ventas logradas</th>
                  </tr>
                </thead>
                <tbody>
                  {E.resultadosMensajes.map((r) => (
                    <tr key={r.mensaje}>
                      <th scope="row">{r.mensaje}</th>
                      <td>{r.enviados}</td>
                      <td>{r.respondieron}</td>
                      <td>{r.compraron}</td>
                      <td style={{ fontWeight: 700, color: "var(--gI)" }}>{r.ventas}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th scope="row">Total</th>
                    <td>212</td>
                    <td>61</td>
                    <td>23</td>
                    <td style={{ color: "var(--gI)" }}>$1.840.000</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>
        )}

        {/* ---------- VENTAS EN LÍNEA ---------- */}
        {actual === "en-linea" && (
          <section className="stack" style={{ gap: "1.1em" }}>
            <div className="grid">
              {E.canalesEnLinea.map((c) => (
                <div className="card" key={c.nombre}>
                  <strong>{c.nombre}</strong>
                  <div className="mut" style={{ fontSize: ".9em" }}>
                    {c.texto}
                  </div>
                  <span className="chip cg" style={{ marginTop: ".6em" }}>
                    {c.estado}
                  </span>
                </div>
              ))}
            </div>
            <div className="card cb" style={{ borderColor: "transparent" }}>
              <strong>Un solo inventario para todo.</strong> Cuando vendes en la tienda, se descuenta en MercadoLibre y Shopify al instante. Este mes evitamos 4 ventas de productos que ya no tenías.
            </div>
            <div className="row" style={{ alignItems: "stretch", gap: "1.2em" }}>
              <div className="card" style={{ flex: "2 1 420px" }}>
                <h2 style={{ margin: "0 0 1em", fontSize: "1.1em" }}>Pedidos en línea por semana</h2>
                <div className="bars" aria-hidden="true">
                  {E.pedidosPorSemana.map((h, i) => (
                    <i key={i} className={i === E.pedidosPorSemana.length - 1 ? "today" : ""} style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="row note" style={{ justifyContent: "space-between", marginTop: ".4em" }}>
                  <span>Hace 8 semanas · 9 pedidos</span>
                  <span>Esta semana · 24 pedidos</span>
                </div>
              </div>
              <div className="card" style={{ flex: "1 1 300px" }}>
                <h2 style={{ margin: "0 0 .5em", fontSize: "1.1em" }}>Pedidos en línea por canal</h2>
                <Barras datos={E.pedidosPorCanal} />
                <div className="note" style={{ marginTop: ".5em" }}>
                  Ticket promedio en línea: $198.000.
                </div>
              </div>
            </div>
            <div className="card">
              <h2 style={{ margin: "0 0 .5em", fontSize: "1.1em" }}>Lo más vendido en línea (30 días)</h2>
              <Barras datos={E.masVendidoEnLinea} />
            </div>
            <div className="scroll">
              <table style={{ minWidth: 700 }}>
                <thead>
                  <tr>
                    <th style={{ width: "28%" }}>Producto</th>
                    <th style={{ width: "11%" }}>Total</th>
                    <th style={{ width: "11%" }}>Tienda</th>
                    <th style={{ width: "13%" }}>MercadoLibre</th>
                    <th style={{ width: "11%" }}>Shopify</th>
                    <th style={{ width: "12%" }}>Precio</th>
                    <th style={{ width: "14%" }}>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {E.inventario.map((p) => (
                    <tr key={p.producto}>
                      <th scope="row">{p.producto}</th>
                      <td>{p.total}</td>
                      <td>{p.tienda}</td>
                      <td>{p.meli}</td>
                      <td>{p.shopify}</td>
                      <td>{p.precio}</td>
                      <td>
                        <span className={`chip ${p.chip}`}>{p.estado}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="row">
              <button className="btn">Publicar productos nuevos</button>
              <button className="btn2">Cargar productos desde Excel</button>
              <button className="btn2">Comparar precios con la competencia</button>
            </div>
          </section>
        )}

        {/* ---------- ENVÍOS ---------- */}
        {actual === "envios" && (
          <section className="stack" style={{ gap: "1.1em" }}>
            <div className="card" style={{ display: "flex", flexDirection: "column", gap: ".9em" }}>
              <div className="row" style={{ alignItems: "baseline", gap: ".5em" }}>
                <h3 style={{ margin: 0, fontSize: "1.15em" }}>
                  Enviar pedido {E.pedidoEnvio.numero} · {E.pedidoEnvio.cliente}
                </h3>
                <span className="mut">{E.pedidoEnvio.ruta}</span>
              </div>
              <div className="note">Tarifas de ejemplo. En la versión real se cotizan en vivo con el agregador de envíos.</div>
              <div className="grid" style={{ gap: ".8em" }}>
                {E.transportadoras.map((t) => (
                  <button
                    key={t.id}
                    className="carrier"
                    aria-pressed={transportadora === t.id}
                    onClick={() => {
                      setTransportadora(t.id);
                      setGuia("");
                    }}
                  >
                    <strong>{t.nombre}</strong>
                    <b>{pesos(t.precio)}</b>
                    <span className="mut" style={{ fontSize: ".9em" }}>
                      Llega en {t.llega}
                    </span>
                    {t.nota && <span className="chip cg">{t.nota}</span>}
                  </button>
                ))}
              </div>
              <div className="row">
                <button
                  className="btn"
                  style={{ fontSize: "1.05em" }}
                  onClick={() =>
                    setGuia(`Guía creada con ${E.transportadoras.find((t) => t.id === transportadora)!.nombre}. Le avisamos a ${E.pedidoEnvio.cliente.split(" ")[0]} por WhatsApp.`)
                  }
                >
                  Crear guía e imprimir
                </button>
                <button className="btn2">Programar recogida en la tienda</button>
              </div>
              {guia && (
                <div className="cg" style={{ borderRadius: 14, padding: "1em 1.1em", display: "flex", flexDirection: "column", gap: ".6em" }}>
                  <strong>{guia}</strong>
                  <div className="row" style={{ gap: ".5em" }}>
                    <span className="chip" style={{ background: "var(--acc)", color: "var(--onacc)" }}>
                      Guía creada
                    </span>
                    <span aria-hidden="true">→</span>
                    <span className="chip cn">Recogido</span>
                    <span aria-hidden="true">→</span>
                    <span className="chip cn">En camino</span>
                    <span aria-hidden="true">→</span>
                    <span className="chip cn">Entregado</span>
                  </div>
                </div>
              )}
            </div>
            <Kpis datos={E.kpisEnvios} />
            <div className="card">
              <h2 style={{ margin: "0 0 .5em", fontSize: "1.1em" }}>Envíos por transportadora este mes</h2>
              <Barras datos={E.enviosPorTransportadora} />
            </div>
            <div className="scroll">
              <table style={{ minWidth: 640 }}>
                <thead>
                  <tr>
                    <th style={{ width: "14%" }}>Pedido</th>
                    <th style={{ width: "22%" }}>Cliente</th>
                    <th style={{ width: "16%" }}>Canal</th>
                    <th style={{ width: "20%" }}>Transportadora</th>
                    <th style={{ width: "28%" }}>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {E.enviosRecientes.map((e) => (
                    <tr key={e.pedido}>
                      <th scope="row">{e.pedido}</th>
                      <td>{e.cliente}</td>
                      <td>{e.canal}</td>
                      <td>{e.transportadora}</td>
                      <td>
                        <span className={`chip ${e.chip}`}>{e.estado}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ---------- CONEXIONES ---------- */}
        {actual === "conexiones" && (
          <section className="stack" style={{ gap: "1.1em" }}>
            {(() => {
              const grupos = E.gruposConexiones.map((g) => (
                <div key={g.titulo}>
                  <h2 style={{ margin: "0 0 .5em", fontSize: "1.1em" }}>{g.titulo}</h2>
                  <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(min(17em,100%),1fr))", gap: ".8em" }}>
                    {g.items.map((x) => {
                      const on = !!conexiones[x.id];
                      totalConexiones++;
                      if (on) conectadas++;
                      const pronto = "pronto" in x && x.pronto;
                      return (
                        <div className="card conn" key={x.id}>
                          <span className="ini" style={{ background: x.color }} aria-hidden="true">
                            {x.ini}
                          </span>
                          <div style={{ flex: "1 1 auto" }}>
                            <strong>{x.nombre}</strong>
                            <div className="mut" style={{ fontSize: ".85em" }}>
                              {x.texto}
                            </div>
                          </div>
                          <button className={on ? "btn2" : "btn"} aria-pressed={on} onClick={() => setConexiones({ ...conexiones, [x.id]: !on })}>
                            {pronto ? (on ? "Te avisaremos ✓" : "Avisarme") : on ? "Conectado ✓" : "Conectar"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ));
              return (
                <>
                  <div className="card" style={{ background: "var(--card2)" }}>
                    Conecta lo que ya usas. Cada conexión se activa con un botón y la puedes quitar cuando quieras.{" "}
                    <strong>
                      {conectadas} de {totalConexiones} conectadas.
                    </strong>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1.2em" }}>{grupos}</div>
                </>
              );
            })()}
          </section>
        )}
      </main>
    </div>
  );
}
