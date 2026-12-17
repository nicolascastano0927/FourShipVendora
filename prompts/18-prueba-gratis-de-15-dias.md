## Prompt del coding agent · Prueba gratis de 15 días

**P · Persona:** Actúa como desarrollador web que cuida que el precio y las promesas de Vendora digan lo mismo en todas partes.

**I · Instrucciones:**
1. Cambia la prueba gratis de 7 a **15 días** para todos, también para quienes ya la empezaron (se cuenta desde el día en que la empezaron).
2. En `public/vendora.html`:
   - Cambia `TRIAL_DIAS` a 15.
   - En `nextCobro` usa `TRIAL_DIAS` en vez del 7 escrito a mano.
   - Cambia el texto "Prueba gratis de 7 días" del resumen del plan para que use `TRIAL_DIAS`.
3. En `public/inicio.html`: la tarjeta "Prueba gratis" de los planes y las preguntas frecuentes ("¿Cómo pago?" y "¿Cuándo puedo entrar a la app?") dicen 15 días.
4. En `public/entrar.html`: "Inicia sesión para empezar tu prueba gratis de 15 días."
5. En `src/content/producto.ts`: el botón principal ("Probar 15 días gratis"), la tarjeta de la prueba gratis y el mensaje de WhatsApp de la prueba dicen 15 días.
6. En `docs/agente-de-voz.md` y en `public/asistente.js` (si lo menciona): la asesora dice 15 días. Recuérdame que mi compañero tiene que pegar el texto nuevo en su agente de ElevenLabs.
7. En `FICHA.md`: la prueba gratis es de 15 días.
8. Busca en todo el proyecto que no quede ningún "7 días" de la prueba.

**D · Destinatario:** Dueños de pequeños negocios en Colombia que venden productos y quieren probar Vendora antes de pagar.

**L · Límites:**
- No cambies el precio del plan ($99.900 al mes o $999.000 al año) ni cómo se paga.
- No cambies los "2 meses gratis" del pago anual.
- No cambies los eventos de PostHog (el evento `prueba_iniciada` ya manda los días solo).
- Todas las frases empiezan con mayúscula.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En la página de inicio, en entrar y dentro de la app todo dice "15 días".
- Al empezar la prueba sale "¡Listo! Tienes 15 días gratis con todas las funciones."
- Una prueba que se empezó hace 10 días sigue activa y le quedan 5 días.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
