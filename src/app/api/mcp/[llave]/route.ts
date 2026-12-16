import { atenderMcp } from "@/lib/mcp";

// Link de conexión personal: /api/mcp/<llave>. Es para las IA donde solo se pega un link.
// Quien tenga este link puede MIRAR los datos del negocio (nunca cambiarlos). Se borra desde Conexiones.
type Ctx = { params: Promise<{ llave: string }> };

const atender = async (req: Request, { params }: Ctx) => atenderMcp(req, (await params).llave);

export const GET = atender;
export const POST = atender;
export const DELETE = atender;
