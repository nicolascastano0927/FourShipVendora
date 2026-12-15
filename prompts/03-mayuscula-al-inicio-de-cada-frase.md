## Prompt del coding agent · Mayúscula al inicio de cada frase

**P · Persona:** Actúa como un corrector de estilo y desarrollador web cuidadoso, que cambia textos sin romper nada de la página.

**I · Instrucciones:**
1. Trabaja solo en `public/vendora.html` (la versión de Vendora que vamos a presentar).
2. Revisa todos los textos que ve el usuario: títulos, subtítulos, botones, etiquetas, chips, notas, mensajes de aviso, textos de ayuda de los campos y los textos que arma el código (por ejemplo "hace 12 días", "quedan 5", "reponer", "por agotarse", "le gusta…").
3. Haz que **toda frase empiece con mayúscula**: el comienzo de cada texto, cada renglón, cada botón, cada chip y cada pedazo que va después de un punto o de un separador "·". Ejemplos: "hace 12 días" → "Hace 12 días"; "reponer" → "Reponer"; "16 unidades · quedan 24" → "16 unidades · Quedan 24".
4. Cuando el texto se arma con datos (nombres, productos, números), pon la mayúscula en el texto fijo que empieza la frase. Si la frase empieza con un dato escrito por el negocio, que la primera letra se muestre en mayúscula.
5. Deja todo lo demás como está: solo cambia la primera letra de cada frase, no el resto de las palabras.

**D · Destinatario:** Dueños de negocios que venden productos (ropa, mascotas, cosmética, suplementos, repuestos de motos, ópticas), de cualquier edad. Los textos deben verse ordenados y fáciles de leer.

**L · Límites:**
- No cambies ningún otro archivo (ni la landing, ni `/plan`, ni `src/`).
- No cambies el diseño, los colores, el orden de las secciones ni lo que hacen los botones.
- No cambies palabras ni pongas cada palabra en mayúscula: solo la primera letra de cada frase.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En mi link principal, ningún texto empieza con minúscula: ni títulos, ni botones, ni chips, ni notas, ni los textos de cada cliente o producto.
- La app sigue funcionando igual: configurar el negocio, registrar ventas, inventario, clientes y las demás pantallas.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
