import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { supabaseServidor } from "@/lib/supabase";
import { llaveDelEncabezado, negocioDeLlave } from "@/lib/llaves";
import { SOLO_CRECE, nivelServidor, sinPlan } from "@/lib/planes";
import {
  GRUPOS,
  clientesPorGrupo,
  cuentasDelMes,
  inventario,
  loMasVendido,
  normalizar,
  resumenDelMes,
  ventasRecientes,
  type Datos,
} from "@/lib/negocio";

// El "enchufe" MCP de Vendora: la IA del dueño (Claude, ChatGPT u otra) se conecta aquí con su llave.
// SOLO MIRA: ninguna herramienta cambia ventas, inventario, clientes ni cuentas.
// Cada pedido llega solo (sin sesiones guardadas): se revisa la llave, se lee el negocio y se responde.

const sinCache = { "Cache-Control": "no-store" };

const noPermiso = () =>
  Response.json(
    {
      jsonrpc: "2.0",
      error: { code: -32001, message: "Esta llave no tiene permiso. Crea una nueva en Vendora → Conexiones → Conecta tu IA." },
      id: null,
    },
    { status: 401, headers: { ...sinCache, "WWW-Authenticate": 'Bearer realm="vendora"' } },
  );

const INSTRUCCIONES =
  "Eres el asistente del dueño de un negocio que usa Vendora. Estas herramientas leen los datos reales de SU negocio: " +
  "ventas, inventario, clientes y cuentas. Solo puedes mirar; no puedes registrar ventas ni cambiar nada. " +
  "Los montos están en pesos colombianos (COP) y las fechas en hora de Colombia. " +
  "Responde en español, claro y sin palabras técnicas. Si te piden cambiar algo, explica que debe hacerlo en la app de Vendora.";

const json = (x: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(x, null, 2) }] });

function crearServidor(leer: () => Promise<Datos>) {
  const server = new McpServer({ name: "vendora", title: "Vendora", version: "1.0.0" }, { instructions: INSTRUCCIONES });
  const soloLeer = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

  server.registerTool(
    "resumen_del_mes",
    {
      title: "Resumen del mes",
      description:
        "Cómo va el negocio este mes: ventas, número de ventas, ganancia bruta, margen, ticket promedio, meta del mes, " +
        "avance de la meta, proyección de cierre y comparación con los mismos días del mes pasado. " +
        "Úsala para preguntas como '¿cuánto he vendido este mes?' o '¿voy a llegar a la meta?'.",
      annotations: soloLeer,
    },
    async () => json(resumenDelMes(await leer())),
  );

  server.registerTool(
    "ventas_recientes",
    {
      title: "Ventas recientes",
      description:
        "Las ventas de los últimos días: fecha, cliente (solo el nombre), productos, total, forma de pago y canal. " +
        "Úsala para '¿qué vendí hoy?', '¿cuánto vendí esta semana?' o '¿cómo me están pagando?'. " +
        "dias = cuántos días hacia atrás (1 es solo hoy; máximo 92).",
      inputSchema: {
        dias: z.number().int().min(1).max(92).default(7).describe("Cuántos días hacia atrás (1 = solo hoy)."),
        max: z.number().int().min(1).max(200).default(50).describe("Máximo de ventas en la lista."),
      },
      annotations: soloLeer,
    },
    async ({ dias, max }) => json(ventasRecientes(await leer(), dias, max)),
  );

  server.registerTool(
    "inventario",
    {
      title: "Inventario",
      description:
        "Los productos con sus unidades, mínimo, precio, costo y estado (disponible, por agotarse o agotado), " +
        "más el valor total del inventario. Úsala para '¿qué se me está acabando?', '¿qué tengo agotado?' o '¿cuánta plata tengo en inventario?'.",
      inputSchema: {
        filtro: z.enum(["todos", "por_agotarse", "agotados"]).default("todos").describe("Qué productos mostrar."),
      },
      annotations: soloLeer,
    },
    async ({ filtro }) => json(inventario(await leer(), filtro)),
  );

  server.registerTool(
    "clientes_por_grupo",
    {
      title: "Clientes por grupo",
      description:
        "Los clientes agrupados como en Vendora (VIP, Frecuente, Nuevo, En riesgo, Perdido, Ocasional, Sin compras), " +
        "con nombre, número de compras, total comprado y última compra. No incluye celulares ni correos. " +
        "Úsala para '¿a qué clientes debería escribirles?', '¿quiénes son mis mejores clientes?' o '¿quién dejó de venir?'.",
      inputSchema: {
        grupo: z.enum(GRUPOS).optional().describe("Solo este grupo. Si no se pone, trae todos."),
      },
      annotations: soloLeer,
    },
    async ({ grupo }) => json(clientesPorGrupo(await leer(), grupo)),
  );

  server.registerTool(
    "lo_mas_vendido",
    {
      title: "Lo más vendido",
      description:
        "Los productos que más plata han vendido en un periodo, con unidades y margen. " +
        "Úsala para '¿qué es lo que más vendo?' o '¿qué debería volver a pedir?'. dias = periodo hacia atrás (máximo 92).",
      inputSchema: {
        dias: z.number().int().min(1).max(92).default(30).describe("Periodo hacia atrás, en días."),
        max: z.number().int().min(1).max(50).default(10).describe("Cuántos productos mostrar."),
      },
      annotations: soloLeer,
    },
    async ({ dias, max }) => json(loMasVendido(await leer(), dias, max)),
  );

  server.registerTool(
    "cuentas_del_mes",
    {
      title: "Cuentas del mes",
      description:
        "Las cuentas de este mes: ingresos, costo de lo vendido, gastos, compras de mercancía, ganancia neta, caja, " +
        "lo que falta por pagar (gastos fijos y nómina) y si va ganando o perdiendo. " +
        "Úsala para '¿estoy ganando o perdiendo este mes?' o '¿qué me falta por pagar?'.",
      annotations: soloLeer,
    },
    async () => json(cuentasDelMes(await leer())),
  );

  return server;
}

export async function atenderMcp(req: Request, llaveDelLink?: string): Promise<Response> {
  const llave = llaveDelLink || llaveDelEncabezado(req);
  if (!llave) return noPermiso();
  const db = supabaseServidor();
  if (!db) return Response.json({ error: "Sin conexión" }, { status: 503, headers: sinCache });

  const userId = await negocioDeLlave(db, llave);
  if (!userId) return noPermiso();
  // Conectar tu propia IA viene solo en el plan Crece: si el plan bajó o venció, la llave deja de servir.
  if ((await nivelServidor(userId)) < SOLO_CRECE) return sinPlan(sinCache);

  // Los datos se leen una sola vez por pedido, y solo si alguna herramienta los necesita.
  let datos: Promise<Datos> | null = null;
  const leer = () =>
    (datos ??= Promise.resolve(db.rpc("leer_negocio", { p_user: userId })).then(({ data, error }) => {
      if (error) throw new Error("No se pudieron leer los datos del negocio. Intenta de nuevo en un momento.");
      return normalizar(data);
    }));

  const server = crearServidor(leer);
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  await server.connect(transport);
  const res = await transport.handleRequest(req);
  try {
    res.headers.set("Cache-Control", "no-store");
  } catch {}
  return res;
}
