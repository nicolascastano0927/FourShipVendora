// Datos de ejemplo de una tienda ficticia (Moda Lucía, Medellín).
// Tienen la misma forma de la información que FICHA.md dice que se va a guardar,
// para cambiarlos fácil por datos reales en la Capa 3 (Supabase).

export type Grupo = "VIP" | "Frecuente" | "Nuevo" | "En riesgo" | "Perdido" | "Ocasional";

export type Cliente = {
  nombre: string;
  celular: string;
  grupo: Grupo;
  ultimaCompra: string;
  gastado: number;
  leGusta: string;
};

export type Producto = { nombre: string; precio: number };

export const negocio = {
  nombre: "Moda Lucía",
  ciudad: "Medellín",
  duena: "Lucía",
  plan: "Crece · $199.000/mes",
  planNota: "Este mes te devolvió 9 veces lo que pagas.",
  enlaceTienda: "vendora.co/modalucia",
};

// Pantallas de la app: id, nombre en el menú, ícono, título y subtítulo.
export const pantallas = [
  { id: "inicio", menu: "Inicio", icono: "M3 11l9-8 9 8M5 10v10h14V10", titulo: "Buenos días, Lucía", sub: "Esto es lo que Vendora hizo por tu negocio este mes." },
  { id: "venta", menu: "Registrar venta", icono: "M12 5v14M5 12h14", titulo: "Registrar una venta", sub: "Tres pasos y listo. Sirve en el celular o en el computador." },
  { id: "clientes", menu: "Clientes", icono: "M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 20v-2a4 4 0 0 0-3-3.9M16 2.1a4 4 0 0 1 0 7.8", titulo: "Tus clientes", sub: "Agrupados solos según cuándo y cuánto compran." },
  { id: "cuentas", menu: "Cuentas", icono: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", titulo: "Cuentas", sub: "Ganancias y pérdidas, presupuesto y cómo te pagan." },
  { id: "mensajes", menu: "Mensajes WhatsApp", icono: "M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z", titulo: "Mensajes por WhatsApp", sub: "Mensajes listos según tu tipo de negocio, con resultados en pesos." },
  { id: "en-linea", menu: "Ventas en línea", icono: "M3 9l1.5-5h15L21 9M3 9h18v11H3zM9 20v-6h6v6", titulo: "Ventas en línea", sub: "MercadoLibre, Shopify y tu tienda física con un solo inventario." },
  { id: "envios", menu: "Envíos", icono: "M1 5h13v11H1zM14 9h4l3 3v4h-7M5.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3", titulo: "Envíos", sub: "Compara transportadoras, crea la guía y avisamos al cliente." },
  { id: "conexiones", menu: "Conexiones", icono: "M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4", titulo: "Conexiones", sub: "Todo lo que Vendora puede conectar, en un solo lugar." },
] as const;

export type PantallaId = (typeof pantallas)[number]["id"];

export const avisosMenu: Partial<Record<PantallaId, string>> = { clientes: "12", envios: "3" };

// ---------- Inicio ----------
export const recuperado = { valor: "$1.840.000", clientes: 23, enviados: 212, respondieron: 61, compraron: 23, plan: "$199.000" };

export const kpisInicio = [
  { titulo: "Ventas del mes", valor: "$14.296.000", detalle: "+11 % frente a los mismos días del mes pasado", bueno: true },
  { titulo: "Ganancia bruta", valor: "$8.064.000", detalle: "Margen 56 %" },
  { titulo: "Ticket promedio", valor: "$230.581", detalle: "62 ventas este mes" },
  { titulo: "Ventas en línea", valor: "41 pedidos", detalle: "MercadoLibre 26 · Shopify 15" },
  { titulo: "Envíos en camino", valor: "6", detalle: "Todos a tiempo" },
  { titulo: "Meta de diciembre", valor: "42 %", barra: 42 },
];

export const tareasHoy = [
  { color: "co", fuerte: "12 clientes llevan más de 60 días sin comprar.", texto: "Escríbeles antes de perderlos.", boton: "Ver y escribirles", ir: "clientes", grupo: "En riesgo", principal: true },
  { color: "cg", fuerte: "Mensaje listo para la temporada de Navidad.", texto: "Le llega a 86 clientes que compraron en diciembre pasado.", boton: "Revisar mensaje", ir: "mensajes", principal: true },
  { color: "cb", fuerte: "3 pedidos de MercadoLibre esperan envío.", texto: "Crea las guías en un clic.", boton: "Crear guías", ir: "envios", principal: true },
  { color: "cn", fuerte: "Quedan 2 unidades del jean mom talla 8.", texto: "Si se agota, lo pausamos solo en línea.", boton: "Ver inventario", ir: "en-linea", principal: false },
] as const;

export const ventas30 = [310, 580, 360, 560, 290, 540, 370, 310, 500, 280, 0, 410, 460, 90, 620, 350, 260, 630, 940, 480, 200, 30, 580, 400, 460, 450, 620, 880, 220, 110];

export const meta = { porcentaje: 42, texto: "$14,3 M de $34 M", proyeccion: "$29,5 M", falta: "$4,5 M" };

export const seEstanYendo = [
  { nombre: "Sara Ríos", dias: 67, cada: 28, gusta: "accesorios", gastado: 1417000 },
  { nombre: "Mariana Castaño", dias: 64, cada: 25, gusta: "vestidos", gastado: 1375000 },
  { nombre: "Verónica Vélez", dias: 67, cada: 24, gusta: "jeans", gastado: 1208000 },
  { nombre: "Daniela Mejía", dias: 83, cada: 24, gusta: "chaquetas", gastado: 1208000 },
  { nombre: "Diana Gómez", dias: 72, cada: 28, gusta: "chaquetas", gastado: 1201000 },
];

export const gruposHoy: { grupo: Grupo; cantidad: number; color: string; chip: string }[] = [
  { grupo: "VIP", cantidad: 36, color: "#8E5BD0", chip: "cp" },
  { grupo: "Frecuente", cantidad: 44, color: "#0E6B52", chip: "cg" },
  { grupo: "Nuevo", cantidad: 8, color: "#3B7DD8", chip: "cb" },
  { grupo: "En riesgo", cantidad: 22, color: "#E8833A", chip: "co" },
  { grupo: "Perdido", cantidad: 24, color: "#D6455D", chip: "cr" },
  { grupo: "Ocasional", cantidad: 6, color: "#9AA29E", chip: "cn" },
];

export const masVendido = [
  { nombre: "Jean wide leg negro", unidades: 16, quedan: 24, total: 2384000, barra: 100 },
  { nombre: "Tenis blancos urbanos", unidades: 12, quedan: 10, total: 2148000, barra: 90 },
  { nombre: "Chaqueta de jean", unidades: 11, quedan: 21, total: 1969000, barra: 83 },
  { nombre: "Botines de cuero", unidades: 8, quedan: 5, total: 1912000, barra: 80, reponer: true },
  { nombre: "Blazer oversize", unidades: 8, quedan: 6, total: 1752000, barra: 73 },
];

export const calendario = [
  { mes: "DIC", dia: 20, titulo: "Pago de prima de diciembre", cuando: "en 5 días", nota: "Inicio del pico de fin de año" },
  { mes: "DIC", dia: 24, titulo: "Nochebuena", cuando: "en 9 días", nota: "Vestidos de fiesta y regalos" },
  { mes: "ENE", dia: 15, titulo: "Regreso a clases", cuando: "en 31 días", nota: "Básicos, tenis y bolsos" },
  { mes: "FEB", dia: 14, titulo: "San Valentín", cuando: "en 61 días", nota: "Accesorios y perfumes para regalo" },
];

// ---------- Registrar venta ----------
export const productosVenta: Producto[] = [
  { nombre: "Jean mom", precio: 129000 },
  { nombre: "Blusa de lino", precio: 89000 },
  { nombre: "Vestido midi", precio: 159000 },
  { nombre: "Bolso tejido", precio: 75000 },
];

export const formasDePago = ["Efectivo", "Tarjeta", "Nequi o Daviplata", "Bre-B", "Link de pago"];

// ---------- Clientes ----------
export const kpisClientes = [
  { titulo: "Clientes en total", valor: "140", detalle: "+12 nuevos este mes" },
  { titulo: "Volvieron a comprar", valor: "32", detalle: "Este mes, con 2 o más compras" },
  { titulo: "Gasto promedio por cliente", valor: "$642.000", detalle: "En toda su historia" },
  { titulo: "Tasa de recompra", valor: "61 %", barra: 61 },
];

export const clientesNuevosPorMes = [
  { mes: "Septiembre", cantidad: 7, barra: 58 },
  { mes: "Octubre", cantidad: 9, barra: 75 },
  { mes: "Noviembre", cantidad: 10, barra: 83 },
  { mes: "Diciembre", cantidad: 12, barra: 100 },
];

export const clientes: Cliente[] = [
  { nombre: "Valentina Gómez", celular: "300 ••• 1245", grupo: "VIP", ultimaCompra: "hace 12 días", gastado: 2850000, leGusta: "Vestidos" },
  { nombre: "Camila Restrepo", celular: "311 ••• 8820", grupo: "En riesgo", ultimaCompra: "hace 74 días", gastado: 960000, leGusta: "Jeans" },
  { nombre: "Andrés Mejía", celular: "315 ••• 4410", grupo: "Frecuente", ultimaCompra: "hace 20 días", gastado: 1420000, leGusta: "Camisas" },
  { nombre: "Laura Ospina", celular: "320 ••• 0932", grupo: "En riesgo", ultimaCompra: "hace 92 días", gastado: 730000, leGusta: "Blusas" },
  { nombre: "Daniela Cardona", celular: "301 ••• 7781", grupo: "Nuevo", ultimaCompra: "hace 5 días", gastado: 189000, leGusta: "Accesorios" },
  { nombre: "Juliana Vélez", celular: "318 ••• 2209", grupo: "Perdido", ultimaCompra: "hace 7 meses", gastado: 640000, leGusta: "Vestidos" },
  { nombre: "Santiago Arango", celular: "312 ••• 5536", grupo: "Frecuente", ultimaCompra: "hace 31 días", gastado: 1105000, leGusta: "Chaquetas" },
  { nombre: "María José Henao", celular: "304 ••• 6610", grupo: "VIP", ultimaCompra: "hace 8 días", gastado: 3320000, leGusta: "Bolsos" },
  { nombre: "Natalia Ríos", celular: "316 ••• 3307", grupo: "En riesgo", ultimaCompra: "hace 68 días", gastado: 515000, leGusta: "Jeans" },
  { nombre: "Sofía Zapata", celular: "300 ••• 9014", grupo: "Nuevo", ultimaCompra: "hace 2 días", gastado: 129000, leGusta: "Blusas" },
];

// ---------- Cuentas ----------
export const estadoResultados = {
  titulo: "Diciembre de 2026 (en curso)",
  filas: [
    { texto: "Ventas", valor: "$ 14.296.000", tipo: "tot" },
    { texto: "Costo de la mercancía vendida", valor: "-$ 6.232.000", tipo: "sub" },
    { texto: "Ganancia bruta", valor: "$ 8.064.000", tipo: "tot" },
    { texto: "Arriendo del local", valor: "-$ 3.200.000", tipo: "sub" },
    { texto: "Nómina (2 vendedoras)", valor: "-$ 4.600.000", tipo: "sub" },
    { texto: "Servicios e internet", valor: "-$ 620.000", tipo: "sub" },
    { texto: "Publicidad en redes", valor: "-$ 500.000", tipo: "sub" },
    { texto: "Contador externo", valor: "-$ 450.000", tipo: "sub" },
    { texto: "Ganancia o pérdida del mes", valor: "-$ 1.306.000", tipo: "neg" },
  ],
  nota: "Margen bruto 56 % · margen neto -9 % · 62 ventas. Los gastos fijos se cuentan completos aunque el mes no haya terminado.",
};

export const ventasPorCanal = [
  { canal: "Local", valor: "$ 10.503.000", pct: "73 %" },
  { canal: "Instagram", valor: "$ 2.501.000", pct: "17 %" },
  { canal: "MercadoLibre", valor: "$ 1.292.000", pct: "9 %" },
];

export const comoTePagan = [
  { canal: "Efectivo", valor: "$ 6.424.000", pct: "45 %" },
  { canal: "Transferencia / Nequi", valor: "$ 4.125.000", pct: "29 %" },
  { canal: "Tarjeta", valor: "$ 3.747.000", pct: "26 %" },
];

export const gastos = [
  { texto: "Costo mercancía", valor: "$6,2 M", barra: 100 },
  { texto: "Nómina", valor: "$4,6 M", barra: 74 },
  { texto: "Arriendo", valor: "$3,2 M", barra: 51 },
  { texto: "Servicios", valor: "$0,6 M", barra: 10 },
  { texto: "Publicidad", valor: "$0,5 M", barra: 8 },
  { texto: "Contador", valor: "$0,45 M", barra: 7 },
];

export const margenProductos = [
  { texto: "Jean wide leg", margen: 62 },
  { texto: "Tenis blancos", margen: 48 },
  { texto: "Chaqueta de jean", margen: 58 },
  { texto: "Botines de cuero", margen: 44 },
  { texto: "Blazer oversize", margen: 60 },
];

export const fechasCaja = [
  { mes: "DIC", dia: 20, titulo: "Pago de prima", cuando: "en 5 días", nota: "Se esperan unos $8 M en 10 días" },
  { mes: "DIC", dia: 24, titulo: "Nochebuena", cuando: "en 9 días", nota: "Pico de ventas del año" },
  { mes: "ENE", dia: 15, titulo: "Regreso a clases", cuando: "en 31 días", nota: "Enero suele ser el mes más bajo" },
];

export const ganancia6Meses = [
  { mes: "Jul", valor: 2900000 },
  { mes: "Ago", valor: 3900000 },
  { mes: "Sep", valor: 3600000 },
  { mes: "Oct", valor: 2600000 },
  { mes: "Nov", valor: 1700000 },
  { mes: "Dic", valor: -1306000 },
];

// ---------- Mensajes ----------
export const nichos = [
  {
    id: "ropa", nombre: "Ropa y calzado", tienda: "Moda Lucía",
    campanas: [
      { titulo: "Llegó la colección de Navidad", texto: "Para quienes compraron en diciembre pasado", clientes: 86 },
      { titulo: "Tenemos tu talla", texto: "Avisa cuando vuelve a llegar lo que alguien buscó", clientes: 34 },
      { titulo: "Te extrañamos", texto: "Clientes con más de 60 días sin comprar", clientes: 64 },
    ],
    mensaje: "Hola Camila, ¡llegó la colección de Navidad! Separamos 3 jeans en tu talla.\n\nMíralos aquí y te los llevamos a la casa.",
  },
  {
    id: "mascotas", nombre: "Mascotas", tienda: "Patitas Pet Shop",
    campanas: [
      { titulo: "A Max se le acaba la comida", texto: "Se envía a los 26 días de cada compra de concentrado", clientes: 142 },
      { titulo: "Desparasitante del trimestre", texto: "Recordatorio cada 90 días", clientes: 58 },
      { titulo: "Feliz cumpleaños a tu mascota", texto: "Con un premio de regalo", clientes: 37 },
    ],
    mensaje: "Hola Andrés, a Max se le debe estar acabando el concentrado de 8 kg.\n\n¿Te lo llevamos mañana? Toca aquí para pedirlo.",
  },
  {
    id: "cosmetica", nombre: "Cosmética", tienda: "Bella Natural",
    campanas: [
      { titulo: "Hora de reponer tu crema", texto: "A los 40 días de cada compra", clientes: 118 },
      { titulo: "Nuevo lanzamiento", texto: "Para quienes compran la misma marca", clientes: 76 },
      { titulo: "Kit de regalo", texto: "Antes de fechas especiales", clientes: 95 },
    ],
    mensaje: "Hola Laura, tu crema hidratante debe estar por acabarse.\n\nPídela hoy y te llega mañana con una muestra de regalo.",
  },
  {
    id: "suplementos", nombre: "Suplementos", tienda: "Fit Store",
    campanas: [
      { titulo: "Tu proteína se acaba en 5 días", texto: "Ciclo de 30 días por producto", clientes: 88 },
      { titulo: "Combo del mes", texto: "Para clientes frecuentes", clientes: 54 },
      { titulo: "Te extrañamos", texto: "Más de 45 días sin comprar", clientes: 41 },
    ],
    mensaje: "Hola Santiago, tu proteína de 2 lb se acaba en unos 5 días.\n\n¿Te la enviamos? Toca aquí y pagas en línea.",
  },
  {
    id: "repuestos", nombre: "Repuestos de motos", tienda: "MotoRepuestos El Paisa",
    campanas: [
      { titulo: "Cambio de aceite", texto: "Cada 3.000 km estimados", clientes: 203 },
      { titulo: "Revisión de frenos", texto: "Cada 6 meses", clientes: 97 },
      { titulo: "Llantas en promoción", texto: "Para quien compró hace más de un año", clientes: 64 },
    ],
    mensaje: "Hola Juan, ya es hora del cambio de aceite de tu moto.\n\nPide el kit con envío aquí.",
  },
  {
    id: "opticas", nombre: "Ópticas", tienda: "Óptica Visión Clara",
    campanas: [
      { titulo: "Tus lentes de contacto se acaban", texto: "Ciclo mensual por caja", clientes: 73 },
      { titulo: "Control visual anual", texto: "Un año después de la última fórmula", clientes: 120 },
      { titulo: "Gafas de sol", texto: "Antes de vacaciones", clientes: 58 },
    ],
    mensaje: "Hola María, tus lentes de contacto mensuales están por terminarse.\n\n¿Te enviamos la nueva caja?",
  },
];

export const embudoMensajes = [
  { texto: "Enviados", barra: 100, valor: "212" },
  { texto: "Respondieron", barra: 29, valor: "61 · 29 %" },
  { texto: "Compraron", barra: 11, valor: "23 · 11 %" },
];

export const ventasPorMensaje = [
  { texto: "Navidad", barra: 100, valor: "$982.000" },
  { texto: "Te extrañamos", barra: 56, valor: "$548.000" },
  { texto: "Cumpleaños", barra: 32, valor: "$310.000" },
];

export const fechasMensajes = [
  { mes: "DIC", dia: 20, titulo: "Pago de prima", cuando: "en 5 días", nota: "Escribe el 19 a clientes VIP y frecuentes" },
  { mes: "DIC", dia: 24, titulo: "Nochebuena", cuando: "en 9 días", nota: "Vestidos de fiesta y regalos" },
  { mes: "ENE", dia: 15, titulo: "Regreso a clases", cuando: "en 31 días", nota: "Básicos, tenis y bolsos" },
];

export const resultadosMensajes = [
  { mensaje: "Llegó la colección de Navidad", enviados: 86, respondieron: 27, compraron: 11, ventas: "$982.000" },
  { mensaje: "Te extrañamos (clientes en riesgo)", enviados: 64, respondieron: 19, compraron: 7, ventas: "$548.000" },
  { mensaje: "Feliz cumpleaños", enviados: 62, respondieron: 15, compraron: 5, ventas: "$310.000" },
];

// ---------- Ventas en línea ----------
export const canalesEnLinea = [
  { nombre: "Tienda física", texto: "Ventas registradas en Vendora", estado: "Activa" },
  { nombre: "MercadoLibre", texto: "48 publicaciones · reputación verde", estado: "Próximamente" },
  { nombre: "Shopify", texto: "Tienda en línea · 52 productos", estado: "Próximamente" },
  { nombre: "Catálogo de WhatsApp e Instagram", texto: "Enlace de compra en cada mensaje", estado: "Activo" },
];

export const pedidosPorSemana = [38, 46, 42, 58, 63, 71, 83, 100];

export const pedidosPorCanal = [
  { texto: "MercadoLibre", barra: 100, valor: "26" },
  { texto: "Shopify", barra: 58, valor: "15" },
];

export const masVendidoEnLinea = [
  { texto: "Jean wide leg negro", barra: 100, valor: "9 unidades" },
  { texto: "Tenis blancos urbanos", barra: 78, valor: "7 unidades" },
  { texto: "Blusa de lino", barra: 67, valor: "6 unidades" },
  { texto: "Bolso tejido", barra: 44, valor: "4 unidades" },
];

export const inventario = [
  { producto: "Jean mom · talla 8", total: "2", tienda: "2", meli: "2", shopify: "2", precio: "$129.000", estado: "Por agotarse", chip: "co" },
  { producto: "Blusa de lino · M", total: "14", tienda: "14", meli: "14", shopify: "14", precio: "$89.000", estado: "Sincronizado", chip: "cg" },
  { producto: "Vestido midi · S", total: "6", tienda: "6", meli: "6", shopify: "6", precio: "$159.000", estado: "Sincronizado", chip: "cg" },
  { producto: "Chaqueta denim · L", total: "0", tienda: "0", meli: "Pausado", shopify: "Pausado", precio: "$189.000", estado: "Agotado", chip: "cn" },
  { producto: "Bolso tejido", total: "9", tienda: "9", meli: "9", shopify: "No publicado", precio: "$75.000", estado: "Publicar en Shopify", chip: "cb" },
];

// ---------- Envíos ----------
export const pedidoEnvio = { numero: "#1048", cliente: "Camila Restrepo", ruta: "Laureles, Medellín → Envigado · 1 paquete pequeño" };

export const transportadoras = [
  { id: "coord", nombre: "Coordinadora", precio: 12900, llega: "1 a 2 días", nota: "" },
  { id: "inter", nombre: "Interrapidísimo", precio: 11500, llega: "2 a 3 días", nota: "Recomendada" },
  { id: "servi", nombre: "Servientrega", precio: 13400, llega: "1 a 2 días", nota: "" },
  { id: "envia", nombre: "Envía", precio: 10900, llega: "3 a 4 días", nota: "La más barata" },
];

export const kpisEnvios = [
  { titulo: "Envíos este mes", valor: "41", detalle: "6 en camino ahora" },
  { titulo: "Entregados a tiempo", valor: "95 %", barra: 95 },
  { titulo: "Costo promedio por guía", valor: "$11.900", detalle: "Ahorro de $1.400 por guía" },
  { titulo: "Días promedio de entrega", valor: "2,1", detalle: "Medellín y área metropolitana" },
];

export const enviosPorTransportadora = [
  { texto: "Mercado Envíos", barra: 100, valor: "16" },
  { texto: "Interrapidísimo", barra: 75, valor: "12" },
  { texto: "Coordinadora", barra: 44, valor: "7" },
  { texto: "Envía", barra: 25, valor: "4" },
  { texto: "Servientrega", barra: 13, valor: "2" },
];

export const enviosRecientes = [
  { pedido: "#1046", cliente: "Valentina Gómez", canal: "WhatsApp", transportadora: "Coordinadora", estado: "En camino · llega mañana", chip: "cb" },
  { pedido: "#1045", cliente: "Comprador de MercadoLibre", canal: "MercadoLibre", transportadora: "Mercado Envíos", estado: "En camino", chip: "cb" },
  { pedido: "#1043", cliente: "Andrés Mejía", canal: "Shopify", transportadora: "Interrapidísimo", estado: "Entregado", chip: "cg" },
  { pedido: "#1041", cliente: "Laura Ospina", canal: "WhatsApp", transportadora: "Envía", estado: "Entregado", chip: "cg" },
];

// ---------- Conexiones ----------
export const gruposConexiones = [
  { titulo: "Mensajes y redes", items: [
    { id: "whatsapp", nombre: "WhatsApp Business", texto: "Mensajes y catálogo", ini: "WA", color: "#0E6B52" },
    { id: "instagram", nombre: "Instagram", texto: "Enlace de compra en tu perfil", ini: "IG", color: "#8A3A6B" },
  ] },
  { titulo: "Vender en línea", items: [
    { id: "meli", nombre: "MercadoLibre", texto: "Publicar y sincronizar inventario", ini: "ML", color: "#7A6100" },
    { id: "shopify", nombre: "Shopify", texto: "Tu tienda en línea", ini: "SH", color: "#3F6B1F" },
    { id: "tiendanube", nombre: "Tiendanube", texto: "Tu tienda en línea", ini: "TN", color: "#1F5FA8" },
    { id: "woo", nombre: "WooCommerce", texto: "Para tiendas en WordPress", ini: "WC", color: "#5B2E91" },
  ] },
  { titulo: "Envíos", items: [
    { id: "envios", nombre: "Agregador de transportadoras", texto: "Coordinadora, Interrapidísimo, Servientrega, Envía", ini: "EN", color: "#12352B" },
    { id: "menvios", nombre: "Mercado Envíos", texto: "Para pedidos de MercadoLibre", ini: "ME", color: "#7A6100" },
  ] },
  { titulo: "Pagos y factura electrónica", items: [
    { id: "wompi", nombre: "Wompi", texto: "Link de pago, QR y tarjeta", ini: "WO", color: "#1F5FA8" },
    { id: "bold", nombre: "Bold", texto: "Datáfono y link de pago", ini: "BO", color: "#A3480D" },
    { id: "mpago", nombre: "Mercado Pago", texto: "Pagos en línea", ini: "MP", color: "#1F5FA8" },
    { id: "alegra", nombre: "Alegra", texto: "Factura electrónica DIAN", ini: "AL", color: "#0E6B52" },
    { id: "siigo", nombre: "Siigo", texto: "Factura electrónica DIAN", ini: "SI", color: "#A3480D" },
  ] },
  { titulo: "Datos y crédito", items: [
    { id: "sheets", nombre: "Excel y Google Sheets", texto: "Cargar productos y clientes", ini: "XL", color: "#3F6B1F" },
    { id: "credito", nombre: "Crédito para inventario", texto: "Con aliados financieros · próximamente", ini: "CR", color: "#4A4F4C", pronto: true },
  ] },
];

export const conexionesIniciales: Record<string, boolean> = {
  whatsapp: true, instagram: true, meli: true, shopify: true, tiendanube: false, woo: false, envios: true,
  menvios: true, wompi: true, bold: false, mpago: false, alegra: true, siigo: false, sheets: false, credito: false,
};
