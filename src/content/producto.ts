// Contenido de la landing de Vendora. Sale de FICHA.md y de la "Página de venta" del prototipo.
// Puedes pedirle cambios con tus palabras: "cambia el título", "agrega una pregunta", "cambia un precio".

export const producto = {
  nombre: "Vendora",
  descripcion:
    "La app todo en uno para dueños de negocios que venden productos: ventas, clientes, inventario, cuentas, mensajes, ventas en línea y envíos en un solo lugar.",

  portada: {
    etiqueta: "Para negocios que venden productos",
    titulo: "Tus clientes vuelven. Tus ventas crecen.",
    texto:
      "Vendora junta todo tu negocio en un solo lugar: registras tus ventas en 3 pasos y se actualizan solos el inventario, tus clientes y tus cuentas. Le escribe por WhatsApp a quien dejó de comprar, vende en MercadoLibre y Shopify con un solo inventario y envía tus pedidos a domicilio.",
    botonPrincipal: "Probar 30 días con acompañamiento",
    botonSecundario: "Ver la app",
    confianza: "Sin contratos de permanencia · Te lo instalamos en tu negocio · Soporte por WhatsApp",
    // Tarjeta de ejemplo (tienda ficticia).
    tarjeta: {
      titulo: "Ventas de este mes",
      valor: "$14.296.000",
      detalle: "+11 % frente al mes pasado · 23 clientes volvieron",
      barras: [30, 45, 52, 70, 100],
    },
    mensaje: {
      texto: "“Hola Camila, llegaron jeans en tu talla.”",
      detalle: "Ejemplo: respondió en minutos y compró con envío a su casa.",
    },
  },

  garantia: {
    titulo: "Si en 60 días no recuperas más de lo que pagas, te devolvemos tu dinero.",
    texto: "Lo medimos juntos en tu panel, peso por peso.",
  },

  comoFunciona: {
    etiqueta: "Cómo funciona",
    titulo: "Todo tu negocio en un solo lugar",
    pasos: [
      {
        titulo: "Registra la venta en 3 pasos",
        texto: "Quién compra, qué lleva y cómo paga. El inventario, tus clientes y tus cuentas se actualizan solos.",
      },
      {
        titulo: "Mira cómo va tu negocio",
        texto: "Ventas, ganancia, meta del mes, lo más vendido y lo que se está acabando, en una sola pantalla.",
      },
      {
        titulo: "Haz que tus clientes vuelvan",
        texto: "Vendora agrupa a tus clientes y te deja listo el mensaje de WhatsApp en el momento justo.",
      },
      {
        titulo: "Vende en línea y envía",
        texto: "MercadoLibre y Shopify con un solo inventario. Compara transportadoras y crea la guía en un clic.",
      },
    ],
  },

  paraQuien: {
    etiqueta: "Para quién es",
    titulo: "Para cualquier negocio con productos y clientes que repiten",
    texto:
      "Cada producto tiene su ciclo. Vendora lo aprende y escribe justo antes de que el cliente lo necesite otra vez. Escoge tu tipo de negocio:",
    nichos: [
      {
        nombre: "Mascotas",
        tienda: "Patitas Pet Shop",
        mensaje: "Hola Andrés, a Max se le debe estar acabando el concentrado de 8 kg.\n\n¿Te lo llevamos mañana? Toca aquí para pedirlo.",
        ciclo: "Ciclo de compra: cada 30 días",
      },
      {
        nombre: "Ropa y calzado",
        tienda: "Moda Lucía",
        mensaje: "Hola Camila, ¡llegó la colección de Navidad! Separamos 3 jeans en tu talla.\n\nMíralos aquí y te los llevamos a la casa.",
        ciclo: "Se envía cuando llega la talla que buscó",
      },
      {
        nombre: "Cosmética",
        tienda: "Bella Natural",
        mensaje: "Hola Laura, tu crema hidratante debe estar por acabarse.\n\nPídela hoy y te llega mañana con una muestra de regalo.",
        ciclo: "Ciclo de compra: cada 45 días",
      },
      {
        nombre: "Suplementos",
        tienda: "Fit Store",
        mensaje: "Hola Santiago, tu proteína de 2 lb se acaba en unos 5 días.\n\n¿Te la enviamos? Toca aquí y pagas en línea.",
        ciclo: "Ciclo de compra: cada 30 días",
      },
      {
        nombre: "Repuestos de motos",
        tienda: "MotoRepuestos El Paisa",
        mensaje: "Hola Juan, ya es hora del cambio de aceite de tu moto.\n\nPide el kit con envío aquí.",
        ciclo: "Ciclo: cada 3.000 km estimados",
      },
      {
        nombre: "Ópticas",
        tienda: "Óptica Visión Clara",
        mensaje: "Hola María, tus lentes de contacto mensuales están por terminarse.\n\n¿Te enviamos la nueva caja?",
        ciclo: "Ciclo de compra: cada 30 días",
      },
    ],
  },

  conexiones: {
    etiqueta: "Conexiones",
    titulo: "Se conecta con lo que ya usas",
    texto:
      "No tienes que cambiar tu sistema de facturas ni tu datáfono. Vendora se conecta con un botón y lo puedes quitar cuando quieras.",
    grupos: [
      { titulo: "Mensajes", texto: "WhatsApp Business · Instagram" },
      { titulo: "Ventas en línea", texto: "MercadoLibre · Shopify · Tiendanube · WooCommerce" },
      { titulo: "Envíos", texto: "Coordinadora · Interrapidísimo · Servientrega · Envía · Mercado Envíos" },
      { titulo: "Pagos", texto: "Wompi · Bold · Mercado Pago · Nequi · Bre-B" },
      { titulo: "Factura electrónica", texto: "Alegra · Siigo · proveedores autorizados por la DIAN" },
      { titulo: "Tus datos", texto: "Excel · Google Sheets · importación de contactos" },
    ],
  },

  facil: {
    etiqueta: "Fácil para todos",
    titulo: "Si sabes usar WhatsApp, sabes usar Vendora",
    texto: "Pensado para dueños de 20 o de 70 años, y para quienes atienden en el mostrador.",
    puntos: [
      { titulo: "Letra grande con un botón", texto: "Todo se agranda para leer sin gafas. Pruébalo arriba." },
      { titulo: "Una venta en 3 pasos", texto: "Quién compra, qué lleva y cómo paga." },
      { titulo: "Te acompañamos en persona", texto: "La primera semana vamos a tu negocio." },
      { titulo: "Ayuda por WhatsApp", texto: "Una persona real te responde." },
    ],
  },

  precios: {
    etiqueta: "Precios",
    titulo: "Paga menos de lo que te devuelve",
    planes: [
      {
        nombre: "Prueba gratis",
        precio: 0,
        texto: "30 días con acompañamiento para conocer Vendora",
        incluye: ["Todas las funciones del plan Negocio", "Te visitamos y cargamos tus datos", "Sin tarjeta y sin compromiso"],
        destacado: "",
      },
      {
        nombre: "Emprende",
        precio: 49900,
        texto: "Para empezar a ordenar tu negocio",
        incluye: ["Inicio con cómo va tu mes", "Registrar ventas en 3 pasos", "Clientes agrupados solos", "Inventario con alertas de agotado", "Cuentas y balance del mes", "Importar y exportar en Excel y PDF", "Asistente de voz para tus dudas"],
        destacado: "",
      },
      {
        nombre: "Negocio",
        precio: 99900,
        texto: "Para manejar todo en un solo lugar",
        incluye: ["Todo lo de Emprende", "Gastos, recibos y empleados", "Recomendaciones según tus números", "Mensajes a clientes por WhatsApp", "Pedir al proveedor por WhatsApp o correo", "Estudio de mercado y competencia"],
        destacado: "El más escogido",
      },
      {
        nombre: "Crece",
        precio: 179900,
        texto: "Para vender en varios canales",
        incluye: ["Todo lo de Negocio", "Ventas por canal", "Control de envíos", "Tu agenda de Google Calendar", "Tu perfil de Instagram en tu app", "Tu propia IA conectada (Claude, ChatGPT u otra)", "Las conexiones nuevas te llegan primero"],
        destacado: "",
      },
    ],
    pago: "Coordinamos el pago por WhatsApp: Nequi, Bre-B o transferencia.",
    nota:
      "Las guías de envío se pagan por pedido. Los mensajes masivos por la API oficial de WhatsApp se cobran al costo, sin recargo. Precios en pesos colombianos, IVA no incluido.",
  },

  preguntas: {
    etiqueta: "Preguntas frecuentes",
    titulo: "Lo que más nos preguntan",
    lista: [
      {
        pregunta: "¿Qué puedo hacer con Vendora?",
        respuesta:
          "Registrar ventas, conocer a tus clientes, manejar el inventario, llevar las cuentas, escribirles por WhatsApp, vender en línea y enviar pedidos. Todo desde un solo lugar.",
      },
      {
        pregunta: "¿Necesito saber de tecnología?",
        respuesta: "No. Nosotros cargamos tus clientes y productos y te enseñamos en persona la primera semana.",
      },
      {
        pregunta: "¿Tengo que cambiar mi sistema de facturas o mi datáfono?",
        respuesta:
          "No. Vendora se conecta con Alegra, Siigo, Wompi, Bold y otros. Si quieres, más adelante puedes facturar desde Vendora.",
      },
      {
        pregunta: "¿Qué pasa con los datos de mi negocio y de mis clientes?",
        respuesta:
          "Son tuyos. Pedimos la autorización de cada cliente como exige la Ley 1581 y nunca vendemos datos personales.",
      },
      {
        pregunta: "¿Puedo cancelar cuando quiera?",
        respuesta: "Sí, sin permanencia. Y te llevas tu información en Excel.",
      },
    ],
  },

  // WhatsApp de Vendora: aquí llegan los pedidos de planes y de la prueba gratis.
  whatsapp: {
    numero: "+57 310 626 3298",
    enlace: "573106263298",
    // Segundo número de ayuda (se muestran los dos).
    numero2: "+57 300 420 8511",
    enlace2: "573004208511",
    mensajePrueba: "Hola, quiero probar Vendora 30 días gratis",
  },

  cierre: {
    titulo: "Tus clientes ya te conocen. Haz que vuelvan.",
    texto: "Te visitamos, cargamos tus datos y en una semana estás manejando tu negocio desde Vendora.",
    boton: "Quiero probar Vendora",
  },

  pie: {
    lugar: "Vendora · Medellín y Bogotá, Colombia",
    enlaces: "Política de datos (Ley 1581) · Términos · Contacto por WhatsApp",
  },

  // Colores de la marca (FICHA.md).
  colores: {
    principal: "#12352B", // verde bosque
    secundario: "#7FD3B0", // verde menta
    acento: "#0E6B52", // botones
    alerta: "#E8833A", // solo alertas
  },
};
