export const defaultSiteData = {
  brand: {
    name: "Condoleo's Bakery",
    shortName: "CB",
    tagline: "Panadería artesanal, pastelería & catering",
    description:
      "Horneamos todos los días con harina seleccionada, manteca pura y fermentación lenta. Sin conservantes ni mejoradores artificiales.",
    activeThemeId: "theme-1",
    activeLogoId: "logo-1",
    linkLogoToTheme: true,
    logos: [
      {
        id: "logo-1",
        label: "Logo 1 · Crema Clásico",
        src: "/logos/logo-1.jpeg",
      },
      {
        id: "logo-2",
        label: "Logo 2 · Marino Nocturno",
        src: "/logos/logo-2.jpeg",
      },
      {
        id: "logo-3",
        label: "Logo 3 · Naranja Horno",
        src: "/logos/logo-3.jpeg",
      },
    ],
  },

  themes: [
    {
      id: "theme-1",
      name: "Crema Clásico",
      logoId: "logo-1",
      colors: {
        bgPrimary: "#FDF6E9",
        bgSecondary: "#F5E8D0",
        bgCard: "#FFFCF5",
        textPrimary: "#132342",
        textSecondary: "#4A5A75",
        accent: "#EB6B1F",
        accentContrast: "#FFFFFF",
        borderSubtle: "#E5D3B3",
      },
    },
    {
      id: "theme-2",
      name: "Marino Nocturno",
      logoId: "logo-2",
      colors: {
        bgPrimary: "#132342",
        bgSecondary: "#1B3058",
        bgCard: "#1E3663",
        textPrimary: "#FCF2D9",
        textSecondary: "#C5D2E8",
        accent: "#EB6B1F",
        accentContrast: "#FFFFFF",
        borderSubtle: "#2D4A7F",
      },
    },
    {
      id: "theme-3",
      name: "Naranja Horno",
      logoId: "logo-3",
      colors: {
        bgPrimary: "#D95B12",
        bgSecondary: "#C24D0A",
        bgCard: "#E36820",
        textPrimary: "#FFF8EC",
        textSecondary: "#FFE3C6",
        accent: "#132342",
        accentContrast: "#FFF8EC",
        borderSubtle: "#F28B4E",
      },
    },
  ],

  navLinks: [
    { label: "Especialidades", href: "#especialidades" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Catering", href: "#catering" },
    { label: "Contacto", href: "#contacto" },
  ],

  hero: {
    badge: "Horneado artesanal cada mañana",
    title: "El sabor real de la panadería hecha con oficio.",
    subtitle:
      "En Condoleo's Bakery elaboramos panes de masa madre, medialunas de manteca pura, pastelería clásica y servicio de lunch para tus eventos, sin conservantes ni atajos.",
    primaryCtaText: "Ver Especialidades",
    primaryCtaHref: "#especialidades",
    secondaryCtaText: "Pedir por WhatsApp",
    secondaryCtaHref: "#contacto",
    highlightTitle: "Recién salido del horno",
    highlightDescription:
      "Tandas continuas desde las 07:00 hs. Pan de campo, facturas de hojaldre y tortas artesanales.",
    metrics: [
      { value: "100%", label: "Manteca pura" },
      { value: "0%", label: "Conservantes" },
      { value: "24 hs", label: "Fermentación fría" },
    ],
  },

  catalogSection: {
    eyebrow: "Nuestras Líneas",
    title: "Especialidades de la casa",
    subtitle:
      "Seleccionamos materias primas nobles para cada categoría: harina 0000, miel pura, huevos de campo y chocolate cobertura.",
    items: [
      {
        id: "cat-1",
        category: "Panadería",
        title: "Panes Artesanales & Masa Madre",
        description:
          "Pan francés crujiente, pan de campo, figacitas de manteca, baguettes rústicas, pan de molde integral y panes saborizados.",
        badge: "Horneado diario",
        highlight: "Desde $2.800",
      },
      {
        id: "cat-2",
        category: "Facturería",
        title: "Medialunas & Hojaldre",
        description:
          "Clásicas medialunas de manteca con almíbar suave, medialunas de grasa saladas, vigilantes, cañoncitos de dulce de leche y sacramentos.",
        badge: "Favorito",
        highlight: "Docena $14.500",
      },
      {
        id: "cat-3",
        category: "Pastelería",
        title: "Tortas, Budines & Tartas",
        description:
          "Torta Rogel, cheesecake frutos rojos, crumble de manzana, pasta frola de membrillo, lemon pie, scones de queso y alfajores de maicena.",
        badge: "Artesanal",
        highlight: "Porciones y enteras",
      },
      {
        id: "cat-4",
        category: "Salado & Lunch",
        title: "Sándwiches de Miga & Catering",
        description:
          "Triples de miga frescos, chips de jamón y queso, fosforitos de hojaldre, empanadas horneadas y tablas saladas para reuniones.",
        badge: "Para eventos",
        highlight: "Combos 6 a 20 pers.",
      },
      {
        id: "cat-5",
        category: "Cookies & Café",
        title: "Cookies XL & Minicakes",
        description:
          "Cookies estilo americano con chips de chocolate belga, brownies húmedos, cuadrados de coco y dulce de leche para acompañar tu café.",
        badge: "Nuevo",
        highlight: "Box x 6 unidades",
      },
      {
        id: "cat-6",
        category: "Mayorista",
        title: "Línea Gastronómica & Factory",
        description:
          "Abastecimiento diario para bares, restaurantes y hoteles: panes de hamburguesa brioche, panchos, prepizzas y medialunas congeladas.",
        badge: "Empresas",
        highlight: "Entrega programada",
      },
    ],
  },

  aboutSection: {
    eyebrow: "Nuestra Filosofía",
    title: "Ingredientes nobles, tiempos respetados.",
    description:
      "Creemos en la panadería de barrio elevada al detalle. No usamos margarinas, mejoradores químicos ni esencias artificiales: cada receta parte de manteca real, harinas molidas en origen y procesos lentos que cuidan el aroma y la textura.",
    pillars: [
      {
        title: "Sin conservantes ni aditivos",
        detail: "Panificados frescos del día con etiqueta limpia y digestión liviana.",
      },
      {
        title: "Manteca y miel verdadera",
        detail: "Hojaldres laminados en frío para lograr capas aireadas y sabor genuino.",
      },
      {
        title: "Producción propia & Factory",
        detail: "Cocina a la vista para el mostrador y planta equipada para pedidos mayoristas.",
      },
    ],
    wholesaleBanner: {
      title: "¿Tenés un local gastronómico o evento corporativo?",
      text: "Preparamos entregas programadas de panificados frescos o congelados listos para hornear.",
      ctaText: "Consultar lista mayorista",
    },
  },

  cateringSection: {
    eyebrow: "Catering & Eventos",
    title: "Cajas y mesas listas para compartir",
    subtitle:
      "Armamos propuestas cerradas para desayunos de oficina, cumpleaños y reuniones familiares con entrega puntual.",
    packages: [
      {
        id: "pack-1",
        name: "Box Desayuno Clásico",
        serves: "Para 6 personas",
        price: "$34.000",
        features: [
          "12 medialunas de manteca y grasa",
          "6 scones artesanales y 1 budín entero",
          "6 chips de jamón y queso",
        ],
        featured: false,
      },
      {
        id: "pack-2",
        name: "Combo Lunch Reunión",
        serves: "Para 10 personas",
        price: "$68.000",
        features: [
          "24 sándwiches de miga triples surtidos",
          "12 fosforitos de hojaldre tibios",
          "12 empanaditas gourmet + 12 masas finas",
        ],
        featured: true,
      },
      {
        id: "pack-3",
        name: "Mesa Dulce & Salada",
        serves: "Para 20 personas",
        price: "$128.000",
        features: [
          "48 triples de miga + 24 chips rellenos",
          "2 tartas dulces a elección (Rogel / Lemon)",
          "24 cookies y cuadrados de pastelería",
        ],
        featured: false,
      },
    ],
  },

  contact: {
    eyebrow: "Contacto",
    title: "Comunicate con nosotros",
    subtitle:
      "Consultanos por pedidos, presupuestos de catering o líneas mayoristas.",
    address: "",
    hoursWeek: "",
    hoursSunday: "",
    phone: "",
    whatsapp: "",
    whatsappNumberClean: "",
    email: "",
    instagram: "",
    facebook: "",
  },

  footer: {
    legalText: "© 2026 Condoleo's Bakery. Todos los derechos reservados.",
    subNote: "Elaboración artesanal diaria · Calidad sin conservantes.",
  },
};
