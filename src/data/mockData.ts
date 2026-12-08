import { Accommodation, ExtraExperience, GalleryItem, ServiceItem, Testimonial } from '../types';

export const ACCOMMODATIONS: Accommodation[] = [
  // 1. SUITES BOUTIQUE (#suite)
  {
    id: 'suite-imperial',
    slug: 'suite-bosque-imperial',
    title: 'Suite Bosque Imperial',
    category: 'suite',
    categoryLabel: 'Suite Boutique Exclusiva',
    shortDesc: 'Refugio romántico entre dosel arbóreo con chimenea a leña y vistas panorámicas de 180°.',
    fullDesc: 'Diseñada especialmente para parejas que buscan intimidad absoluta en armonía con el bosque centenario. Cuenta con amplios ventanales de piso a techo, revestimiento en noble madera nativa de mañío, chimenea de leña de encendido rápido y un santuario de baño con tina exenta orientada hacia la naturaleza virgen.',
    capacity: '2 Personas (Adults Only)',
    maxGuests: 2,
    sizeSqm: 55,
    bedType: '1 Cama Super King (200x200) con sábanas de algodón egipcio 600 hilos',
    priceClp: 240000,
    priceUsd: 270,
    badge: 'Más Elegida Parejas',
    viewType: 'Vista panorámica al bosque de coihues y copas de árboles',
    equipment: [
      'Chimenea a leña ecológica',
      'Tina exenta de inmersión panorámica',
      'Cafetera Nespresso con cápsulas de especialidad',
      'Minibar artesanal de cortesía',
      'Calefacción central por suelo radiante',
      'Wi-Fi Starlink de alta velocidad',
      'Parlante Marshall Bluetooth',
      'Batas de felpa orgánica y pantuflas'
    ],
    images: [
      '/src/assets/images/about_cabin_interior_1796528120817.jpg',
      '/src/assets/images/service_spa_wellness_1796528120662.jpg',
      '/src/assets/images/about_hot_tub_detail_1796528119932.jpg',
      '/src/assets/images/hero_resort_sanctuary_1796528120223.jpg'
    ]
  },
  {
    id: 'suite-selva',
    slug: 'suite-panoramica-selva-valdiviana',
    title: 'Suite Panorámica Selva',
    category: 'suite',
    categoryLabel: 'Suite Boutique Premium',
    shortDesc: 'Elegancia arquitectónica suspendida sobre la pendiente con terraza suspendida y fogón.',
    fullDesc: 'Una experiencia arquitectónica única. Esta suite se proyecta hacia el barranco natural ofreciendo una sensación de flotar sobre los helechos gigantes y arrayanes. Incluye terraza privada con fogón a gas y ducha sensorial con efecto lluvia amazónica.',
    capacity: '2 Personas',
    maxGuests: 2,
    sizeSqm: 62,
    bedType: '1 Cama King Size con dosel moderno',
    priceClp: 260000,
    priceUsd: 295,
    viewType: 'Vista frontal a quebrada natural y vertiente',
    equipment: [
      'Terraza privada con fogón exterior',
      'Ducha doble con cromoterapia',
      'Desayuno gourmet a la habitación incluido',
      'Smart TV 50" con Netflix/Prime invisible en mueble retro',
      'Aire acondicionado y calefacción por aerotermia',
      'Set de té patagónico e infusiones orgánicas',
      'Caja fuerte digital tamaño laptop'
    ],
    images: [
      '/src/assets/images/about_cabin_interior_1796528120817.jpg',
      '/src/assets/images/hero_resort_sanctuary_1796528120223.jpg',
      '/src/assets/images/service_fine_dining_1796528122046.jpg'
    ]
  },

  // 2. CABAÑAS PREMIUM (#cabanas)
  {
    id: 'cabana-cipreses',
    slug: 'cabana-alpina-los-cipreses',
    title: 'Cabaña Alpina Los Cipreses',
    category: 'cabanas',
    categoryLabel: 'Cabaña A-Frame Arquitectónica',
    shortDesc: 'Icónico diseño A-Frame de dos niveles en madera de ciprés con quincho privado.',
    fullDesc: 'Inspirada en los refugios alpinos europeos pero construida íntegramente con maderas nobles del sur de Chile. El primer nivel alberga un luminoso salón con cocina americana gourmet equipada y quincho techado. En el altillo se encuentra la habitación principal bajo un lucernario para contemplar las estrellas.',
    capacity: '2 a 4 Personas',
    maxGuests: 4,
    sizeSqm: 85,
    bedType: '1 Cama King en altillo + 1 Sofá cama Queen de alta densidad en salón',
    priceClp: 210000,
    priceUsd: 235,
    badge: 'Arquitectura A-Frame',
    viewType: 'Vista al claro del bosque y jardín de rododendros',
    equipment: [
      'Cocina completa (horno eléctrico, encimera de inducción, refrigerador)',
      'Quincho techado con parrilla de acero inoxidable',
      'Estufa a pellet programable con control remoto',
      'Vajilla de cerámica gres de autor para 4 pax',
      'Mesa de comedor de roble macizo',
      'Estacionamiento privado junto a la cabaña',
      'Acceso directo al sendero principal'
    ],
    images: [
      '/src/assets/images/promo_video_banner_1796528122717.jpg',
      '/src/assets/images/about_cabin_interior_1796528120817.jpg',
      '/src/assets/images/about_hot_tub_detail_1796528119932.jpg'
    ]
  },
  {
    id: 'cabana-rio',
    slug: 'cabana-escondida-del-rio',
    title: 'Cabaña Escondida del Río',
    category: 'cabanas',
    categoryLabel: 'Cabaña Premium Bosque & Agua',
    shortDesc: 'Ubicación privilegiada con arrullo constante de aguas cristalinas y muelle privado.',
    fullDesc: 'Situada a escasos metros del estero cordillerano que atraviesa nuestra propiedad. El sonido relajante del agua en movimiento fluye por cada rincón de esta cabaña de una planta, que dispone de terraza deck en voladizo sobre el cauce y bajada privada para refrescarse en verano.',
    capacity: '2 a 3 Personas',
    maxGuests: 3,
    sizeSqm: 78,
    bedType: '1 Cama Super King + 1 Cama individual opcional',
    priceClp: 230000,
    priceUsd: 260,
    viewType: 'Vista directa al río y casada natural chica',
    equipment: [
      'Deck exterior con reposeras de madera maciza',
      'Salamandra de hierro fundido tradicional',
      'Cocina equipada con licuadora, tostador y menaje premium',
      'Baño con revestimiento de piedra pizarra y ducha amplia',
      'Hamaca paraguaya exterior tejida a mano',
      'Conexión Wi-Fi dedicada por fibra óptica',
      'Selección de juegos de mesa de madera'
    ],
    images: [
      '/src/assets/images/about_hot_tub_detail_1796528119932.jpg',
      '/src/assets/images/promo_video_banner_1796528122717.jpg',
      '/src/assets/images/about_cabin_interior_1796528120817.jpg'
    ]
  },

  // 3. REFUGIOS FAMILIARES (#familiar)
  {
    id: 'familiar-gran-refugio',
    slug: 'gran-refugio-familiar',
    title: 'Gran Refugio Familiar',
    category: 'familiar',
    categoryLabel: 'Residencia Familiar Bosque',
    shortDesc: 'Casa de montaña de 3 dormitorios con amplios espacios comunes y tina caliente exterior exclusiva.',
    fullDesc: 'El lugar perfecto para reunir a la familia o grupos de amigos en una experiencia de reconexión y confort. Ofrece un espectacular salón central con techos de 6 metros de altura, gran chimenea de piedra nativa, cocina gourmet con isla central y una gran terraza cubierta con tina caliente (Hot Tub) climatizada a leña exclusiva ilimitada.',
    capacity: '6 Personas',
    maxGuests: 6,
    sizeSqm: 140,
    bedType: 'Dormitorio 1 (King en Suite) + Dormitorio 2 (Queen) + Dormitorio 3 (2 Camas Twin)',
    priceClp: 340000,
    priceUsd: 385,
    badge: 'Ideal Familias',
    viewType: 'Vista panorámica al valle y cordillera de los Andes',
    equipment: [
      'Tina caliente (Hot Tub) exterior de ciprés uso ilimitado',
      '3 Dormitorios independientes y 2 Baños completos',
      'Cocina con isla central, lavavajillas y refrigerador side-by-side',
      'Gran chimenea de piedra con provisión diaria de leña nativa',
      'Lavadora y secadora de ropa integrada',
      'Zona de asados con parrilla uruguaya y mesa para 8 personas',
      'Estacionamiento techado para 2 vehículos grandes'
    ],
    images: [
      '/src/assets/images/hero_resort_sanctuary_1796528120223.jpg',
      '/src/assets/images/about_cabin_interior_1796528120817.jpg',
      '/src/assets/images/service_fine_dining_1796528122046.jpg',
      '/src/assets/images/about_hot_tub_detail_1796528119932.jpg'
    ]
  },
  {
    id: 'familiar-villa-alerce',
    slug: 'villa-alerce-tri-dormitorio',
    title: 'Villa Alerce Tri-Dormitorio',
    category: 'familiar',
    categoryLabel: 'Villa Campestre Superior',
    shortDesc: 'Privacidad absoluta en 160m² rodeados de alerces milenarios con sala de juegos y quincho en obra.',
    fullDesc: 'Nuestra residencia más espaciosa pensada para grandes familias. Cuenta con dos alas de dormitorios separadas por un gran patio interior vidriado. Dispone de sala de estar secundaria para los niños, quincho en obra completamente cerrado con cristales plegables y fogón exterior con asientos en semicírculo.',
    capacity: '6 a 8 Personas',
    maxGuests: 8,
    sizeSqm: 165,
    bedType: '2 Habitaciones Matrimoniales King + 1 Habitación cuádruple con literas nórdicas',
    priceClp: 420000,
    priceUsd: 475,
    viewType: 'Inmersión total en bosque centenario de alerces y coihues',
    equipment: [
      'Quincho vidriado con horno de barro y parrilla',
      'Sala de TV secundaria con consola de videojuegos y juegos de mesa',
      '3 Baños completos (principal con jacuzzi interior)',
      'Sistema de sonido Bose multizona',
      'Calefacción por radiadores en cada recinto',
      'Kit bebé disponible de cortesía (cuna pack&play, silla alta)',
      'Acceso preferencial al huerto orgánico del hotel'
    ],
    images: [
      '/src/assets/images/promo_video_banner_1796528122717.jpg',
      '/src/assets/images/hero_resort_sanctuary_1796528120223.jpg',
      '/src/assets/images/about_cabin_interior_1796528120817.jpg'
    ]
  },

  // 4. LUXURY LODGE & SPA (#premium)
  {
    id: 'premium-royal-lodge',
    slug: 'lodge-royal-spa-jacuzzi-privado',
    title: 'Lodge Royal Spa & Jacuzzi',
    category: 'premium',
    categoryLabel: 'Luxury Lodge 5 Estrellas',
    shortDesc: 'Santuario privado de relajación con jacuzzi exterior temperado panorámico y sauna infrarrojo en suite.',
    fullDesc: 'El cénit del lujo sustentable en la patagonia norte. Este exclusivo lodge combina arquitectura contemporánea minimalista con artesanía local exquisita. Su terraza infinita alberga un jacuzzi exterior temperado a 38°C durante todo el año y cabina de sauna seco infrarrojo privada con muro de sal del Himalaya.',
    capacity: '2 Personas (Máxima Exclusividad)',
    maxGuests: 2,
    sizeSqm: 90,
    bedType: '1 Cama Emperor King (220x200) con colchón viscoelástico con infusión de cobre',
    priceClp: 380000,
    priceUsd: 430,
    badge: 'Colección Ultra Luxury',
    viewType: 'Vista despejada en altura hacia el valle fluvial y montañas',
    equipment: [
      'Jacuzzi de hidroterapia exterior privado temperado 24/7',
      'Sauna seco infrarrojo privado dentro del lodge',
      'Servicio de mayordomo / Concierge privado por WhatsApp directo',
      'Barra libre seleccionada de vinos boutique chilenos y gin patagónico',
      'Desayuno gourmet a la carta servido en terraza o cama a la hora elegida',
      'Sistema domótico de iluminación cálida regulable',
      'Chimenea colgante Focus de diseño francés',
      'Menú de almohadas de plumón ganso y aromaterapia de lavanda nativa'
    ],
    images: [
      '/src/assets/images/service_spa_wellness_1796528120662.jpg',
      '/src/assets/images/about_hot_tub_detail_1796528119932.jpg',
      '/src/assets/images/about_cabin_interior_1796528120817.jpg',
      '/src/assets/images/hero_resort_sanctuary_1796528120223.jpg'
    ]
  },
  {
    id: 'premium-eco-villa',
    slug: 'eco-villa-luxury-sanctuary',
    title: 'Eco-Villa Luxury Sanctuary',
    category: 'premium',
    categoryLabel: 'Villa Ecológica de Ultra Lujo',
    shortDesc: 'Abastecimiento solar autónomo, piscina de agua de manantial climatizada e invernadero privado.',
    fullDesc: 'Una joya arquitectónica fuera de serie que redefine el concepto de turismo regenerativo. Construida con fardos de cáñamo y maderas recuperadas de antiguos galpones alemanes del siglo XIX. Incluye una piscina de contemplación exterior alimentada con agua pura de vertiente climatizada con paneles solares y un rincón de lectura sobre red suspendida.',
    capacity: '2 a 4 Personas',
    maxGuests: 4,
    sizeSqm: 110,
    bedType: '2 Suites King contiguas con baños abiertos al bosque',
    priceClp: 450000,
    priceUsd: 510,
    viewType: 'Vistas escénicas de 360° a bosque virgen y laguna privada',
    equipment: [
      'Piscina privada de agua de manantial climatizada',
      'Cena privada de 4 tiempos cocinada por nuestro Chef en la villa (1 vez por estadía de 3+ noches)',
      'Bicicletas eléctricas de montaña de uso exclusivo',
      'Telescopio profesional celestron para astroturismo nocturno',
      'Tocadiscos vintage con colección de vinilos clásicos y jazz',
      'Traslado privado VIP aeropuerto incluido (reservas de mínimo 3 noches)',
      'Amenities ecológicos de lujo biodegradables con aceites esenciales'
    ],
    images: [
      '/src/assets/images/hero_resort_sanctuary_1796528120223.jpg',
      '/src/assets/images/service_spa_wellness_1796528120662.jpg',
      '/src/assets/images/about_cabin_interior_1796528120817.jpg'
    ]
  }
];

export const EXTRA_EXPERIENCES: ExtraExperience[] = [
  {
    id: 'hot-tub',
    title: 'Sesión Tina Caliente (Hot Tub) Bajo Estrellas',
    desc: 'Preparada con agua pura de manantial a 39°C, sales minerales relajantes e infusión de hojas de eucalipto nativo y romero. Incluye dos copas de espumante o jugo artesanal.',
    priceClp: 45000,
    priceUsd: 50,
    iconName: 'Flame'
  },
  {
    id: 'massage-duo',
    title: 'Masaje Descontracturante con Piedras Calientes',
    desc: 'Sesión de 60 minutos en nuestro Spa del Bosque utilizando aceites orgánicos de murta y rosa mosqueta patagónica con música armónica y aromaterapia.',
    priceClp: 65000,
    priceUsd: 75,
    iconName: 'Sparkles'
  },
  {
    id: 'dinner-wine',
    title: 'Cena Maridaje 4 Tiempos en Restaurante "Raíces"',
    desc: 'Menú de degustación de cocina de recolección y autor (cordero patagónico, salmón de pesca artesanal, setas silvestres) maridado con vinos gran reserva de viñas boutique.',
    priceClp: 55000,
    priceUsd: 62,
    iconName: 'Utensils'
  },
  {
    id: 'trekking-guide',
    title: 'Trekking Nocturno & Mitología del Bosque',
    desc: 'Excursión guiada por naturalista local recorriendo senderos iluminados con linternas de minero para descubrir la fauna nocturna, hongos bioluminiscentes y leyendas del sur.',
    priceClp: 30000,
    priceUsd: 35,
    iconName: 'Compass'
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'restaurante',
    title: 'Restaurante Gourmet "Raíces"',
    subtitle: 'Gastronomía kilómetro cero y sabores ancestrales',
    desc: 'Nuestra cocina rinde homenaje a los productores locales y a los tesoros silvestres recolectados en nuestros propios bosques centenarios.',
    extendedDesc: 'Dirigido por el premiado chef Nicolás Braun, Raíces ofrece un viaje sensorial donde el humo de leña de avellano, las murtas frescas, los piñones de araucaria y los pescados de cordillera se transforman en platos memorables. Cada mañana servimos aquí nuestro famoso Desayuno Campesino Gourmet, incluido en todas las reservas directas.',
    schedule: 'Desayuno: 08:30 - 11:00 | Almuerzo: 13:30 - 16:00 | Cena: 19:30 - 22:30',
    priceNote: 'Incluido desayuno reservando directo. Cenas desde $38.000 CLP p/p',
    image: '/src/assets/images/service_fine_dining_1796528122046.jpg',
    features: ['Ingredientes 100% orgánicos y de recolección', 'Carta de vinos con más de 80 etiquetas chilenas seleccionadas', 'Opciones veganas, celíacas y vegetarianas gourmet', 'Terraza exterior calefaccionada con vistas al río']
  },
  {
    id: 'spa-wellness',
    title: 'Santuario Wellness & Spa del Bosque',
    subtitle: 'Sanación a través del agua y la botánica patagónica',
    desc: 'Un espacio acristalado de silencio diseñado para fundir la tensión del cuerpo mientras contemplas la danza de los árboles azotados por el viento.',
    extendedDesc: 'Nuestro Spa cuenta con piscinas de hidromasaje interior con agua temperada de vertiente, saunas secos construidos en madera de cedro aromático, baño de vapor con aceites esenciales de canelo y salas de masajes individuales o para parejas.',
    schedule: 'Abierto todos los días de 10:00 a 21:00 hrs',
    priceNote: 'Acceso libre a saunas para huéspedes de Suites y Lodges',
    image: '/src/assets/images/service_spa_wellness_1796528120662.jpg',
    features: ['Masajes con esencias de flores patagónicas', 'Terapia de sonido con cuencos de cuarzo', 'Sauna finlandés panorámico', 'Zona de relajación con tés medicinales ilimitados']
  },
  {
    id: 'hot-tubs',
    title: 'Tinas Calientes (Hot Tubs) Al Aire Libre',
    subtitle: 'Baños rituales bajo el cielo estrellado del sur',
    desc: 'Sumérgete en tinas tradicionales talladas en madera de ciprés de las Guaitecas, calentadas pacientemente con fuego de leña nativa.',
    extendedDesc: 'Ubicadas en rincones escénicos privados a lo largo de la ribera del río y claros del bosque. El contraste entre el aire fresco cordillerano y el agua a 39°C genera una relajación muscular profunda e inigualable. Cada sesión es privada y se prepara con anticipación añadiendo sales minerales y ramas de romero.',
    schedule: 'Sesiones reservables: 12:00, 16:00, 19:30 y 21:30 hrs',
    priceNote: '$45.000 CLP por sesión privada de 2 horas (Incluye espumante)',
    image: '/src/assets/images/about_hot_tub_detail_1796528119932.jpg',
    features: ['Agua limpia de vertiente renovada en cada sesión', 'Madera de ciprés con propiedades antimicrobianas naturales', 'Servicio de bar y aperitivos directamente en el deck', 'Iluminación ambiental sutil de velas y linternas']
  },
  {
    id: 'ecoturismo',
    title: 'Senderos Privados & Ecoturismo Guiado',
    subtitle: 'Reconexión activa con más de 40 hectáreas de bosque virgen',
    desc: 'Explora nuestra reserva privada atravesada por senderos interpretativos de baja y mediana dificultad entre gigantescos helechos y cascadas.',
    extendedDesc: 'Entregamos a cada huésped un mapa detallado de senderos y bastones de trekking de cortesía. Para quienes desean profundizar, ofrecemos expediciones guiadas de avistamiento de aves (chucao, carpintero negro, Martín pescador), paseos en kayak en lagunas cercanas y pesca con mosca con devolución.',
    schedule: 'Senderos autoguiados: Acceso libre 24/7',
    priceNote: 'Senderos gratuitos para huéspedes',
    image: '/src/assets/images/promo_video_banner_1796528122717.jpg',
    features: ['Mirador panorámico de la cascada "El Salto del Coihue"', 'Préstamo gratuito de bicicletas de montaña Trek', 'Mochilas de picnic gourmet preparadas por el restaurante', 'Estaciones de descanso hamacas entre los árboles']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', title: 'Suite Bosque Imperial - Atardecer', category: 'alojamientos', url: '/src/assets/images/about_cabin_interior_1796528120817.jpg', aspectRatio: 'wide' },
  { id: 'g2', title: 'Terraza Cabaña Alpina Los Cipreses', category: 'alojamientos', url: '/src/assets/images/promo_video_banner_1796528122717.jpg', aspectRatio: 'tall' },
  { id: 'g3', title: 'Piscina & Spa Panorámico de Invierno', category: 'spa', url: '/src/assets/images/service_spa_wellness_1796528120662.jpg', aspectRatio: 'wide' },
  { id: 'g4', title: 'Restaurante Raíces - Cocina de Autor', category: 'gastronomia', url: '/src/assets/images/service_fine_dining_1796528122046.jpg', aspectRatio: 'sq' },
  { id: 'g5', title: 'Tina Caliente Exterior Junto al Estero', category: 'spa', url: '/src/assets/images/about_hot_tub_detail_1796528119932.jpg', aspectRatio: 'tall' },
  { id: 'g6', title: 'Santuario Nativa entre Bosques y Montañas', category: 'entorno', url: '/src/assets/images/hero_resort_sanctuary_1796528120223.jpg', aspectRatio: 'wide' },
  { id: 'g7', title: 'Lodge Royal Spa & Jacuzzi Nocturno', category: 'alojamientos', url: '/src/assets/images/service_spa_wellness_1796528120662.jpg', aspectRatio: 'sq' },
  { id: 'g8', title: 'Desayuno Campesino Gourmet en Terraza', category: 'gastronomia', url: '/src/assets/images/service_fine_dining_1796528122046.jpg', aspectRatio: 'wide' },
  { id: 'g9', title: 'Salón Principal Gran Refugio Familiar', category: 'alojamientos', url: '/src/assets/images/hero_resort_sanctuary_1796528120223.jpg', aspectRatio: 'tall' },
  { id: 'g10', title: 'Niebla Matinal Cubriendo el Valle Fluvial', category: 'entorno', url: '/src/assets/images/promo_video_banner_1796528122717.jpg', aspectRatio: 'wide' },
  { id: 'g11', title: 'Detalle Tina Exenta de Baño en Suite', category: 'alojamientos', url: '/src/assets/images/about_cabin_interior_1796528120817.jpg', aspectRatio: 'sq' },
  { id: 'g12', title: 'Copa al Atardecer en Ribera del Río', category: 'gastronomia', url: '/src/assets/images/about_hot_tub_detail_1796528119932.jpg', aspectRatio: 'wide' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Valentina & Sebastián',
    location: 'Santiago de Chile',
    rating: 5,
    text: 'Celebrar nuestro aniversario en la Suite Bosque Imperial fue la mejor decisión. Despertar viendo la neblina pasar por las copas de los árboles mientras prendíamos la chimenea es algo mágico. El desayuno gourmet llega caliente y hermoso.',
    date: 'Hace 2 semanas',
    accommodationTitle: 'Suite Bosque Imperial'
  },
  {
    id: 't2',
    author: 'Mark & Sarah Henderson',
    location: 'California, USA',
    rating: 5,
    text: 'We stayed at the A-Frame Cipreses cabin for 4 days. The private hot tub experience right by the river under the southern stars was breathtaking. Exceptional Wi-Fi speed despite being deep in the wilderness!',
    date: 'Hace 1 mes',
    accommodationTitle: 'Cabaña Alpina Los Cipreses'
  },
  {
    id: 't3',
    author: 'Familia Echeverría Larraín',
    location: 'Buenos Aires, Argentina',
    rating: 5,
    text: 'Fuimos 6 personas al Gran Refugio Familiar. Es enorme, impecable y decorado con un gusto exquisito. Los niños amaron los senderos y la tina caliente exterior que usamos todos los días después de caminar. Volveremos en verano.',
    date: 'Hace 3 semanas',
    accommodationTitle: 'Gran Refugio Familiar'
  }
];
