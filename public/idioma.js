// Cambio de idioma de Vendora (sin servicios externos: todo el diccionario vive aquí).
// El español es el idioma de la app. Cada texto en español se cambia por su traducción.
// Lo que no esté en el diccionario se queda en español. La elección se guarda solo en este aparato.
(function () {
  var LANGS = [
    ['es', 'Español', 'espanol spanish castellano'],
    ['en', 'English', 'ingles english'],
    ['pt', 'Português', 'portugues portuguese brasil'],
    ['fr', 'Français', 'frances francais french'],
    ['de', 'Deutsch', 'aleman german alemania'],
    ['it', 'Italiano', 'italiano italian'],
    ['nl', 'Nederlands', 'holandes neerlandes dutch'],
    ['ca', 'Català', 'catalan catala'],
    ['gl', 'Galego', 'gallego galician'],
    ['eu', 'Euskara', 'vasco euskera basque'],
    ['ro', 'Română', 'rumano romanian'],
    ['pl', 'Polski', 'polaco polish'],
    ['cs', 'Čeština', 'checo czech'],
    ['sk', 'Slovenčina', 'eslovaco slovak'],
    ['hu', 'Magyar', 'hungaro hungarian'],
    ['el', 'Ελληνικά', 'griego greek'],
    ['bg', 'Български', 'bulgaro bulgarian'],
    ['sr', 'Српски', 'serbio serbian'],
    ['hr', 'Hrvatski', 'croata croatian'],
    ['sl', 'Slovenščina', 'esloveno slovenian'],
    ['uk', 'Українська', 'ucraniano ukrainian'],
    ['ru', 'Русский', 'ruso russian'],
    ['lt', 'Lietuvių', 'lituano lithuanian'],
    ['lv', 'Latviešu', 'leton latvian'],
    ['et', 'Eesti', 'estonio estonian'],
    ['fi', 'Suomi', 'finlandes finnish'],
    ['sv', 'Svenska', 'sueco swedish'],
    ['da', 'Dansk', 'danes danish'],
    ['no', 'Norsk', 'noruego norwegian'],
    ['is', 'Íslenska', 'islandes icelandic'],
    ['ga', 'Gaeilge', 'irlandes irish'],
    ['tr', 'Türkçe', 'turco turkish'],
    ['ar', 'العربية', 'arabe arabic'],
    ['he', 'עברית', 'hebreo hebrew'],
    ['fa', 'فارسی', 'persa farsi'],
    ['ur', 'اردو', 'urdu'],
    ['hi', 'हिन्दी', 'hindi india'],
    ['bn', 'বাংলা', 'bengali'],
    ['ta', 'தமிழ்', 'tamil'],
    ['te', 'తెలుగు', 'telugu'],
    ['mr', 'मराठी', 'marathi'],
    ['pa', 'ਪੰਜਾਬੀ', 'panyabi punjabi'],
    ['zh', '中文', 'chino chinese mandarin'],
    ['ja', '日本語', 'japones japanese'],
    ['ko', '한국어', 'coreano korean'],
    ['th', 'ไทย', 'tailandes thai'],
    ['vi', 'Tiếng Việt', 'vietnamita vietnamese'],
    ['id', 'Bahasa Indonesia', 'indonesio indonesian'],
    ['ms', 'Bahasa Melayu', 'malayo malay'],
    ['tl', 'Filipino', 'tagalo filipino'],
    ['sw', 'Kiswahili', 'suajili swahili'],
    ['af', 'Afrikaans', 'afrikaans'],
    ['am', 'አማርኛ', 'amarico amharic'],
    ['qu', 'Runasimi', 'quechua'],
    ['gn', 'Avañe\u2019ẽ', 'guarani']
  ];
  var IDX = { en: 0, pt: 1, fr: 2 };
  // 'texto en español': [English, Português, Français]
  var D = {
    'Planes y pago': ['Plans and payment', 'Planos e pagamento', 'Offres et paiement'],
    'Cerrar sesión': ['Log out', 'Sair', 'Se déconnecter'],
    'Iniciar sesión': ['Log in', 'Entrar', 'Se connecter'],
    '¿Cómo se usa?': ['How does it work?', 'Como se usa?', 'Comment ça marche ?'],
    '+ Registrar venta': ['+ Record sale', '+ Registrar venda', '+ Enregistrer une vente'],
    'Inicio': ['Home', 'Início', 'Accueil'],
    'Registrar venta': ['Record sale', 'Registrar venda', 'Enregistrer une vente'],
    'Clientes': ['Customers', 'Clientes', 'Clients'],
    'Inventario': ['Inventory', 'Estoque', 'Inventaire'],
    'Gastos y empleados': ['Expenses and employees', 'Despesas e funcionários', 'Dépenses et employés'],
    'Cuentas y balance': ['Accounts and balance', 'Contas e balanço', 'Comptes et bilan'],
    'Estudio de mercado': ['Market study', 'Estudo de mercado', 'Étude de marché'],
    'Mensajes WhatsApp': ['WhatsApp messages', 'Mensagens do WhatsApp', 'Messages WhatsApp'],
    'Ventas por canal': ['Sales by channel', 'Vendas por canal', 'Ventes par canal'],
    'Envíos': ['Shipping', 'Envios', 'Expéditions'],
    'Conexiones': ['Connections', 'Conexões', 'Connexions'],
    'Importar y exportar': ['Import and export', 'Importar e exportar', 'Importer et exporter'],
    'Configuración': ['Settings', 'Configurações', 'Paramètres'],
    'Inicio: Cómo va tu negocio': ['Home: How your business is doing', 'Início: Como vai seu negócio', 'Accueil : Où en est ton commerce'],
    'Vender en línea y envíos': ['Sell online and shipping', 'Vender online e envios', 'Vente en ligne et expéditions'],
    'Los datos de tu negocio, tus gastos fijos y tu información.': ['Your business details, your fixed expenses and your information.', 'Os dados do seu negócio, suas despesas fixas e suas informações.', 'Les données de ton commerce, tes dépenses fixes et tes informations.'],
    'Exporta tus datos': ['Export your data', 'Exporte seus dados', 'Exporte tes données'],
    'Tu negocio': ['Your business', 'Seu negócio', 'Ton commerce'],
    'Nombre del negocio *': ['Business name *', 'Nome do negócio *', 'Nom du commerce *'],
    'Tu nombre': ['Your name', 'Seu nome', 'Ton nom'],
    'Ciudad': ['City', 'Cidade', 'Ville'],
    'Tipo de negocio': ['Type of business', 'Tipo de negócio', 'Type de commerce'],
    'Meta de ventas al mes (pesos)': ['Monthly sales goal (pesos)', 'Meta de vendas por mês (pesos)', 'Objectif de ventes par mois (pesos)'],
    'WhatsApp del negocio': ['Business WhatsApp', 'WhatsApp do negócio', 'WhatsApp du commerce'],
    'Correo del negocio': ['Business email', 'E-mail do negócio', 'E-mail du commerce'],
    'Cómo vendes': ['How you sell', 'Como você vende', 'Comment tu vends'],
    'Guardar cambios': ['Save changes', 'Salvar alterações', 'Enregistrer les modifications'],
    'Gastos fijos, empleados y categorías': ['Fixed expenses, employees and categories', 'Despesas fixas, funcionários e categorias', 'Dépenses fixes, employés et catégories'],
    'Tema de la app': ['App theme', 'Tema do app', 'Thème de l’app'],
    'Escoge cómo quieres ver Vendora: con fondo claro o con fondo oscuro. Se guarda en este celular o computador.': ['Choose how you want to see Vendora: light or dark background. It is saved on this phone or computer.', 'Escolha como quer ver a Vendora: com fundo claro ou escuro. Fica salvo neste celular ou computador.', 'Choisis comment voir Vendora : fond clair ou fond sombre. C’est enregistré sur ce téléphone ou cet ordinateur.'],
    'Automático': ['Automatic', 'Automático', 'Automatique'],
    'Claro': ['Light', 'Claro', 'Clair'],
    'Oscuro': ['Dark', 'Escuro', 'Sombre'],
    'Automático usa el mismo tema de tu celular o computador.': ['Automatic uses the same theme as your phone or computer.', 'Automático usa o mesmo tema do seu celular ou computador.', 'Automatique utilise le même thème que ton téléphone ou ton ordinateur.'],
    'Idioma de la página': ['Page language', 'Idioma da página', 'Langue de la page'],
    'Busca tu idioma y tócalo para cambiar toda la página. Español, English, Português y Français están traducidos; los demás se ven en inglés por ahora.': ['Search your language and tap it to change the whole page. Español, English, Português and Français are translated; the others show in English for now.', 'Procure seu idioma e toque nele para mudar a página inteira. Español, English, Português e Français estão traduzidos; os outros aparecem em inglês por enquanto.', 'Cherche ta langue et touche-la pour changer toute la page. Español, English, Português et Français sont traduits ; les autres s’affichent en anglais pour l’instant.'],
    'Buscar idioma…': ['Search language…', 'Buscar idioma…', 'Chercher une langue…'],
    'No encontré ese idioma.': ['I could not find that language.', 'Não encontrei esse idioma.', 'Je n’ai pas trouvé cette langue.'],
    'Tu información': ['Your information', 'Suas informações', 'Tes informations'],
    'Con tu cuenta, tus datos se guardan en la nube: Los ves igual en el celular y en el computador donde entres. También puedes copiar un respaldo.': ['With your account your data is saved in the cloud: you see the same on your phone and on any computer you log in from. You can also copy a backup.', 'Com sua conta, seus dados ficam salvos na nuvem: você os vê igual no celular e no computador onde entrar. Também pode copiar um backup.', 'Avec ton compte, tes données sont enregistrées dans le cloud : tu les vois pareil sur le téléphone et sur l’ordinateur. Tu peux aussi copier une sauvegarde.'],
    'Importar de Excel': ['Import from Excel', 'Importar do Excel', 'Importer depuis Excel'],
    'Copiar respaldo': ['Copy backup', 'Copiar backup', 'Copier la sauvegarde'],
    'Cargar respaldo': ['Load backup', 'Carregar backup', 'Charger la sauvegarde'],
    'Borrar todo y empezar de cero': ['Delete everything and start over', 'Apagar tudo e começar do zero', 'Tout effacer et recommencer'],
    'Cancelar': ['Cancel', 'Cancelar', 'Annuler'],
    'Guardar': ['Save', 'Salvar', 'Enregistrer'],
    'Efectivo': ['Cash', 'Dinheiro', 'Espèces'],
    'Sí': ['Yes', 'Sim', 'Oui'],
    'No': ['No', 'Não', 'Non'],
    'Ver el recorrido': ['Take the tour', 'Ver o passeio', 'Voir la visite'],
    'Salir del demo': ['Leave the demo', 'Sair da demonstração', 'Quitter la démo'],
    'Seguir configurando': ['Keep setting up', 'Continuar configurando', 'Continuer la configuration'],
    'Completar ahora': ['Complete now', 'Completar agora', 'Compléter maintenant']
  };

    var MES = {'enero': ['January', 'janeiro', 'janvier'], 'febrero': ['February', 'fevereiro', 'février'], 'marzo': ['March', 'março', 'mars'], 'abril': ['April', 'abril', 'avril'], 'mayo': ['May', 'maio', 'mai'], 'junio': ['June', 'junho', 'juin'], 'julio': ['July', 'julho', 'juillet'], 'agosto': ['August', 'agosto', 'août'], 'septiembre': ['September', 'setembro', 'septembre'], 'octubre': ['October', 'outubro', 'octobre'], 'noviembre': ['November', 'novembro', 'novembre'], 'diciembre': ['December', 'dezembro', 'décembre']};
  Object.keys(MES).forEach(function (k) { D[k] = MES[k]; D[k[0].toUpperCase() + k.slice(1)] = MES[k]; });
  var LK = 'vendora.idioma', lang = 'es';
  function ok(c) { return LANGS.some(function (x) { return x[0] === c; }); }
  try { var g = JSON.parse(localStorage.getItem(LK)); if (g && ok(g)) lang = g; } catch (e) {}
  var ATTRS = ['placeholder', 'aria-label', 'title'];
  var nodes = new WeakMap(), attrs = new WeakMap(), busy = false;

  // Textos largos y con huecos ({}) vienen de idioma-datos.js
  var PAT = [];
  (window.VD_TXT || '').split('\n').forEach(function (ln) {
    var p = ln.split('||'); if (p.length !== 4) return;
    var k = p[0].trim(), v = [p[1].trim(), p[2].trim(), p[3].trim()];
    if (k.indexOf('{') < 0) { if (!D[k]) D[k] = v; return; }
    var re = k.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{n\}/g, '(\\S+)').replace(/\{\}/g, '(.+?)');
    PAT.push([new RegExp('^' + re + '$'), v]);
  });
  var cache = {};
  // Para encontrar textos sin traducir: pon en la consola localStorage.setItem('vendora.idiomaFaltan','[]'),
  // navega por la app en otro idioma y luego lee esa misma llave: ahí quedan los textos que faltan.
  var FALTAN = null, faltanT = 0;
  try { var fl = JSON.parse(localStorage.getItem('vendora.idiomaFaltan')); if (Array.isArray(fl)) FALTAN = new Set(fl); } catch (e) {}
  function anotar(k) {
    if (!/[A-Za-zÁÉÍÓÚáéíóúñÑ]{2}/.test(k) || /^[\d\s$.,:%+\-–·/()]+$/.test(k)) return;
    FALTAN.add(k); clearTimeout(faltanT);
    faltanT = setTimeout(function () { try { localStorage.setItem('vendora.idiomaFaltan', JSON.stringify(Array.from(FALTAN))); } catch (e) {} }, 400);
  }
  function conv(s) {
    if (lang === 'es') return s;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), i = IDX[lang] === undefined ? 0 : IDX[lang], k = m[2];
    var ck = i + '|' + k, hit = cache[ck];
    if (hit === undefined) {
      var t = D[k], out = t && t[i] ? t[i] : null;
      if (!out) for (var j = 0; j < PAT.length; j++) {
        var r = PAT[j][0].exec(k);
        if (r) { var n = 0; out = PAT[j][1][i].replace(/\{n?\}/g, function () { var c = r[++n]; if (c === undefined) return ''; var e = D[c]; return e && e[i] ? e[i] : c; }); break; }
      }
      hit = cache[ck] = out || '';
      if (!out && FALTAN) anotar(k);
    }
    return hit ? m[1] + hit + m[3] : s;
  }
  function skip(n) {
    var p = n.parentNode; if (!p) return true;
    var tg = p.nodeName; if (tg === 'SCRIPT' || tg === 'STYLE' || tg === 'TEXTAREA' || tg === 'NOSCRIPT') return true;
    // Títulos animados palabra por palabra: ya llegan traducidos completos (vdIdioma.t), no se traduce cada palabra.
    return !!(p.classList && p.classList.contains('w'));
  }
  function tx(n) {
    if (skip(n)) return;
    var v = n.nodeValue, r = nodes.get(n);
    if (r && v === r.out) {
      var o = conv(r.src); if (lang === 'es') nodes.delete(n);
      if (o !== v) n.nodeValue = o; if (lang !== 'es') r.out = o; return;
    }
    if (lang === 'es') { nodes.delete(n); return; }
    var o2 = conv(v); if (o2 !== v) { nodes.set(n, { src: v, out: o2 }); n.nodeValue = o2; } else nodes.delete(n);
  }
  function ta(el, a) {
    if (!el.getAttribute) return;
    var v = el.getAttribute(a); if (v == null) return;
    var m = attrs.get(el); if (!m) { m = {}; attrs.set(el, m); }
    var r = m[a];
    if (r && v === r.out) {
      var o = conv(r.src); if (o !== v) el.setAttribute(a, o); if (lang === 'es') delete m[a]; else r.out = o; return;
    }
    if (lang === 'es') { delete m[a]; return; }
    var o2 = conv(v); if (o2 !== v) { m[a] = { src: v, out: o2 }; el.setAttribute(a, o2); } else delete m[a];
  }
  function walk(root) {
    if (root.nodeType === 3) { tx(root); return; }
    if (root.nodeType !== 1) return;
    ATTRS.forEach(function (a) { ta(root, a); });
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n;
    while ((n = tw.nextNode())) { if (n.nodeType === 3) tx(n); else ATTRS.forEach(function (a) { ta(n, a); }); }
  }
  var mo = new MutationObserver(function (list) {
    if (busy) return; busy = true;
    try {
      list.forEach(function (m) {
        if (m.type === 'characterData') tx(m.target);
        else if (m.type === 'attributes') ta(m.target, m.attributeName);
        else m.addedNodes.forEach(walk);
      });
    } finally { busy = false; }
    mo.takeRecords();
  });
  function apply() {
    document.documentElement.lang = lang;
    busy = true; try { walk(document.body); } finally { busy = false; }
    mo.takeRecords();
  }
  function plano(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  window.vdIdioma = {
    langs: LANGS,
    actual: function () { return lang; },
    // Traduce un texto completo (para los títulos que se animan palabra por palabra).
    t: function (s) { return conv(String(s)); },
    poner: function (c) {
      if (!ok(c)) return;
      lang = c; try { localStorage.setItem(LK, JSON.stringify(c)); } catch (e) {} apply();
      try { window.dispatchEvent(new Event('vdidioma')); } catch (e) {}
    },
    // filtra la lista de idiomas del cuadro según lo que se escribe
    filtrar: function (q, cont) {
      var n = plano(q).trim(), hay = 0;
      cont.querySelectorAll('label.chk').forEach(function (l) {
        var c = l.querySelector('input').value, L = LANGS.filter(function (x) { return x[0] === c; })[0];
        var ok = !n || plano(L[1] + ' ' + L[2] + ' ' + c).indexOf(n) >= 0;
        l.hidden = !ok; if (ok) hay++;
      });
      var vacio = cont.parentNode.querySelector('#idiomaVacio'); if (vacio) vacio.hidden = hay > 0;
    }
  };

  document.addEventListener('input', function (e) {
    if (e.target.id === 'idiomaBuscar') window.vdIdioma.filtrar(e.target.value, document.getElementById('idiomaLista'));
  });
  document.addEventListener('change', function (e) {
    if (e.target.name === 'idioma') window.vdIdioma.poner(e.target.value);
  });
  function start() {
    if (lang !== 'es') apply(); else document.documentElement.lang = 'es';
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
