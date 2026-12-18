import nodemailer, { type Transporter } from "nodemailer";

// El "cartero" de Vendora: manda correos desde la cuenta de Gmail del equipo.
// Necesita dos variables en .env.local y en Vercel (nunca en el código):
//   GMAIL_USER          → el correo de Gmail que envía (por ejemplo vendora.equipo@gmail.com)
//   GMAIL_APP_PASSWORD  → la "contraseña de aplicación" de 16 letras que da Google
// Si faltan, Vercel no se cae: simplemente no se manda el correo.

const URL_APP = "https://four-ship-vendora.vercel.app";
const VERDE = "#1E7A5F";
const OSCURO = "#12352B";

const esc = (t: string) =>
  t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
export const correoValido = (c: unknown): c is string =>
  typeof c === "string" && c.length <= 120 && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(c);
const pesos = (n: number) => "$" + Math.round(n).toLocaleString("es-CO");
const fechaCO = (d: Date | number) =>
  new Date(d).toLocaleString("es-CO", { timeZone: "America/Bogota", dateStyle: "long", timeStyle: "short" });
const fechaCorta = (d: Date | number) =>
  new Date(d).toLocaleDateString("es-CO", { timeZone: "America/Bogota", dateStyle: "long" });

// Si no ponen GMAIL_USER, los correos salen desde la cuenta del equipo.
const remitente = () => process.env.GMAIL_USER?.trim() || "fourship.vendora@gmail.com";

let cartero: Transporter | null = null;
function carteroGmail() {
  const user = remitente();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) return null;
  cartero ??= nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
  return cartero;
}

// Marco común de todos los correos: logo, saludo, contenido, botón y pie.
function plantilla(o: { titulo: string; saludo: string; cuerpo: string; boton?: { texto: string; link: string }; nota?: string }) {
  const boton = o.boton
    ? `<p style="margin:26px 0 6px"><a href="${o.boton.link}" style="background:${VERDE};color:#fff;text-decoration:none;font-weight:700;padding:13px 24px;border-radius:12px;display:inline-block">${esc(o.boton.texto)}</a></p>`
    : "";
  const nota = o.nota ? `<p style="color:#5b6b66;font-size:13px;margin:22px 0 0">${o.nota}</p>` : "";
  return `<!doctype html><html lang="es"><body style="margin:0;background:#F3F7F5;font-family:Segoe UI,Arial,sans-serif;color:${OSCURO}">
<div style="max-width:560px;margin:0 auto;padding:28px 16px">
 <div style="background:linear-gradient(135deg,${OSCURO},${VERDE} 60%,#2FB383);border-radius:18px 18px 0 0;padding:22px 26px;color:#fff">
  <div style="font-size:22px;font-weight:800;letter-spacing:-.3px">Vendora</div>
  <div style="font-size:13px;opacity:.85">Tus clientes vuelven, tus ventas crecen</div>
 </div>
 <div style="background:#fff;border-radius:0 0 18px 18px;padding:26px;box-shadow:0 6px 24px rgba(18,53,43,.08)">
  <h1 style="font-size:21px;margin:0 0 14px">${esc(o.titulo)}</h1>
  <p style="margin:0 0 12px;font-size:15px">${o.saludo}</p>
  <div style="font-size:15px;line-height:1.55">${o.cuerpo}</div>
  ${boton}${nota}
 </div>
 <p style="text-align:center;color:#7a8a85;font-size:12px;margin:18px 0 0;line-height:1.5">
  Vendora · Hecho en NEXT · Colombia<br>
  ¿Dudas? WhatsApp <a href="https://wa.me/573106263298" style="color:${VERDE}">+57 310 626 3298</a> · <a href="https://wa.me/573004208511" style="color:${VERDE}">+57 300 420 8511</a> · Instagram <a href="https://www.instagram.com/fourshipvendora/" style="color:${VERDE}">@fourshipvendora</a>
 </p>
</div></body></html>`;
}

const fila = (k: string, v: string) =>
  `<tr><td style="padding:8px 0;color:#5b6b66;border-bottom:1px solid #EEF2F0">${k}</td><td style="padding:8px 0;text-align:right;font-weight:700;border-bottom:1px solid #EEF2F0">${v}</td></tr>`;

export type Resultado = { enviado: boolean; error?: string };
async function enviar(para: string, asunto: string, html: string, texto: string): Promise<Resultado> {
  const c = carteroGmail();
  if (!c) return { enviado: false, error: "faltan-claves" };
  if (!correoValido(para)) return { enviado: false, error: "correo-no-valido" };
  try {
    await c.sendMail({ from: `"Vendora" <${remitente()}>`, to: para, subject: asunto, html, text: texto });
    return { enviado: true };
  } catch (e) {
    // Sin datos personales en el registro: solo el código del error (por ejemplo EAUTH = contraseña mala).
    const codigo = String((e as { code?: string })?.code || (e as Error)?.name || "error");
    console.error("[correo] no se pudo enviar:", codigo);
    return { enviado: false, error: codigo };
  }
}

// Espera el envío, pero máximo unos segundos, para que entrar o pagar nunca se quede pegado.
export const conTiempo = (p: Promise<Resultado>, ms = 5000) =>
  Promise.race([p, new Promise<Resultado>((ok) => setTimeout(() => ok({ enviado: false, error: "tiempo" }), ms))]);

// Estado de las claves (sin mostrarlas): sirve para revisar la configuración.
export const estadoClaves = () => ({
  usuario: remitente(),
  usuarioEsCorreo: correoValido(remitente()),
  contrasena: !!process.env.GMAIL_APP_PASSWORD,
  letrasContrasena: process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "").length ?? 0,
});

// Correo de prueba: solo a la propia cuenta de quien inició sesión.
export function correoPrueba(para: string, nombre?: string | null) {
  const html = plantilla({
    titulo: "Correo de prueba",
    saludo: hola(nombre),
    cuerpo: `<p style="margin:0">Si lees esto, los correos de Vendora están funcionando. ✅</p>`,
  });
  return enviar(para, "Prueba de correos de Vendora", html, "Si lees esto, los correos de Vendora están funcionando.");
}

const hola = (nombre?: string | null) => (nombre ? `Hola, <strong>${esc(nombre)}</strong>:` : "¡Hola!");

// 1) Bienvenida: la primera vez que alguien crea su cuenta.
export function correoBienvenida(para: string, nombre?: string | null) {
  const html = plantilla({
    titulo: "¡Bienvenido al equipo Vendora! 🎉",
    saludo: hola(nombre),
    cuerpo: `<p style="margin:0 0 12px">Qué alegría tenerte aquí. Desde hoy tu negocio tiene un solo lugar para todo:</p>
<ul style="margin:0 0 12px;padding-left:20px">
 <li>Registrar ventas en 3 pasos.</li>
 <li>Saber quiénes son tus mejores clientes y escribirles por WhatsApp.</li>
 <li>Controlar inventario, gastos y empleados.</li>
 <li>Ver si estás ganando o perdiendo, con recomendaciones según tus números.</li>
</ul>
<p style="margin:0">Además, la asesora de voz (abajo a la derecha) te ayuda a agregar clientes, productos, proveedores y gastos con solo pedírselo.</p>`,
    boton: { texto: "Entrar a mi negocio", link: `${URL_APP}/app` },
    nota: "Recibiste este correo porque creaste una cuenta en Vendora.",
  });
  return enviar(para, "¡Bienvenido al equipo Vendora!", html,
    `Bienvenido al equipo Vendora. Entra a tu negocio aquí: ${URL_APP}/app`);
}

// 2) Aviso de inicio de sesión: cada vez que alguien entra a su cuenta.
export function correoInicioSesion(para: string, nombre?: string | null, cuando: Date = new Date()) {
  const html = plantilla({
    titulo: "Iniciaste sesión en Vendora",
    saludo: hola(nombre),
    cuerpo: `<p style="margin:0 0 12px">Alguien entró a tu cuenta de Vendora el <strong>${fechaCO(cuando)}</strong> (hora de Colombia).</p>
<p style="margin:0">Si fuiste tú, no tienes que hacer nada. Si no fuiste tú, escríbenos de inmediato por WhatsApp para proteger tu cuenta.</p>`,
    boton: { texto: "Ir a Vendora", link: `${URL_APP}/app` },
    nota: "Te avisamos cada vez que entras para cuidar la información de tu negocio.",
  });
  return enviar(para, "Nuevo inicio de sesión en Vendora", html,
    `Iniciaste sesión en Vendora el ${fechaCO(cuando)}. Si no fuiste tú, escríbenos por WhatsApp: +57 310 626 3298.`);
}

// 3) Confirmación de compra: recibo del plan pagado.
export function correoCompra(
  para: string,
  d: { nombre?: string | null; negocio?: string | null; plan: string; ciclo: "mes" | "anual"; valor: number; fecha: string; vence: number; ref: string; metodo: string; modo?: "prueba" | "real" },
) {
  const nombrePlan = "Plan " + d.plan.charAt(0).toUpperCase() + d.plan.slice(1);
  const ciclo = d.ciclo === "anual" ? "Anual (pagas 10 meses, te regalamos 2)" : "Mensual";
  const prueba =
    d.modo === "prueba"
      ? `<p style="background:#FFF7E0;border-radius:10px;padding:10px 12px;font-size:13px;margin:14px 0 0"><strong>Modo de prueba:</strong> este pago se hizo en modo de prueba y no se cobró plata de verdad.</p>`
      : "";
  const html = plantilla({
    titulo: "¡Tu compra quedó confirmada! ✅",
    saludo: hola(d.nombre),
    cuerpo: `<p style="margin:0 0 14px">Gracias por confiar en Vendora${d.negocio ? ` para <strong>${esc(d.negocio)}</strong>` : ""}. Tu pago fue aprobado y tu plan ya está activo. ¡Bienvenido al equipo!</p>
<table style="width:100%;border-collapse:collapse;font-size:14px">
 ${fila("Plan", esc(nombrePlan))}
 ${fila("Ciclo", esc(ciclo))}
 ${fila("Valor pagado", pesos(d.valor) + " COP")}
 ${fila("Medio de pago", esc(d.metodo))}
 ${fila("Fecha", fechaCO(new Date(d.fecha)))}
 ${fila("Activo hasta", fechaCorta(d.vence))}
 ${fila(d.modo === "prueba" ? "Referencia" : "Referencia Wompi", esc(d.ref))}
</table>${prueba}`,
    boton: { texto: "Empezar a usar mi plan", link: `${URL_APP}/app` },
    nota: "Guarda este correo como comprobante de tu compra. Vendora nunca guarda los datos de tu tarjeta ni de tu banco.",
  });
  return enviar(para, `Confirmación de compra · ${nombrePlan} de Vendora`, html,
    `Tu compra quedó confirmada. ${nombrePlan} (${ciclo}) por ${pesos(d.valor)} COP. Activo hasta ${fechaCorta(d.vence)}. Referencia: ${d.ref}.`);
}
