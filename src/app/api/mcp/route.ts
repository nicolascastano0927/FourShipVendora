import { atenderMcp } from "@/lib/mcp";

// El mismo enchufe MCP, pero con la llave en el encabezado: Authorization: Bearer <llave>.
// Es para las IA que permiten poner la llave aparte del link.
const atender = async (req: Request) => atenderMcp(req);

export const GET = atender;
export const POST = atender;
export const DELETE = atender;
