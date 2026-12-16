// Métricas de Vendora (PostHog): el "contador del local".
// Cuenta visitas, clics y los eventos propios de la app (venta registrada, pantalla abierta,
// inventario ajustado y mensaje a un cliente). Nunca manda nombres, correos ni celulares:
// los textos de la página se ocultan y a cada negocio se le reconoce solo por su id interno.
// La clave "phc_..." es pública por diseño: solo sirve para enviar datos, no para leerlos.
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group identify setPersonProperties alias get_distinct_id".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

posthog.init('phc_uNmh5BkvA9cMViMUWjEVnSEKUwbJpPz3x2T8FanUGeXA', {
  api_host: 'https://us.i.posthog.com',
  defaults: '2025-05-24',
  person_profiles: 'identified_only',
  mask_all_text: true,              // no manda los textos de la página (nombres de clientes, productos…)
  mask_all_element_attributes: true,
  disable_session_recording: true,  // no graba la pantalla: ahí se ven datos de los clientes
});

// Para usar desde la app: vmet('venta_registrada', { total: 50000 })
window.vmet = function (evento, datos) {
  try { window.posthog.capture(evento, datos || {}); } catch (e) {}
};
// Reconoce al negocio solo por su id interno de la cuenta (nada de nombres ni correos).
window.vmetQuien = function (id) {
  try { if (id) window.posthog.identify(id); } catch (e) {}
};
window.vmetSalir = function () {
  try { window.posthog.reset(); } catch (e) {}
};
