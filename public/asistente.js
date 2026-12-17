// Asesora de voz de Vendora (Capa 5 · ElevenLabs), en todas las pantallas: bienvenida, iniciar sesión, la app y el pago.
// El id del agente es público por diseño (se ve en la página): no es una clave secreta.
// Las indicaciones y las herramientas del agente ("redirigir", "agregar_cliente", "agregar_gasto",
// "agregar_proveedor", "agregar_producto") están en docs/agente-de-voz.md. Las de agregar usan window.vendoraVoz (public/vendora.html).
(() => {
  if (window.__vendoraVoz) return;
  window.__vendoraVoz = true;

  const AGENTE = 'agent_9001ma21m5eze9ss2qdw3g20pmh9';
  const WSP = '573106263298'; // WhatsApp de ayuda: +57 310 626 3298 (también +57 300 420 8511)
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
      b.style.cssText = 'position:fixed;right:20px;bottom:160px;z-index:2147483646;background:#25D366;color:#06281a;font:700 15px/1.2 system-ui,sans-serif;padding:12px 16px;border-radius:999px;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.25)';
      b.addEventListener('click', () => setTimeout(() => b.remove(), 300));
      document.body.appendChild(b);
    }
    b.href = link;
  }

  // Tareas dentro de la app: guardar un cliente, un gasto o un proveedor.
  // La app revisa los datos obligatorios y responde una frase que la asesora le dice al cliente.
  function tarea(nombre) {
    return (p) => {
      if (pagina !== 'app' || !window.vendoraVoz) {
        return 'Esto solo se puede hacer dentro de la app, con la sesión iniciada. Ofrece llevar al cliente a la app con la herramienta redirigir (destino app).';
      }
      try { return window.vendoraVoz[nombre](p || {}); }
      catch (e) { return 'No se pudo guardar por un error de la app. Pídele que lo haga desde la pantalla o que escriba por WhatsApp.'; }
    };
  }
  const agregar_cliente = tarea('agregarCliente');
  const agregar_gasto = tarea('agregarGasto');
  const agregar_proveedor = tarea('agregarProveedor');
  const agregar_producto = tarea('agregarProducto');

  // Lo que pasa cuando la asesora usa la herramienta "redirigir".
  function redirigir(p) {
    p = p || {};
    const destino = String(p.destino || '').toLowerCase().trim();
    if (window.vmet) vmet('asistente_voz_redirige', { destino, desde: pagina });

    if (destino === 'whatsapp') {
      const link = 'https://wa.me/' + WSP + '?text=' + encodeURIComponent('Hola, necesito ayuda con Vendora');
      const w = window.open(link, '_blank', 'noopener');
      botonWhatsApp(link);
      return (w ? 'Listo: Abrí WhatsApp en otra pestaña.' : 'El navegador no dejó abrir WhatsApp solo.')
        + ' También dejé un botón verde en la pantalla. Los números son +57 310 626 3298 y +57 300 420 8511.';
    }

    if (destino === 'pagar') {
      const plan = PLANES.includes(String(p.plan).toLowerCase()) ? String(p.plan).toLowerCase() : 'negocio';
      const ciclo = String(p.ciclo).toLowerCase() === 'anual' ? 'anual' : 'mes';
      if (pagina === 'app' && escogerPlan(plan, ciclo)) return 'Listo: Abrí el pago del plan ' + plan + ' (' + ciclo + ').';
      try { sessionStorage.setItem('vendora.agentePlan', JSON.stringify({ plan, ciclo })); } catch (e) {}
      ir('/app#planes');
      return 'Listo: La llevo al pago del plan ' + plan + '. Al cambiar de página la conversación se cierra.';
    }

    if (destino === 'planes' && pagina === 'app') { location.hash = '#planes'; return 'Listo: Abrí los planes y precios.'; }

    if (SECCIONES[destino]) {
      const id = SECCIONES[destino];
      const el = enInicio && document.getElementById(id);
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return 'Listo: le mostré la sección de ' + destino + ' en esta misma página.'; }
      ir('/#' + id);
      return 'Listo: La llevo a la sección de ' + destino + '. Al cambiar de página la conversación se cierra.';
    }

    const PAGINAS = { inicio: '/', iniciar_sesion: '/entrar', demo: '/app#demo', app: '/app' };
    if (PAGINAS[destino]) {
      if (destino === 'demo' && pagina === 'app') { location.hash = '#demo'; return 'Listo: Abrí el demo.'; }
      ir(PAGINAS[destino]);
      return 'Listo: La llevo a ' + destino.replace('_', ' ') + '. Al cambiar de página la conversación se cierra.';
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


  // Botón más llamativo (idea del socio): brillo que late, saltito y un globito de saludo la primera vez.
  const SALUDO_CSS = '.voz-saludo{position:fixed;right:24px;bottom:152px;z-index:2147483646;max-width:270px;display:flex;flex-direction:column;gap:.25em;padding:.9em 2.2em .9em 1em;border-radius:16px 16px 4px 16px;background:linear-gradient(135deg,#1E7A5F,#12352B);color:#fff;font:15px/1.35 system-ui,sans-serif;box-shadow:0 16px 40px -10px rgba(0,0,0,.6),0 0 0 1px rgba(95,211,168,.5);opacity:0;transform:translateY(14px) scale(.9);transform-origin:100% 100%;transition:opacity .35s,transform .45s cubic-bezier(.2,1.4,.4,1);pointer-events:none}'
    + '.voz-saludo.ver{opacity:1;transform:none;pointer-events:auto}.voz-saludo b{font-size:1.05em}.voz-saludo span{color:#D7F5E8}'
    + '.voz-saludo::after{content:"";position:absolute;right:26px;bottom:-8px;border:8px solid transparent;border-top-color:#12352B;border-bottom:0}'
    + '.voz-x{position:absolute;top:.35em;right:.45em;width:26px;height:26px;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font-size:1.1em;line-height:1;cursor:pointer}.voz-x:hover{background:rgba(255,255,255,.25)}'
    + '@media(prefers-reduced-motion:reduce){.voz-saludo{transition:opacity .2s}}';

  function llamativo(a) {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tocado = false;
    a.addEventListener('click', () => { tocado = true; });
    const CSS = '.launcher,button.w-12.h-12.rounded-full{position:relative;transition:transform .3s cubic-bezier(.2,.7,.2,1);box-shadow:0 0 0 2px rgba(95,211,168,.6),0 12px 30px -8px rgba(30,122,95,.7);' + (quieto ? '' : 'animation:vLatido 2.6s ease-in-out infinite,vSalta 7s ease-in-out 2s infinite;') + '}'
      + '.launcher:hover,button.w-12.h-12.rounded-full:hover{transform:translateY(-4px) scale(1.04);animation-play-state:paused}'
      + '.launcher button{transition:transform .2s,filter .2s}.launcher button:hover{transform:scale(1.06);filter:brightness(1.12)}.launcher button:active{transform:scale(.94)}'
      + '@keyframes vLatido{0%,100%{box-shadow:0 0 0 2px rgba(95,211,168,.55),0 0 0 0 rgba(95,211,168,.5),0 12px 30px -8px rgba(30,122,95,.7)}60%{box-shadow:0 0 0 2px rgba(95,211,168,.95),0 0 0 16px rgba(95,211,168,0),0 12px 30px -8px rgba(30,122,95,.7)}}'
      + '@keyframes vSalta{0%,88%,100%{translate:0 0}91%{translate:0 -8px}94%{translate:0 0}96%{translate:0 -4px}}';
    let n = 0;
    const t = setInterval(() => {
      const sr = a.shadowRoot; n++;
      if (sr && !sr.getElementById('vEstilo')) { const st = document.createElement('style'); st.id = 'vEstilo'; st.textContent = CSS; sr.appendChild(st); }
      if (sr && sr.querySelector('.launcher,button.w-12.h-12.rounded-full')) { clearInterval(t); saludo(); }
      else if (n > 120) clearInterval(t);
    }, 500);
    function saludo() {
      if (sessionStorage.getItem('vendora.saludoVoz') || pagina === 'iniciar_sesion') return;
      if (!document.getElementById('vozSaludoCss')) { const st = document.createElement('style'); st.id = 'vozSaludoCss'; st.textContent = SALUDO_CSS; document.head.appendChild(st); }
      const g = document.createElement('div'); g.className = 'voz-saludo'; g.setAttribute('role', 'status');
      g.innerHTML = '<button class="voz-x" type="button" aria-label="Cerrar">×</button><b>👋 ¿Tienes dudas?</b><span>' + (pagina === 'app' ? 'Habla con la asesora de Vendora: Te ayuda con tu plan, el pago o cómo usar la app 🎙️' : 'Habla con la asesora de Vendora y te ayuda a escoger tu plan 🎙️') + '</span>';
      document.body.appendChild(g);
      const quitar = () => { g.classList.remove('ver'); sessionStorage.setItem('vendora.saludoVoz', '1'); setTimeout(() => g.remove(), 400); };
      setTimeout(() => { if (tocado) { g.remove(); return; } g.classList.add('ver'); }, 2500);
      setTimeout(quitar, 14000);
      g.querySelector('.voz-x').addEventListener('click', quitar);
      a.addEventListener('click', quitar);
      a.addEventListener('elevenlabs-convai:call', quitar);
    }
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
    // Al empezar la llamada se le entregan a la asesora sus herramientas.
    w.addEventListener('elevenlabs-convai:call', (e) => {
      if (window.vmet) vmet('asistente_voz_abierto', { desde: pagina });
      e.detail.config.clientTools = { redirigir, agregar_cliente, agregar_gasto, agregar_proveedor, agregar_producto };
    });
    document.body.appendChild(w);
    llamativo(w);

    if (!document.querySelector('script[src*="convai-widget-embed"]')) {
      const s = document.createElement('script');
      s.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed';
      s.async = true;
      document.body.appendChild(s);
    }
  }

  if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);
})();
