## Prompt del coding agent · Pasar los 3 pasos de "Cómo funciona" a "Funciones"

**P · Persona:** Actúa como diseñador web que organiza páginas de bienvenida para que se lean rápido y sin repetir secciones.

**I · Instrucciones:**
1. En la página de bienvenida (`public/inicio.html`, la que se ve en `/`), mueve los 3 pasos de la sección "Cómo funciona" (`<section id="como">`) adentro de la sección **Funciones** (`<section id="funciones">`):
   - Van **después de las tarjetas de funciones** (`#feats`) y **antes** de "Se conecta con" (`#apps`).
   - Encima de los pasos deja el subtítulo **"Tres pasos para empezar"** como título pequeño dentro de Funciones, con un poco de espacio arriba para separarlo de las tarjetas.
   - Los 3 pasos (Escoge tu plan y paga · Configura tu negocio · Vende y mira cómo vas) quedan con el mismo texto, el mismo diseño (`.steps` y `.step`) y la misma animación.
2. Elimina la etiqueta **"Cómo funciona"** y borra la sección `<section id="como">`, que queda vacía.
3. En el menú de arriba (y en el menú de tres rayitas del celular) quita el enlace **"Cómo funciona"** (`href="#como"`). Revisa que no quede ningún otro enlace a `#como`.

**D · Destinatario:** El dueño de un negocio que llega por primera vez a Vendora y quiere entender rápido qué hace y cómo empezar.

**L · Límites:**
- No cambies el texto de las funciones, de los pasos ni de "Se conecta con".
- No toques el fondo borroso, la calculadora, los precios, las preguntas ni el resto de la página.
- No cambies `public/vendora.html`, `/landing` ni `/plan`.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que se vea bien en celular y en computador.

**E · Estructura y cómo sabremos que quedó:**
- Abro mi link: el menú ya no tiene "Cómo funciona".
- Al bajar a Funciones veo las tarjetas, luego "Tres pasos para empezar" con los 3 pasos, y luego "Se conecta con".
- Ya no hay una sección aparte llamada "Cómo funciona".
- Al terminar: trae primero los cambios de mis compañeros (pull), verifica con npm run build, haz commit con un mensaje corto en español y git push. Crea el PR y únelo tú a main. Explícame en 2 líneas qué cambió.
