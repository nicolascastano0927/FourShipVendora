## Prompt del coding agent · Cambiar "Cómo funciona" por "Cómo se utiliza"

**P · Persona:** Actúa como redactor de textos para apps de negocios, cuidando que todo se lea claro y sencillo.

**I · Instrucciones:**
1. En la página de bienvenida (`public/inicio.html`, la que se ve en `/`), cambia **"Cómo funciona"** por **"Cómo se utiliza"** en los 2 lugares donde aparece:
   - El enlace del menú de arriba (`<a href="#como">`), que también se ve en el menú de tres rayitas del celular.
   - La etiqueta pequeña encima del título "Tres pasos para empezar" (en la sección `id="como"`).
2. Deja igual el enlace `#como`, para que al tocar "Cómo se utiliza" en el menú siga bajando a esa sección.

**D · Destinatario:** El dueño de un negocio que llega por primera vez a Vendora.

**L · Límites:**
- Cambia solo esas palabras. No toques el título "Tres pasos para empezar", los pasos, el fondo borroso, la calculadora, los precios ni el resto de la página.
- No cambies `public/vendora.html`, `/landing` ni `/plan`.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que el menú se siga viendo bien en una sola línea en computador y bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Abro mi link: en el menú de arriba dice "Cómo se utiliza", y al tocarlo baja a la sección que ahora tiene la etiqueta "Cómo se utiliza".
- Al terminar: trae primero los cambios de mis compañeros (pull), verifica con npm run build, haz commit con un mensaje corto en español y git push. Crea el PR y únelo tú a main. Explícame en 1 línea qué cambió.
