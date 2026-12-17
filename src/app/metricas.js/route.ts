// Métricas de Vendora (PostHog): el "contador del local".
// Sirve /metricas.js, el archivo que cargan la app (vendora.html) y la bienvenida (inicio.html).
// Cuenta visitas, clics y los eventos propios de la app (ver docs/metricas.md).
// La clave sale de las variables de entorno NEXT_PUBLIC_POSTHOG_KEY y NEXT_PUBLIC_POSTHOG_HOST
// (en .env.local y en Vercel). Es pública por diseño: solo sirve para enviar datos, no para leerlos.
// Privacidad: nunca se mandan nombres, correos ni celulares. Los textos de la página se ocultan,
// la grabación de pantalla está apagada y cada negocio se reconoce solo por su id interno.

const SNIPPET = `!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group identify setPersonProperties alias get_distinct_id".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);`;

// Funciones que usa la app. Si PostHog no está configurado, no hacen nada (la app sigue igual).
const AYUDANTES = `
// En el demo (window.VDEMO) solo se cuentan los eventos del demo y del recorrido,
// para que las ventas de Moda Valentina no se mezclen con las métricas reales.
window.vmet = function (evento, datos) { try { if (window.VDEMO && !/^(demo_|recorrido_)/.test(evento)) return; if (window.posthog) window.posthog.capture(evento, datos || {}); } catch (e) {} };
window.vmetQuien = function (id) { try { if (id && window.posthog) window.posthog.identify(id); } catch (e) {} };
// Solo datos generales del negocio (tipo, plan y si terminó la configuración), nunca datos personales.
// Quedan en la persona de PostHog y viajan con todos sus eventos, para separar gráficas por tipo de negocio.
window.vmetNegocio = function (d) { try { if (window.VDEMO || !window.posthog || !d) return; var p = { tipo_negocio: String(d.tipo_negocio || 'sin_escoger'), plan: String(d.plan || 'sin_plan'), configuracion_lista: !!d.configuracion_lista }; window.posthog.register(p); window.posthog.setPersonProperties(p); } catch (e) {} };
window.vmetSalir = function () { try { if (window.posthog) window.posthog.reset(); } catch (e) {} };
`;

export async function GET() {
  const clave = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
  const opciones = {
    api_host: host,
    defaults: "2025-05-24",
    person_profiles: "identified_only",
    mask_all_text: true, // no manda los textos de la página (nombres de clientes, productos…)
    mask_all_element_attributes: true,
    disable_session_recording: true, // no graba la pantalla: ahí se ven datos de los clientes
  };
  const iniciar = clave ? `${SNIPPET}\nposthog.init(${JSON.stringify(clave)}, ${JSON.stringify(opciones)});\n` : "";
  return new Response(iniciar + AYUDANTES, {
    headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
}
