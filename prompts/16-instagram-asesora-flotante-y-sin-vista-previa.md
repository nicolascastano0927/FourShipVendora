## Prompt del coding agent · Instagram solo afuera, asesora flotante y sin la caja "Así se ve por dentro"

**P · Persona:** Actúa como diseñador y desarrollador web de apps para pequeños negocios, cuidadoso con que todo se vea limpio en celular y computador.

**I · Instrucciones:**
1. **Instagram solo afuera de la app:** Quita el botón flotante de Instagram (@fourshipvendora) de la app (`/app`, en `public/vendora.html` se carga con `<script src="/instagram.js">`). Déjalo igual en la página de bienvenida (`/`, `public/inicio.html`). En `public/instagram.js` quita lo que ya no se use, como la parte que lo corre a la derecha del menú lateral de la app. Actualiza `docs/metricas.md` para que el evento `instagram_clic` diga que solo sale desde la bienvenida.
2. **Quitar la caja "Así se ve por dentro":** En `public/inicio.html`, borra toda la caja de muestra que va debajo de los botones de la portada (el bloque `.shot`: título "Así se ve por dentro", la etiqueta "En vivo", los números de ejemplo, las barras por mes y el consejo). Quita también su CSS (`.shot`, `.vista-*`, `.kp`, `.bars`, `.rec` si solo los usa esa caja) y el código que anima esos números y barras, sin romper otras animaciones de la página.
3. **Asesora de voz que se minimiza:** En `public/asistente.js`, agrega un botón "–" a la asesora de ElevenLabs que la achique a una bolita pequeña con su color. Al tocar la bolita, vuelve a su tamaño normal. Se debe acordar de cómo la dejó la persona (minimizada o no) mientras navega entre páginas, guardándolo en el navegador (`sessionStorage`). Si hay una llamada en curso, minimizar no la corta.
4. **Asesora de voz que flota y se mueve:** Que la persona pueda arrastrar la asesora (o la bolita) con el dedo o el mouse a cualquier parte de la pantalla. No se puede salir de la pantalla y, si cambia el tamaño de la ventana, se acomoda para seguir visible. Se acuerda del lugar mientras navega. Un toque sin arrastrar debe seguir funcionando como siempre (abrir o hablar).
5. Agrega a `docs/metricas.md` el evento `asistente_minimizado` (solo con `desde`: bienvenida, entrar o app), y mándalo con `vmet` cuando la persona la minimice.

**D · Destinatario:** Dueños de pequeños negocios en Colombia que venden productos, de cualquier edad, que usan Vendora en el celular y en el computador.

**L · Límites:**
- No cambies cómo habla la asesora ni sus herramientas (redirigir, agregar cliente, gasto, proveedor y producto).
- No toques el botón de Instagram de la bienvenida ni el link de Instagram del pie de página.
- No cambies el resto de la portada (título, botones, funciones, precios, preguntas).
- La asesora no debe tapar el botón de "Registrar venta" ni los botones de pagar al minimizarse.
- Todas las frases empiezan con mayúscula.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código. No mandes datos personales a PostHog.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En `/app` ya no aparece el botón de Instagram; en `/` sigue apareciendo.
- En `/` ya no está la caja "Así se ve por dentro"; debajo de los botones de la portada sigue directo la sección de funciones.
- En `/`, `/entrar` y `/app`: la asesora tiene un botón "–" que la vuelve una bolita, la bolita se puede arrastrar a cualquier lugar, y al cambiar de página sigue minimizada y en el mismo sitio.
- Probado en celular y computador, sin errores en la consola.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
