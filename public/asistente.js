// Asesora de voz de Vendora (Capa 5 · ElevenLabs), en todas las pantallas: bienvenida, iniciar sesión, la app y el pago.
// El id del agente es público por diseño (se ve en la página): no es una clave secreta.
// Las indicaciones y la herramienta "redirigir" del agente están en docs/agente-de-voz.md.
(() => {
  if (window.__vendoraVoz) return;
  window.__vendoraVoz = true;

  const AGENTE = 'agent_9001ma21m5eze9ss2qdw3g20pmh9';
  const WSP = '573106263298'; // WhatsApp de ayuda: +57 310 626 3298
  const ruta = location.pathname;
  const pagina = ruta.startsWith('/app') ? 'app' : ruta.startsWith('/entrar') ? 'iniciar_sesion' : 'bienvenida';
  const enInicio = pagina === 'bienvenida';
  const PLANES = ['emprende', 'negocio', 'crece'];
  const SECCIONES = { video: 'video', funciones: 'funciones', calculadora: 'calculadora', preguntas: 'preguntas', planes: 'precios' };

  const ir = (url) => setTimeout(() => { location.href = url; }, 1800); // deja que la asesora termine su frase

  // Si el navegador bloquea la ventana de WhatsApp, queda un botón visible para abrirlo con un toque.
  function botonWhatsApp(link) {
    let b = document.getElementById('vozWsp');
    if (!b) {
      b = document.createElement('a');
      b.id = 'vozWsp';
      b.target = '_blank';
      b.rel = 'noopener';
      b.textContent = 'Escribir por WhatsApp a Vendora';
      b.style.cssText = 'position:fixed;right:20px;bottom:150px;z-index:2147483646;background:#25D366;color:#06281a;font:700 15px/1.2 system-ui,sans-serif;padding:12px 16px;border-radius:999px;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.25)';
      b.addEventListener('click', () => setTimeout(() => b.remove(), 300));
      document.body.appendChild(b);
    }
    b.href = link;
  }

  // Lo que pasa cuando la asesora usa la herramienta "redirigir".
  function redirigir(p) {
    p = p || {};
    const destino = String(p.destino || '').toLowerCase().trim();
    if (window.vmet) vmet('asistente_voz_redirige', { destino, desde: pagina });

    if (destino === 'whatsapp') {
      const link = 'https://wa.me/' + WSP + '?text=' + encodeURIComponent('Hola, necesito ayuda con Vendora');
      const w = window.open(link, '_blank', 'noopener');
      botonWhatsApp(link);
      return (w ? 'Listo: abrí WhatsApp en otra pestaña.' : 'El navegador no dejó abrir WhatsApp solo.')
        + ' También dejé un botón verde en la pantalla. El número es +57 310 626 3298.';
    }

    if (destino === 'pagar') {
      const plan = PLANES.includes(String(p.plan).toLowerCase()) ? String(p.plan).toLowerCase() : 'negocio';
      const ciclo = String(p.ciclo).toLowerCase() === 'anual' ? 'anual' : 'mes';
      if (pagina === 'app' && escogerPlan(plan, ciclo)) return 'Listo: abrí el pago del plan ' + plan + ' (' + ciclo + ').';
      try { sessionStorage.setItem('vendora.agentePlan', JSON.stringify({ plan, ciclo })); } catch (e) {}
      ir('/app#planes');
      return 'Listo: la llevo al pago del plan ' + plan + '. Al cambiar de página la conversación se cierra.';
    }

    if (destino === 'planes' && pagina === 'app') { location.hash = '#planes'; return 'Listo: abrí los planes y precios.'; }

    if (SECCIONES[destino]) {
      const id = SECCIONES[destino];
      const el = enInicio && document.getElementById(id);
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return 'Listo: le mostré la sección de ' + destino + ' en esta misma página.'; }
      ir('/#' + id);
      return 'Listo: la llevo a la sección de ' + destino + '. Al cambiar de página la conversación se cierra.';
    }

    const PAGINAS = { inicio: '/', iniciar_sesion: '/entrar', demo: '/app#demo', app: '/app' };
    if (PAGINAS[destino]) {
      if (destino === 'demo' && pagina === 'app') { location.hash = '#demo'; return 'Listo: abrí el demo.'; }
      ir(PAGINAS[destino]);
      return 'Listo: la llevo a ' + destino.replace('_', ' ') + '. Al cambiar de página la conversación se cierra.';
    }

    return 'No conozco ese destino. Puedo llevarla a: planes, pagar, iniciar_sesion, demo, video, funciones, calculadora, preguntas, inicio, app o whatsapp.';
  }

  // En la app: escoge el plan y el ciclo con los mismos botones que tocaría la persona.
  function escogerPlan(plan, ciclo) {
    if (location.hash !== '#planes') location.hash = '#planes';
    let intentos = 0;
    const t = setInterval(() => {
      const c = document.querySelector('[data-pay="ciclo"][data-v="' + ciclo + '"]');
      const b = document.querySelector('[data-pay="pick"][data-v="' + plan + '"]');
      if (b || ++intentos > 30) {
        clearInterval(t);
        if (c) c.click();
        setTimeout(() => { const b2 = document.querySelector('[data-pay="pick"][data-v="' + plan + '"]'); if (b2) b2.click(); }, 150);
      }
    }, 150);
    return true;
  }

  function montar() {
    // Si la asesora mandó a la persona a pagar desde otra página, aquí se abre el plan que pidió.
    if (pagina === 'app') {
      let v = null;
      try { v = JSON.parse(sessionStorage.getItem('vendora.agentePlan') || 'null'); sessionStorage.removeItem('vendora.agentePlan'); } catch (e) {}
      if (v && PLANES.includes(v.plan)) setTimeout(() => escogerPlan(v.plan, v.ciclo === 'anual' ? 'anual' : 'mes'), 600);
    }

    const w = document.createElement('elevenlabs-convai');
    w.id = 'asistenteVoz';
    const attrs = {
      'agent-id': AGENTE,
      'override-language': 'es',
      'action-text': pagina === 'app' ? '¿Dudas con tu plan o el pago?' : '¿Dudas? Habla con nosotros',
      'start-call-text': 'Hablar con la asesora',
      'end-call-text': 'Terminar',
      'expand-text': 'Abrir',
      'avatar-orb-color-1': '#7FD3B0',
      'avatar-orb-color-2': '#12352B',
    };
    for (const k in attrs) w.setAttribute(k, attrs[k]);
    // Al empezar la llamada se le entrega a la asesora la herramienta para redirigir.
    w.addEventListener('elevenlabs-convai:call', (e) => {
      if (window.vmet) vmet('asistente_voz_abierto', { desde: pagina });
      e.detail.config.clientTools = { redirigir };
    });
    document.body.appendChild(w);

    if (!document.querySelector('script[src*="convai-widget-embed"]')) {
      const s = document.createElement('script');
      s.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed';
      s.async = true;
      document.body.appendChild(s);
    }
  }

  if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);
})();
