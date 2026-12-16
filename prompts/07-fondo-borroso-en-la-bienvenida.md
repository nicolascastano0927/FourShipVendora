## Prompt del coding agent · Volver a poner el fondo borroso en la bienvenida

**P · Persona:** Actúa como diseñador web que cuida que una página se vea moderna y suave sin perder seriedad.

**I · Instrucciones:**
1. En `public/inicio.html` (la página de bienvenida en `/`), vuelve a poner detrás de la portada (`<div class="wrap hero">`) las **3 manchas de color borrosas** que flotan despacio. Mi pareja las quitó en el commit 9690fa3; recupéralas de la versión anterior (`git show 9690fa3^:public/inicio.html`):
   - El CSS: `.blob` con `filter:blur(60px)`, las tres manchas (`.b1` verde menta, `.b2` verde de la marca, `.b3` amarilla suave) y la animación `flota`.
   - Los 3 `<span class="blob ..." aria-hidden="true">` al inicio de la portada.
2. Asegúrate de que las manchas queden detrás del texto, del botón y de la vista previa de la app. Que no tapen nada, que no se puedan tocar (`pointer-events:none`) y que no hagan aparecer una barra de scroll hacia los lados en celular. Si hace falta, ponle a la portada `position:relative`, y a la página `overflow-x:clip`.
3. Agrega `.blob` a la regla de `prefers-reduced-motion` que ya existe, para que quien tenga las animaciones apagadas vea las manchas quietas.

**D · Destinatario:** El dueño de un negocio que llega por primera vez a Vendora.

**L · Límites:**
- Cambia solo el fondo de la portada. No toques los textos (incluido "Hecho para negocios exitosos"), los botones, la barra de arriba, el menú de tres rayitas, los precios ni las demás secciones.
- No cambies `public/vendora.html`, el login ni el cierre de sesión.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que se vea bien en celular y que el texto se siga leyendo claro, en modo claro y oscuro.

**E · Estructura y cómo sabremos que quedó:**
- Abro mi link y detrás del título "Todo tu negocio en un solo lugar" veo manchas de color verdes y amarillas, borrosas, que se mueven despacio.
- En el celular la página no se corre hacia los lados.
- Al terminar: trae primero los cambios de mis compañeros (pull), verifica con npm run build, haz commit con un mensaje corto en español y git push. Crea el PR y únelo tú a main. Explícame en 1 línea qué cambió.
