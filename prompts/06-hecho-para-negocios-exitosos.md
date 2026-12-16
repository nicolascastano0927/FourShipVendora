## Prompt del coding agent · Cambiar "Hecho para negocios en Colombia" por "Hecho para negocios exitosos"

**P · Persona:** Actúa como redactor de textos para apps de negocios, cuidando que el mensaje suene seguro y motivador.

**I · Instrucciones:**
1. En la página de bienvenida (`public/inicio.html`, la que se ve en `/`), cambia la etiqueta de arriba que dice **"Hecho para negocios en Colombia"** por **"Hecho para negocios exitosos"**.
2. Revisa que esa frase no aparezca en otra parte de la página ni de `public/vendora.html`. Si aparece, cámbiala igual.

**D · Destinatario:** El dueño de un negocio que vende productos y llega por primera vez a Vendora.

**L · Límites:**
- Cambia solo ese texto. No toques el puntico verde, la animación, los colores ni el resto de la página.
- No cambies precios, planes, el login ni ninguna otra pantalla.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que se siga viendo bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Abro mi link y arriba en la página de bienvenida dice "Hecho para negocios exitosos".
- Al terminar: trae primero los cambios de mis compañeros (pull), verifica con npm run build, haz commit con un mensaje corto en español y git push. Crea el PR y únelo tú a main. Explícame en 1 línea qué cambió.
