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
  const PLANES = ['negocio'];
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
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return 'Listo: Le mostré la sección de ' + destino + ' en esta misma página.'; }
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
    const CSS = '.launcher,button.w-12.h-12.rounded-full{position:relative;touch-action:none;transition:transform .3s cubic-bezier(.2,.7,.2,1);box-shadow:0 0 0 2px rgba(95,211,168,.6),0 12px 30px -8px rgba(30,122,95,.7);' + (quieto ? '' : 'animation:vLatido 2.6s ease-in-out infinite,vSalta 7s ease-in-out 2s infinite;') + '}'
      + '.launcher:hover,button.w-12.h-12.rounded-full:hover{transform:translateY(-4px) scale(1.04);animation-play-state:paused}'
      + '.launcher button{transition:transform .2s,filter .2s}.launcher button:hover{transform:scale(1.06);filter:brightness(1.12)}.launcher button:active{transform:scale(.94)}'
      // El cuadro grande que se abre, un poco más pequeño (ElevenLabs lo trae de 400 × 550).
      + '.sheet[data-variant=compact]{max-width:330px!important;max-height:min(450px,calc(100% - 80px))!important}.sheet[data-variant=expanded]{max-width:480px!important;max-height:min(600px,calc(100% - 80px))!important}'
      + '@keyframes vLatido{0%,100%{box-shadow:0 0 0 2px rgba(95,211,168,.55),0 0 0 0 rgba(95,211,168,.5),0 12px 30px -8px rgba(30,122,95,.7)}60%{box-shadow:0 0 0 2px rgba(95,211,168,.95),0 0 0 16px rgba(95,211,168,0),0 12px 30px -8px rgba(30,122,95,.7)}}'
      + '@keyframes vSalta{0%,88%,100%{translate:0 0}91%{translate:0 -8px}94%{translate:0 0}96%{translate:0 -4px}}';
    let n = 0;
    const t = setInterval(() => {
      const sr = a.shadowRoot; n++;
      if (sr && !sr.getElementById('vEstilo')) { const st = document.createElement('style'); st.id = 'vEstilo'; st.textContent = CSS; sr.appendChild(st); }
      if (sr && sr.querySelector('.launcher,button.w-12.h-12.rounded-full,.sheet')) { clearInterval(t); flotante(a); saludo(); }
      else if (n > 120) clearInterval(t);
    }, 500);
    function saludo() {
      if (sessionStorage.getItem('vendora.saludoVoz') || pagina === 'iniciar_sesion' || FLOTA.mini) return;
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


  // ---------- Asesora flotante: se puede arrastrar a cualquier lugar y minimizar a una bolita ----------
  // Se mueve toda la asesora con un desplazamiento (--vozX, --vozY) desde su esquina de abajo a la derecha.
  // Minimizar solo la esconde (no la apaga): si hay una llamada, sigue sonando.
  // Lo que escoge la persona se guarda en este navegador (sessionStorage) mientras navega.
  const FLOTA = { x: 0, y: 0, mini: false, arrastrado: 0 };
  try {
    const p = JSON.parse(sessionStorage.getItem('vendora.vozPos') || 'null');
    if (p && isFinite(p.x) && isFinite(p.y)) { FLOTA.x = p.x; FLOTA.y = p.y; }
    FLOTA.mini = sessionStorage.getItem('vendora.vozMini') === '1';
  } catch (e) {}
  const desdeMet = pagina === 'iniciar_sesion' ? 'entrar' : pagina;

  const FLOTA_CSS = '#asistenteVoz,.voz-saludo,#vozWsp{translate:var(--vozX,0px) var(--vozY,0px)}'
    // La asesora queda por encima del botón de Instagram: al abrirla, Instagram se queda detrás.
    + '#asistenteVoz{z-index:2147483001}'
    + '#asistenteVoz.voz-oculta{visibility:hidden}'
    + '.voz-min{position:fixed;left:0;top:0;z-index:2147483646;width:30px;height:30px;padding:0;border:2px solid #fff;border-radius:50%;background:#000;color:#fff;font:700 20px/1 system-ui,sans-serif;display:grid;place-items:center;cursor:pointer;box-shadow:0 0 0 1px rgba(0,0,0,.25),0 4px 12px rgba(0,0,0,.35)}'
    + '.voz-min:hover{background:#222}'
    + '.voz-bola{position:fixed;right:var(--vozBR,32px);bottom:var(--vozBB,32px);translate:var(--vozX,0px) var(--vozY,0px);z-index:2147483646;width:46px;height:46px;padding:0;border:2px solid #fff;border-radius:50%;cursor:grab;touch-action:none;display:grid;place-items:center;background:#000;box-shadow:0 0 0 1px rgba(0,0,0,.25),0 8px 20px -6px rgba(0,0,0,.55);transition:transform .2s}'
    + '.voz-bola:hover{transform:scale(1.06)}.voz-bola:active{cursor:grabbing}'
    + '.voz-min[hidden],.voz-bola[hidden]{display:none}'
    + '.voz-min:focus-visible,.voz-bola:focus-visible{outline:3px solid #7FD3B0;outline-offset:3px}'
    + '@media print{.voz-min,.voz-bola{display:none}}';

  function flotante(w) {
    if (document.getElementById('vozBola')) return;
    const raiz = document.documentElement.style;
    const caja = () => { const sr = w.shadowRoot; return sr && (sr.querySelector('.launcher,button.w-12.h-12.rounded-full') || sr.querySelector('.overlay > div')); };

    // La bolita sale en la misma esquina donde está el botón de la asesora.
    const c0 = caja(), r0 = c0 && c0.getBoundingClientRect();
    if (r0 && r0.width) {
      raiz.setProperty('--vozBR', Math.max(8, Math.round(innerWidth - (r0.right - FLOTA.x))) + 'px');
      raiz.setProperty('--vozBB', Math.max(8, Math.round(innerHeight - (r0.bottom - FLOTA.y))) + 'px');
    }

    const min = document.createElement('button');
    min.type = 'button'; min.className = 'voz-min'; min.id = 'vozMin';
    min.setAttribute('aria-label', 'Minimizar la asesora'); min.title = 'Minimizar';
    min.textContent = '–';
    const bola = document.createElement('button');
    bola.type = 'button'; bola.className = 'voz-bola'; bola.id = 'vozBola';
    bola.setAttribute('aria-label', 'Abrir la asesora de voz'); bola.title = 'Abrir la asesora (puedes arrastrarla)';
    bola.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
    document.body.append(min, bola);

    const guardar = () => { try { sessionStorage.setItem('vendora.vozPos', JSON.stringify({ x: FLOTA.x, y: FLOTA.y })); sessionStorage.setItem('vendora.vozMini', FLOTA.mini ? '1' : ''); } catch (e) {} };
    function ubicarMin() {
      if (FLOTA.mini) return;
      const r = zona();
      if (!r || r.right - r.left <= 0) { min.hidden = true; return; }
      min.hidden = false;
      min.style.transform = 'translate(' + Math.round(Math.max(2, r.left - 10)) + 'px,' + Math.round(Math.max(2, r.top - 10)) + 'px)';
    }
    function aplicar() {
      raiz.setProperty('--vozX', Math.round(FLOTA.x) + 'px');
      raiz.setProperty('--vozY', Math.round(FLOTA.y) + 'px');
      ubicarMin();
    }
    // Que nunca quede por fuera de la pantalla.
    // Todo lo que se ve de la asesora (el botón, y el cuadro cuando se abre o está en llamada).
    function zona() {
      const sr = w.shadowRoot;
      const els = sr ? [...sr.querySelectorAll('.overlay > :not(p)')] : [];
      const c = caja(); if (c) els.push(c);
      let r = null;
      for (const el of els) {
        const b = el.getBoundingClientRect();
        if (!b.width || !b.height) continue;
        const cs = getComputedStyle(el), pa = el.parentElement && getComputedStyle(el.parentElement);
        if (cs.visibility === 'hidden' || cs.opacity === '0' || (pa && pa.opacity === '0')) continue;
        r = r ? { left: Math.min(r.left, b.left), top: Math.min(r.top, b.top), right: Math.max(r.right, b.right), bottom: Math.max(r.bottom, b.bottom) } : { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
      }
      return r;
    }
    function encajar() {
      if (FLOTA.moviendo) return;
      const r = FLOTA.mini ? bola.getBoundingClientRect() : zona();
      if (!r || r.right - r.left <= 0) return;
      const m = 8;
      let dx = 0, dy = 0;
      if (r.right > innerWidth - m) dx = innerWidth - m - r.right;
      if (r.left + dx < m) dx = m - r.left;
      if (r.bottom > innerHeight - m) dy = innerHeight - m - r.bottom;
      if (r.top + dy < m) dy = m - r.top;
      if (dx || dy) { FLOTA.x += dx; FLOTA.y += dy; aplicar(); guardar(); }
    }
    function mostrar(mini) {
      FLOTA.mini = mini;
      w.classList.toggle('voz-oculta', mini);
      bola.hidden = !mini;
      min.hidden = mini;
      document.querySelectorAll('.voz-saludo').forEach((g) => g.remove());
      aplicar(); encajar(); guardar();
    }

    // Arrastrar con el dedo o el mouse. Un toque sin mover sigue funcionando normal.
    function arrastrable(el) {
      let ini = null, movido = false;
      el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        const t = e.composedPath()[0];
        if (t && /^(INPUT|TEXTAREA|SELECT|A)$/.test(t.tagName)) return;
        ini = { x: e.clientX, y: e.clientY, px: FLOTA.x, py: FLOTA.y, id: e.pointerId };
        movido = false;
      });
      addEventListener('pointermove', (e) => {
        if (!ini || e.pointerId !== ini.id) return;
        const dx = e.clientX - ini.x, dy = e.clientY - ini.y;
        if (!movido && Math.hypot(dx, dy) < 6) return;
        movido = true; FLOTA.moviendo = true;
        FLOTA.x = ini.px + dx; FLOTA.y = ini.py + dy;
        aplicar();
      });
      const soltar = (e) => {
        if (!ini || e.pointerId !== ini.id) return;
        ini = null; FLOTA.moviendo = false;
        if (movido) { FLOTA.arrastrado = Date.now(); encajar(); guardar(); }
      };
      addEventListener('pointerup', soltar);
      addEventListener('pointercancel', soltar);
    }
    arrastrable(w);
    arrastrable(bola);
    // Si la persona arrastró, ese "soltar" no cuenta como toque.
    addEventListener('click', (e) => {
      if (Date.now() - FLOTA.arrastrado > 350) return;
      const camino = e.composedPath();
      if (camino.includes(w) || camino.includes(bola)) { e.stopPropagation(); e.preventDefault(); }
    }, true);

    min.addEventListener('click', () => { mostrar(true); if (window.vmet) vmet('asistente_minimizado', { desde: desdeMet }); bola.focus(); });
    bola.addEventListener('click', () => { mostrar(false); });

    addEventListener('resize', () => { encajar(); ubicarMin(); });
    const c = caja();
    // Cuando la asesora se abre, crece o cambia (por ejemplo, al empezar a hablar), se acomoda hacia adentro de la pantalla.
    let pend = false;
    const revisar = () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; encajar(); ubicarMin(); if (w.shadowRoot && w.shadowRoot.querySelector('.sheet')) document.querySelectorAll('.voz-saludo').forEach((g) => g.remove()); }); };
    if (c && window.ResizeObserver) new ResizeObserver(revisar).observe(c);
    if (w.shadowRoot && window.MutationObserver) new MutationObserver(revisar).observe(w.shadowRoot, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'data-hidden'] });
    if (w.shadowRoot) w.shadowRoot.addEventListener('transitionend', revisar);
    setInterval(revisar, 700); // por si acaso
    mostrar(FLOTA.mini);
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
    // Desde el principio sale donde la dejó la persona (y escondida si la minimizó).
    const st = document.createElement('style'); st.id = 'vozFlotaCss'; st.textContent = FLOTA_CSS; document.head.appendChild(st);
    document.documentElement.style.setProperty('--vozX', Math.round(FLOTA.x) + 'px');
    document.documentElement.style.setProperty('--vozY', Math.round(FLOTA.y) + 'px');
    if (FLOTA.mini) w.classList.add('voz-oculta');
    const attrs = {
      'agent-id': AGENTE,
      'override-language': 'es',
      'action-text': pagina === 'app' ? '¿Dudas con tu plan o el pago?' : '¿Dudas? Habla con nosotros',
      'start-call-text': 'Hablar con la asesora',
      'end-call-text': 'Terminar',
      'expand-text': 'Abrir',
      'avatar-orb-color-1': '#7FD3B0',
      'avatar-orb-color-2': '#12352B',
      // En el celular se abre como cuadro flotante, no a pantalla completa.
      'mobile-fullscreen': 'false',
    };
    // En pantallas pequeñas se quita el botón de agrandar (en el celular agrandar es pantalla completa).
    if (window.innerWidth < 768) attrs['show-resize-button'] = 'false';
    // Los textos del botón se muestran en el idioma escogido (la voz sigue en español).
    const tr = (t) => (window.vdIdioma ? window.vdIdioma.t(t) : t);
    ['action-text', 'start-call-text', 'end-call-text', 'expand-text'].forEach((k) => { attrs[k] = tr(attrs[k]); });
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
