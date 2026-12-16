// Los cálculos del negocio para la IA conectada por MCP.
// Usan exactamente las mismas reglas que la app (public/vendora.html: monthData, cliStats, pendientes
// y "Lo más vendido"), para que la IA diga los mismos números que el panel de Inicio.
// Las fechas se cuentan con la hora de Colombia (UTC−5, sin horario de verano), como las ve el dueño.
//
// Privacidad: aquí nunca salen celulares, correos, cédulas ni direcciones de los clientes,
// ni datos de los empleados, ni los contactos de los proveedores.

/* eslint-disable @typescript-eslint/no-explicit-any */
type Obj = Record<string, any>;
export type Datos = {
  cfg: Obj;
  productos: Obj[];
  clientes: Obj[];
  ventas: Obj[];
  egresos: Obj[];
  empleados: Obj[];
};

const DAY = 864e5;
const COMPRAS = "Mercancía y proveedores";
const PREST = 0.52; // estimado de prestaciones y seguridad social sobre el salario
const OFFSET = 5 * 3600e3; // Colombia: UTC−5
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

const arr = (x: unknown): Obj[] => (Array.isArray(x) ? x.filter((v) => v && typeof v === "object") : []);
const num = (x: unknown) => (Number.isFinite(+(x as number)) ? +(x as number) : 0);
const txt = (x: unknown) => (x == null ? "" : String(x)).trim();

// Igual que normalize() en la app: si faltan partes, quedan vacías.
export function normalizar(d: unknown): Datos {
  const o: Obj = d && typeof d === "object" ? (d as Obj) : {};
  const cfg: Obj = o.cfg && typeof o.cfg === "object" ? { ...o.cfg } : {};
  cfg.gastos = arr(cfg.gastos)
    .filter((g) => !/^n[oó]mina$/i.test(g.n || ""))
    .map((g) => ({ n: txt(g.n), v: num(g.v), cat: g.cat || "Otros" }));
  return {
    cfg,
    productos: arr(o.productos),
    clientes: arr(o.clientes),
    ventas: arr(o.ventas).map((v) => ({ ...v, items: arr(v.items) })),
    egresos: arr(o.egresos),
    empleados: arr(o.empleados),
  };
}

// Fecha en Colombia: año, mes (0-11) y día.
function enColombia(f: string | number | Date) {
  const t = new Date(new Date(f).getTime() - OFFSET);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate() };
}
const diaColombia = (f: string | Date) => {
  const c = enColombia(f);
  return `${c.y}-${String(c.m + 1).padStart(2, "0")}-${String(c.d).padStart(2, "0")}`;
};
const sameMonth = (f: string, y: number, m: number) => {
  const c = enColombia(f);
  return c.y === y && c.m === m;
};
const daysAgo = (iso: string, ahora: number) => Math.floor((ahora - new Date(iso).getTime()) / DAY);
const diasDelMes = (y: number, m: number) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : null);

export function monthData(D: Datos, y: number, m: number) {
  const vs = D.ventas.filter((v) => sameMonth(v.fecha, y, m));
  const total = vs.reduce((a, v) => a + num(v.total), 0);
  const costo = vs.reduce((a, v) => a + num(v.costo), 0);
  const eg = D.egresos.filter((e) => sameMonth(e.fecha, y, m));
  const salidas = eg.reduce((a, e) => a + num(e.v), 0);
  const compras = eg.filter((e) => e.cat === COMPRAS).reduce((a, e) => a + num(e.v), 0);
  const gastos = salidas - compras;
  return { vs, total, costo, bruta: total - costo, eg, salidas, compras, gastos, neta: total - costo - gastos, caja: total - salidas };
}

export function pendientes(D: Datos, y: number, m: number) {
  const eg = D.egresos.filter((e) => sameMonth(e.fecha, y, m));
  const emp = D.empleados.filter((e) => num(e.sal) > 0 && !eg.some((x) => x.emp === e.id));
  const fij = (D.cfg.gastos as Obj[]).filter((g) => num(g.v) > 0 && !eg.some((x) => x.fijo === g.n));
  const prestPend = D.cfg.prest ? D.empleados.reduce((a, e) => a + num(e.sal) * PREST, 0) : 0;
  const nomina = emp.reduce((a, e) => a + num(e.sal), 0);
  return { emp, fij, nomina, prestPend, total: nomina + fij.reduce((a, g) => a + num(g.v), 0) + prestPend };
}

export function cliStats(D: Datos, ahora = Date.now()) {
  const m: Record<string, Obj> = {};
  D.clientes.forEach((c) => (m[c.id] = { c, n: 0, tot: 0, last: null, first: null }));
  D.ventas.forEach((v) => {
    const s = m[v.cli];
    if (!s) return;
    s.n++;
    s.tot += num(v.total);
    if (!s.last || v.fecha > s.last) s.last = v.fecha;
    if (!s.first || v.fecha < s.first) s.first = v.fecha;
  });
  const vals = Object.values(m);
  const buy = vals.filter((s) => s.n);
  const avg = buy.reduce((a, s) => a + s.tot, 0) / Math.max(1, buy.length);
  vals.forEach((s) => {
    s.days = s.last ? daysAgo(s.last, ahora) : null;
    s.every = s.n > 1 ? Math.max(1, Math.round((new Date(s.last).getTime() - new Date(s.first).getTime()) / DAY / (s.n - 1))) : null;
    if (!s.n) s.seg = "Sin compras";
    else if (s.days > 120) s.seg = "Perdido";
    else if (s.days > (s.every ? Math.max(30, s.every * 1.6) : 60)) s.seg = "En riesgo";
    else if (s.n >= 3 && s.tot >= avg * 1.5) s.seg = "VIP";
    else if (s.n >= 2) s.seg = "Frecuente";
    else if (s.days <= 30) s.seg = "Nuevo";
    else s.seg = "Ocasional";
  });
  return vals;
}

const nombreCliente = (D: Datos, id: unknown) => {
  const c = D.clientes.find((x) => x.id === id);
  return c ? txt(c.n) || null : null;
};
const estadoProducto = (p: Obj) => (num(p.s) <= 0 ? "agotado" : num(p.s) <= num(p.m) ? "por agotarse" : "disponible");

// ---------- lo que responde cada herramienta ----------

export function resumenDelMes(D: Datos, ahora = Date.now()) {
  const hoy = enColombia(ahora);
  const { y, m, d: dia } = hoy;
  const dim = diasDelMes(y, m);
  const cur = monthData(D, y, m);
  const py = m ? y : y - 1, pm = m ? m - 1 : 11;
  const prev = D.ventas
    .filter((v) => sameMonth(v.fecha, py, pm) && enColombia(v.fecha).d <= dia)
    .reduce((a, v) => a + num(v.total), 0);
  const meta = num(D.cfg.meta);
  const proyeccion = Math.round((cur.total / dia) * dim);
  return {
    negocio: txt(D.cfg.negocio) || null,
    mes: `${MESES[m]} de ${y}`,
    hoy: diaColombia(new Date(ahora)),
    dia_del_mes: dia,
    dias_del_mes: dim,
    moneda: "COP",
    ventas_del_mes: cur.total,
    numero_de_ventas: cur.vs.length,
    ganancia_bruta: cur.bruta,
    margen_bruto_pct: pct(cur.bruta, cur.total),
    ticket_promedio: cur.vs.length ? Math.round(cur.total / cur.vs.length) : 0,
    meta_del_mes: meta || null,
    avance_meta_pct: meta ? pct(cur.total, meta) : null,
    proyeccion_de_cierre: proyeccion,
    proyeccion_vs_meta: meta ? (proyeccion >= meta ? "llegaría a la meta" : "no llegaría a la meta a este ritmo") : null,
    cambio_vs_mismos_dias_mes_pasado_pct: prev ? Math.round(((cur.total - prev) / prev) * 100) : null,
  };
}

export function ventasRecientes(D: Datos, dias = 7, max = 50, ahora = Date.now()) {
  const desde = Math.max(1, Math.min(92, Math.round(dias)));
  // Por días del calendario en Colombia: 1 = solo hoy, 7 = hoy y los 6 días anteriores.
  const h = enColombia(ahora);
  const hoyUTC = Date.UTC(h.y, h.m, h.d);
  const diasAtras = (f: string) => {
    const c = enColombia(f);
    return Math.round((hoyUTC - Date.UTC(c.y, c.m, c.d)) / DAY);
  };
  const vs = D.ventas
    .filter((v) => diasAtras(v.fecha) < desde)
    .sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
  return {
    moneda: "COP",
    ultimos_dias: desde,
    numero_de_ventas: vs.length,
    total: vs.reduce((a, v) => a + num(v.total), 0),
    mostrando: Math.min(vs.length, max),
    ventas: vs.slice(0, max).map((v) => ({
      fecha: diaColombia(v.fecha),
      cliente: nombreCliente(D, v.cli),
      productos: (v.items as Obj[]).map((i) => ({ nombre: txt(i.n), unidades: num(i.q) || 1, precio: num(i.p) })),
      total: num(v.total),
      forma_de_pago: txt(v.pago) || null,
      canal: txt(v.canal) || null,
    })),
  };
}

export function inventario(D: Datos, filtro: "todos" | "por_agotarse" | "agotados" = "todos") {
  const ps = D.productos.map((p) => ({
    nombre: txt(p.n),
    categoria: txt(p.cat) || null,
    variante: txt(p.var) || null,
    unidades: num(p.s),
    minimo: num(p.m),
    precio: num(p.p),
    costo: num(p.k),
    estado: estadoProducto(p),
  }));
  const lista =
    filtro === "agotados" ? ps.filter((p) => p.estado === "agotado") : filtro === "por_agotarse" ? ps.filter((p) => p.estado === "por agotarse") : ps;
  const pos = D.productos.filter((p) => num(p.s) > 0);
  return {
    moneda: "COP",
    productos_en_total: ps.length,
    unidades_en_total: pos.reduce((a, p) => a + num(p.s), 0),
    valor_al_costo: pos.reduce((a, p) => a + num(p.s) * num(p.k), 0),
    valor_si_se_vende_todo: pos.reduce((a, p) => a + num(p.s) * num(p.p), 0),
    por_agotarse: ps.filter((p) => p.estado === "por agotarse").length,
    agotados: ps.filter((p) => p.estado === "agotado").length,
    filtro,
    productos: lista,
  };
}

export const GRUPOS = ["VIP", "Frecuente", "Nuevo", "En riesgo", "Perdido", "Ocasional", "Sin compras"] as const;

export function clientesPorGrupo(D: Datos, grupo?: string, ahora = Date.now()) {
  const cs = cliStats(D, ahora);
  const conteo: Record<string, number> = {};
  GRUPOS.forEach((g) => (conteo[g] = 0));
  cs.forEach((s) => (conteo[s.seg] = (conteo[s.seg] || 0) + 1));
  const lista = (grupo ? cs.filter((s) => s.seg === grupo) : cs)
    .sort((a, b) => b.tot - a.tot)
    .map((s) => ({
      nombre: txt(s.c.n) || "(sin nombre)",
      grupo: s.seg,
      compras: s.n,
      total_comprado: s.tot,
      ultima_compra: s.last ? diaColombia(s.last) : null,
      dias_sin_comprar: s.days,
      compra_cada_dias: s.every,
    }));
  return {
    moneda: "COP",
    clientes_en_total: cs.length,
    por_grupo: conteo,
    reglas:
      "VIP: 3+ compras y gasta 1,5 veces más que el promedio. Frecuente: 2+ compras. Nuevo: 1 compra en los últimos 30 días. " +
      "En riesgo: lleva más tiempo del normal sin comprar. Perdido: más de 120 días sin comprar. Ocasional: 1 compra hace más de 30 días.",
    grupo: grupo || "todos",
    clientes: lista,
  };
}

export function loMasVendido(D: Datos, dias = 30, max = 10, ahora = Date.now()) {
  const desde = Math.max(1, Math.min(92, Math.round(dias)));
  const top: Record<string, { nombre: string; unidades: number; vendido: number; costo: number }> = {};
  D.ventas
    .filter((v) => daysAgo(v.fecha, ahora) <= desde)
    .forEach((v) =>
      (v.items as Obj[]).forEach((i) => {
        const k = txt(i.n);
        if (!k) return;
        const q = num(i.q) || 1;
        top[k] = top[k] || { nombre: k, unidades: 0, vendido: 0, costo: 0 };
        top[k].unidades += q;
        top[k].vendido += num(i.p) * q;
        top[k].costo += num(i.k) * q;
      }),
    );
  const lista = Object.values(top)
    .sort((a, b) => b.vendido - a.vendido) // igual que la app: por plata vendida
    .slice(0, Math.max(1, Math.min(50, Math.round(max))))
    .map((x) => ({ nombre: x.nombre, unidades: x.unidades, vendido: x.vendido, margen_pct: x.vendido ? Math.round((1 - x.costo / x.vendido) * 100) : null }));
  return { moneda: "COP", ultimos_dias: desde, productos: lista };
}

export function cuentasDelMes(D: Datos, ahora = Date.now()) {
  const { y, m } = enColombia(ahora);
  const c = monthData(D, y, m);
  const pe = pendientes(D, y, m);
  const despues = c.caja - pe.total;
  const porCat: Record<string, number> = {};
  c.eg.forEach((e) => {
    const k = txt(e.cat) || "Otros";
    porCat[k] = (porCat[k] || 0) + num(e.v);
  });
  return {
    moneda: "COP",
    mes: `${MESES[m]} de ${y}`,
    ingresos_por_ventas: c.total,
    costo_de_lo_vendido: c.costo,
    ganancia_bruta: c.bruta,
    gastos_del_negocio: c.gastos,
    compras_de_mercancia: c.compras,
    ganancia_neta: c.neta,
    caja_entradas_menos_salidas: c.caja,
    pagado_por_categoria: porCat,
    pendiente_por_pagar: {
      total: Math.round(pe.total),
      gastos_fijos: pe.fij.map((g) => ({ nombre: txt(g.n), valor: num(g.v) })),
      nomina: pe.nomina ? { empleados: pe.emp.length, valor: pe.nomina } : null,
      prestaciones_estimadas: pe.prestPend ? Math.round(pe.prestPend) : null,
    },
    caja_despues_de_pagar_lo_pendiente: Math.round(despues),
    estado: despues >= 0 ? "va ganando" : "va perdiendo",
    nota:
      "Ganancia neta = ventas − costo de lo vendido − gastos (sin las compras de mercancía, que ya están en el costo). " +
      "Caja = ventas − todo lo que se pagó este mes, incluidas las compras a proveedores.",
  };
}
