## Prompt del coding agent · Diapositivas del pitch en PowerPoint

**P · Persona:** Actúa como diseñador de presentaciones para startups, que hace diapositivas claras, con poco texto y letra grande, para un pitch de 3 minutos en un Demo Day.

**I · Instrucciones:**
1. Lee `FICHA.md` y `PITCH.md` para sacar la historia. El pitch dura 3 minutos: unas 9 diapositivas de unos 20 segundos cada una.
2. Saca la marca de la página (`public/inicio.html`):
   - Colores: verde oscuro #12352B (fondos), verde #0E6B52 (acentos), menta #7FD3B0 (detalles), fondo claro #F7F5F0 y texto #17201C.
   - Letras: Space Grotesk para los títulos e Inter para el texto. Si el computador no las tiene, usa una parecida y avísame.
   - Logo: la "V" de Vendora (el SVG de la página), pasado a imagen.
3. **Antes de crear el archivo**, muéstrame una lista con qué va en cada diapositiva (título, la frase corta y qué imagen lleva) y **espera mi OK**. Las diapositivas son:
   1. Gancho: la pregunta "¿Sabe cuánto ganó este mes?"
   2. Problema: cuaderno, WhatsApp regado, inventario a ojo.
   3. Solución: Vendora, todo tu negocio en un solo lugar.
   4. Demo: pantallazos de la app (Inicio, registrar venta, inventario).
   5. La asesora de voz: agrega clientes y productos hablando.
   6. Propuesta de valor: vendes más, no se te pierde nada, sabes cuánto ganas.
   7. Mercado: lo que dice la ficha, 6 tipos de negocio (ropa, mascotas, cosmética, suplementos, repuestos de motos y ópticas) en Medellín y Bogotá.
   8. Mis números: datos reales de PostHog (ventas registradas y negocios que usan la app), el precio ($99.900 al mes con 15 días gratis) y las metas (más del 70 % de negocios vendiendo cada semana, menos del 4 % de cancelaciones).
   9. Qué sigue y cierre: MercadoLibre, Shopify y transportadoras, más "Vendora: tus clientes vuelven, tus ventas crecen".
4. Para la demo usa los pantallazos que te voy a pasar. Si falta alguno, tómalo del demo de Moda Valentina (no de una cuenta real), en celular o computador, como se vea mejor.
5. Cuando te dé el OK, crea el PowerPoint: máximo 12 palabras por diapositiva (sin contar números), título grande, el logo pequeño en una esquina y las notas del orador con lo que digo, sacado de `PITCH.md`.
6. Guárdalo en `pitch/Vendora-pitch.pptx`, súbelo a GitHub y mándamelo aquí para descargarlo.

**D · Destinatario:** Los compañeros y facilitadores que votan en el Demo Day del vacacional NEXT, mirando una pantalla grande desde lejos.

**L · Límites:**
- No inventes cifras de mercado ni números: solo lo que está en la ficha, en PostHog o lo que yo te dé. Si un número no existe, deja el espacio marcado para que yo lo llene.
- No pongas datos personales de usuarios reales (nombres, correos, celulares) en los pantallazos ni en los números.
- No cambies la página, la app ni `PITCH.md`.
- Todas las frases empiezan con mayúscula.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código ni en las diapositivas.

**E · Estructura y cómo sabremos que quedó:**
- Primero veo la lista de las 9 diapositivas y doy mi OK.
- Después recibo `Vendora-pitch.pptx`, que abre en PowerPoint, con los colores, letras y logo de Vendora, poco texto, letra grande y notas del orador.
- Al terminar: haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué quedó.
