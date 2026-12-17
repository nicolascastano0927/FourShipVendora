// Botón de Instagram de Vendora (@fourshipvendora) en la bienvenida y en la app.
// Va abajo a la izquierda para no chocar con la asesora de voz (abajo a la derecha).
(() => {
  if (window.__vendoraIg) return;
  window.__vendoraIg = true;

  const USUARIO = 'fourshipvendora';
  const LINK = 'https://www.instagram.com/' + USUARIO + '/';
  const desde = location.pathname.startsWith('/app') ? 'app' : 'bienvenida';

  function montar() {
    const css = document.createElement('style');
    css.textContent = `
#vendoraIg{position:fixed;left:18px;bottom:18px;z-index:2147483000;display:flex;align-items:center;gap:2px;
 padding:7px 10px 7px 7px;border-radius:999px;background:#fff;color:#1d1d1f;text-decoration:none;
 font:600 14px/1.15 system-ui,-apple-system,'Segoe UI',sans-serif;box-shadow:0 6px 22px rgba(0,0,0,.18);
 border:1px solid rgba(0,0,0,.06);transition:transform .2s ease,box-shadow .2s ease}
#vendoraIg:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(0,0,0,.24)}
#vendoraIg .ig-a{display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none;border-radius:999px}
#vendoraIg .ig-a:focus-visible,#vendoraIg .ig-x:focus-visible{outline:3px solid #7FD3B0;outline-offset:3px}
#vendoraIg.mini{padding:6px}#vendoraIg.mini .ig-t,#vendoraIg.mini .ig-x{display:none}
#vendoraIg .ig-i{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;flex:none;
 background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fdf497 5%,#fd5949 45%,#d6249f 60%,#285AEB 90%)}
#vendoraIg .ig-t{display:flex;flex-direction:column}
#vendoraIg small{font-weight:500;font-size:12px;opacity:.7}
#vendoraIg .ig-x{margin-left:4px;border:0;background:none;color:inherit;opacity:.45;font:700 16px/1 system-ui;cursor:pointer;padding:4px}
#vendoraIg .ig-x:hover{opacity:.9}
@media (prefers-color-scheme:dark){#vendoraIg{background:#1f2a26;color:#f1f5f3;border-color:rgba(255,255,255,.08)}}

@media (max-width:640px){#vendoraIg{padding:6px;left:12px;bottom:12px}#vendoraIg .ig-t,#vendoraIg .ig-x{display:none}#vendoraIg .ig-i{width:42px;height:42px}}
@media print{#vendoraIg{display:none}}`;
    document.head.appendChild(css);

    // Caja con el link a Instagram y una X que achica el botón a solo el ícono.
    const box = document.createElement('div');
    box.id = 'vendoraIg';
    box.innerHTML =
      '<a class="ig-a" href="' + LINK + '" target="_blank" rel="noopener" aria-label="Síguenos en Instagram: @' + USUARIO + '">' +
      '<span class="ig-i"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#fff" stroke="none"/></svg></span>' +
      '<span class="ig-t"><span>Síguenos en Instagram</span><small>@' + USUARIO + '</small></span></a>' +
      '<button type="button" class="ig-x" aria-label="Achicar el botón de Instagram">×</button>';
    const mini = () => { box.classList.add('mini'); };
    box.querySelector('.ig-x').addEventListener('click', () => {
      mini();
      try { sessionStorage.setItem('vendora.igMini', '1'); } catch (err) {}
    });
    box.querySelector('.ig-a').addEventListener('click', () => { if (window.vmet) vmet('instagram_clic', { desde }); });
    try { if (sessionStorage.getItem('vendora.igMini')) mini(); } catch (err) {}
    document.body.appendChild(box);

    // En la app hay un menú lateral a la izquierda: el botón se corre para no taparlo.
    if (desde === 'app') {
      const ubicar = () => {
        const side = document.querySelector('.side');
        const r = side && side.getBoundingClientRect();
        const lateral = r && r.width > 0 && r.width < 420 && r.height > innerHeight * 0.6;
        box.style.left = lateral ? Math.round(r.right + 18) + 'px' : '';
      };
      ubicar();
      addEventListener('resize', ubicar);
      addEventListener('hashchange', () => setTimeout(ubicar, 60));
      setTimeout(ubicar, 800);
    }
  }

  if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);
})();
