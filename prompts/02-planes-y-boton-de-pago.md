## Prompt del coding agent · Planes nuevos y botón para pagar por WhatsApp

**P · Persona:** Actúa como un desarrollador web experto en páginas de venta para negocios pequeños en Colombia.

**I · Instrucciones:**
1. En `src/content/producto.ts`, en la sección de precios, cambia el nombre del plan "Empieza" por "Básico" (mismo precio y beneficios).
2. Agrega un plan nuevo al principio llamado "Prueba gratis": $0 por 30 días con acompañamiento, con 3 o 4 beneficios cortos (por ejemplo: "Todas las funciones del plan Básico", "Te visitamos y cargamos tus datos", "Sin tarjeta y sin compromiso"). Quedan 4 planes: Prueba gratis, Básico, Crece y Pro. "Crece" sigue siendo "El más escogido".
3. Guarda el número de WhatsApp de Vendora en `src/content/producto.ts`: +57 300 420 8511 (en el enlace va como 573004208511).
4. Cambia el botón de cada plan en `src/components/Precios.tsx`:
   - El texto dice "Elegir [plan]" (por ejemplo "Elegir Básico"). En la prueba dice "Probar gratis 30 días".
   - Al tocarlo se abre WhatsApp (enlace wa.me, en una pestaña nueva) con el mensaje ya escrito: "Hola, quiero el plan [plan] de Vendora ([precio]/mes, pago [mensual o anual])". Si el visitante escogió "Anual", el mensaje dice el precio anual.
   - En la prueba, el mensaje es: "Hola, quiero probar Vendora 30 días gratis".
5. Debajo de los precios agrega una línea: "Coordinamos el pago por WhatsApp: Nequi, Bre-B o transferencia."
6. Haz que el botón "Quiero probar Vendora" del final de la página también abra WhatsApp con el mensaje de la prueba gratis.
7. Los 4 planes deben verse bien: en computador en una fila (o 2 x 2 si no caben) y en celular uno debajo del otro.

**D · Destinatario:** Dueños de negocios que venden productos (ropa, mascotas, cosmética, suplementos, repuestos de motos, ópticas) en Medellín y Bogotá, de cualquier edad, que quieren escoger un plan y empezar fácil.

**L · Límites:**
- No conectes pasarelas de pago (Wompi, Bold, Mercado Pago): los cobros reales están en "Qué sigue" de la ficha.
- No cambies los precios de Crece ($199.000) y Pro ($299.000), ni el resto de la página.
- No cambies `FICHA.md`.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En mi link, la sección de precios muestra 4 planes: Prueba gratis, Básico, Crece y Pro.
- Ningún botón dice "Empezar con Empieza".
- Al tocar "Elegir Crece" con "Anual" activado, se abre WhatsApp al +57 300 420 8511 con el mensaje del plan Crece y el precio anual.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
