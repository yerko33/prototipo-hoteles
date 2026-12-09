import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { neon } from '@neondatabase/serverless';
import crypto from 'crypto';

dotenv.config({ path: '.env.local' });
dotenv.config();

function getDatabaseUrl(): string | undefined {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL;
}

function hasDatabase(): boolean {
  return Boolean(getDatabaseUrl());
}

function getSql() {
  const url = getDatabaseUrl();
  if (!url) throw new Error('DATABASE_URL is not configured');
  return neon(url);
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

let schemaPromise: Promise<void> | null = null;

async function ensureSchema(): Promise<void> {
  if (!hasDatabase()) return;
  if (!schemaPromise) {
    schemaPromise = initSchemaAndSeed().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }
  return schemaPromise;
}

async function initSchemaAndSeed(): Promise<void> {
  const sql = getSql();

  await sql`
    CREATE TABLE IF NOT EXISTS room_types (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      label TEXT NOT NULL,
      description TEXT DEFAULT '',
      sort_order INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS rooms (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      category_label TEXT NOT NULL,
      short_desc TEXT NOT NULL DEFAULT '',
      full_desc TEXT NOT NULL DEFAULT '',
      capacity TEXT NOT NULL DEFAULT '2 Personas',
      max_guests INTEGER NOT NULL DEFAULT 2,
      size_sqm INTEGER NOT NULL DEFAULT 45,
      bed_type TEXT NOT NULL DEFAULT '1 Cama King',
      price_clp INTEGER NOT NULL,
      price_usd INTEGER NOT NULL,
      equipment JSONB NOT NULL DEFAULT '[]'::jsonb,
      badge TEXT,
      images JSONB NOT NULL DEFAULT '[]'::jsonb,
      view_type TEXT NOT NULL DEFAULT 'Vista al Bosque',
      available BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      booking_code TEXT UNIQUE NOT NULL,
      room_id TEXT NOT NULL,
      room_title TEXT NOT NULL,
      check_in TEXT NOT NULL,
      check_out TEXT NOT NULL,
      nights INTEGER NOT NULL DEFAULT 1,
      adults INTEGER NOT NULL DEFAULT 2,
      children INTEGER NOT NULL DEFAULT 0,
      guests INTEGER NOT NULL DEFAULT 2,
      extras JSONB NOT NULL DEFAULT '[]'::jsonb,
      room_total_clp INTEGER NOT NULL DEFAULT 0,
      extras_total_clp INTEGER NOT NULL DEFAULT 0,
      total_clp INTEGER NOT NULL DEFAULT 0,
      guest_name TEXT NOT NULL,
      guest_email TEXT NOT NULL,
      guest_phone TEXT NOT NULL DEFAULT '',
      guest_country TEXT DEFAULT 'Chile',
      special_requests TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'confirmada',
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('admin', 'receptionist')),
      active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS room_units (
      id TEXT PRIMARY KEY,
      room_id TEXT NOT NULL,
      unit_number TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'activa',
      created_at TIMESTAMPTZ DEFAULT NOW(),
      UNIQUE(room_id, unit_number)
    )
  `;

  const existingTypes = await sql`SELECT COUNT(*)::int AS count FROM room_types`;
  if ((existingTypes[0]?.count ?? 0) === 0) {
    const defaultTypes = [
      { id: 'suite', slug: 'suite', label: 'Suites Boutique', description: 'Suites íntimas diseñadas para parejas y descanso absoluto.', sort_order: 1 },
      { id: 'cabanas', slug: 'cabanas', label: 'Cabañas Premium', description: 'Cabañas privadas de arquitectura nativa en el bosque.', sort_order: 2 },
      { id: 'familiar', slug: 'familiar', label: 'Refugios Familiares', description: 'Amplios refugios y villas para familias o grupos.', sort_order: 3 },
      { id: 'premium', slug: 'premium', label: 'Luxury Lodge & Spa', description: 'Lodges de autor con jacuzzi y bienestar privado.', sort_order: 4 },
    ];
    for (const t of defaultTypes) {
      await sql`
        INSERT INTO room_types (id, slug, label, description, sort_order)
        VALUES (${t.id}, ${t.slug}, ${t.label}, ${t.description}, ${t.sort_order})
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  const existingRooms = await sql`SELECT COUNT(*)::int AS count FROM rooms`;
  if ((existingRooms[0]?.count ?? 0) === 0) {
    const baseImg = 'https://prototipo-hoteles.vercel.app/images';
    const seedRooms = [
      {
        id: 'suite-imperial',
        slug: 'suite-bosque-imperial',
        title: 'Suite Bosque Imperial',
        category: 'suite',
        category_label: 'Suite Boutique Exclusiva',
        short_desc: 'Refugio íntimo para parejas con ventanales panorámicos al bosque milenario de coihues y tina exenta.',
        full_desc: 'Diseñada para una inmersión total en la calma del bosque templado lluvioso. La Suite Bosque Imperial fusiona maderas nobles de lenga y raulí con ventanales de piso a techo, chimenea a leña de combustión lenta y una terraza privada suspendida sobre el sotobosque.',
        capacity: '2 Personas',
        max_guests: 2,
        size_sqm: 52,
        bed_type: '1 Cama Super King',
        price_clp: 240000,
        price_usd: 270,
        equipment: ['Chimenea a leña nativa certificada', 'Tina exenta con vista al bosque', 'Wi-Fi Starlink de alta velocidad', 'Cafetera Nespresso & Tés orgánicos', 'Calefacción central por losa radiante', 'Batas de felpa orgánica y pantuflas'],
        badge: 'Favorita Parejas',
        images: [`${baseImg}/about_cabin_interior.jpg`, `${baseImg}/suite_freestanding_tub.jpg`, `${baseImg}/about_hot_tub_detail.jpg`, `${baseImg}/hero_resort_sanctuary.jpg`],
        view_type: 'Vista Bosque Centenario',
      },
      {
        id: 'suite-selva',
        slug: 'suite-panoramica-selva',
        title: 'Suite Panorámica Selva',
        category: 'suite',
        category_label: 'Suite Boutique Exclusiva',
        short_desc: 'Arquitectura elevada entre copas de árboles con tina de hidromasaje interior y luz cálida natural.',
        full_desc: 'Emplazada en el sector más alto de nuestro santuario, esta suite ofrece una perspectiva privilegiada de la selva valdiviana y las brumas matinales.',
        capacity: '2 Personas',
        max_guests: 2,
        size_sqm: 58,
        bed_type: '1 Cama King Orgánica',
        price_clp: 260000,
        price_usd: 295,
        equipment: ['Balcón privado elevado con poltronas', 'Tina de baño panorámica doble', 'Sistema de audio Bose Bluetooth', 'Desayuno campesino servido en suite', 'Wi-Fi Starlink & Smart TV 55"'],
        badge: null,
        images: [`${baseImg}/suite_freestanding_tub.jpg`, `${baseImg}/about_cabin_interior.jpg`, `${baseImg}/gourmet_breakfast_terrace.jpg`],
        view_type: 'Vista Panorámica Dosel',
      },
      {
        id: 'cabana-cipreses',
        slug: 'cabana-alpina-los-cipreses',
        title: 'Cabaña Alpina Los Cipreses',
        category: 'cabanas',
        category_label: 'Cabaña Privada de Madera',
        short_desc: 'Cabaña independiente estilo alpino con hot tub privado exterior, cocina equipada y terraza privada.',
        full_desc: 'Construida íntegramente con ciprés de las Guaitecas y piedra volcánica local. Ideal para quienes buscan independencia y privacidad absoluta sin renunciar a los servicios de un hotel boutique de lujo.',
        capacity: '2 a 4 Personas',
        max_guests: 4,
        size_sqm: 75,
        bed_type: '1 Cama King + Sofá Cama Premium',
        price_clp: 210000,
        price_usd: 235,
        equipment: ['Tina caliente (Hot Tub) privada en deck', 'Cocina equipada con isla de granito', 'Estufa bosca a leña incluida', 'Parrilla privada en terraza techada', 'Estacionamiento privado junto a la cabaña'],
        badge: 'Más Solicitada',
        images: [`${baseImg}/promo_video_banner.jpg`, `${baseImg}/about_cabin_interior.jpg`, `${baseImg}/about_hot_tub_detail.jpg`],
        view_type: 'Claro del Bosque & Jardín',
      },
      {
        id: 'cabana-rio',
        slug: 'cabana-escondida-del-rio',
        title: 'Cabaña Escondida del Río',
        category: 'cabanas',
        category_label: 'Cabaña Privada de Madera',
        short_desc: 'A pasos del estero cordillerano, ofrece el sonido relajante del agua y máxima desconexión natural.',
        full_desc: 'Ubicada en la ribera tranquila de nuestro río privado. Su terraza con deck de madera nativa permite disfrutar del amanecer con el sonido natural de las aguas cristalinas.',
        capacity: '2 a 4 Personas',
        max_guests: 4,
        size_sqm: 82,
        bed_type: '1 Cama King + 2 Camas Twin',
        price_clp: 230000,
        price_usd: 260,
        equipment: ['Acceso directo a ribera del río privado', 'Chimenea panorámica de piedra', 'Cocina americana full equipada', 'Deck con reposeras y fogón exterior', 'Wi-Fi Starlink y calefacción central'],
        badge: null,
        images: [`${baseImg}/misty_river_valley.jpg`, `${baseImg}/riverside_wine_sunset.jpg`, `${baseImg}/about_hot_tub_detail.jpg`],
        view_type: 'Ribera del Río Cordillerano',
      },
      {
        id: 'familiar-gran-refugio',
        slug: 'gran-refugio-familiar',
        title: 'Gran Refugio Familiar',
        category: 'familiar',
        category_label: 'Refugio Familiar Amplio',
        short_desc: 'Amplio refugio de dos plantas para familias o grupos, con dos baños, sala de estar y tina de ciprés.',
        full_desc: 'Pensado para crear recuerdos familiares inolvidables en torno al fuego. Cuenta con un amplio living comedor de doble altura, cocina gourmet totalmente equipada y dos dormitorios independientes.',
        capacity: 'Hasta 6 Personas',
        max_guests: 6,
        size_sqm: 125,
        bed_type: '1 Cama King + 4 Camas Individuales',
        price_clp: 340000,
        price_usd: 385,
        equipment: ['2 Dormitorios amplios + 2 Baños completos', 'Living con ventanales y chimenea central', 'Hot Tub exterior de madera de ciprés', 'Cocina gourmet con lavavajillas', 'Juegos de mesa y Smart TVs en salas'],
        badge: 'Ideal Familias',
        images: [`${baseImg}/family_lodge_living.jpg`, `${baseImg}/hero_resort_sanctuary.jpg`, `${baseImg}/gourmet_breakfast_terrace.jpg`, `${baseImg}/about_hot_tub_detail.jpg`],
        view_type: 'Valle & Bosque Nativo',
      },
      {
        id: 'familiar-villa-alerce',
        slug: 'villa-alerce-tri-dormitorio',
        title: 'Villa Alerce Tri-Dormitorio',
        category: 'familiar',
        category_label: 'Refugio Familiar Amplio',
        short_desc: 'Nuestra residencia de mayor amplitud para grupos grandes con quincho privado techado y 3 habitaciones.',
        full_desc: 'Una casa patronal contemporánea en el corazón del sur. Sus 160 m² se distribuyen en 3 dormitorios en suite, amplio comedor para 8 comensales y zona de quincho privado.',
        capacity: 'Hasta 8 Personas',
        max_guests: 8,
        size_sqm: 160,
        bed_type: '2 Camas King + 4 Camas Twin',
        price_clp: 420000,
        price_usd: 475,
        equipment: ['3 Dormitorios en suite independientes', 'Quincho privado techado con mesa para 8', 'Terraza amplia con fogón de piedra', 'Servicio de limpieza diario incluido', 'Estacionamiento para 3 vehículos'],
        badge: null,
        images: [`${baseImg}/hero_resort_sanctuary.jpg`, `${baseImg}/family_lodge_living.jpg`, `${baseImg}/riverside_wine_sunset.jpg`],
        view_type: 'Vista Volcán & Pradera',
      },
      {
        id: 'premium-royal-lodge',
        slug: 'lodge-royal-spa-jacuzzi',
        title: 'Lodge Royal Spa & Jacuzzi',
        category: 'premium',
        category_label: 'Luxury Lodge & Spa',
        short_desc: 'La cumbre del lujo silvestre: sauna privado, jacuzzi exterior temperado y servicio de concierge dedicado.',
        full_desc: 'Una experiencia de hospitalidad sin concesiones. El Lodge Royal integra un spa privado con sauna finlandés de cedro rojo, jacuzzi exterior con cromoterapia y cama balinesa en la terraza.',
        capacity: '2 Personas',
        max_guests: 2,
        size_sqm: 95,
        bed_type: '1 Cama Emperor King',
        price_clp: 380000,
        price_usd: 430,
        equipment: ['Sauna seco privado en la habitación', 'Jacuzzi exterior temperado 39°C todo el año', 'Cava de vinos chilenos de cortesía', 'Late Check-Out garantizado hasta 14:00 hrs', 'Masaje de bienvenida para 2 personas (30 min)'],
        badge: 'Todo Incluido Spa',
        images: [`${baseImg}/lodge_jacuzzi_night.jpg`, `${baseImg}/service_spa_wellness.jpg`, `${baseImg}/suite_freestanding_tub.jpg`, `${baseImg}/about_cabin_interior.jpg`],
        view_type: 'Mirador Privado Quebrada',
      },
      {
        id: 'premium-eco-villa',
        slug: 'eco-villa-luxury-sanctuary',
        title: 'Eco-Villa Luxury Sanctuary',
        category: 'premium',
        category_label: 'Luxury Lodge & Spa',
        short_desc: 'Villa arquitectónica de autor aislada en 2 hectáreas de reserva privada con chef a domicilio opcional.',
        full_desc: 'Nuestra propiedad insignia. Emplazada en un sector exclusivo de la reserva natural, la Eco-Villa cuenta con arquitectura de vidrio estructural, tina de piedra tallada a mano y chimenea suspendida.',
        capacity: '2 a 4 Personas',
        max_guests: 4,
        size_sqm: 140,
        bed_type: '2 Camas King Size',
        price_clp: 450000,
        price_usd: 510,
        equipment: ['Tina monolítica de piedra tallada a mano', '2 hectáreas de parque privado exclusivo', 'Transfer privado desde aeropuerto incluido', 'Desayuno y cena maridaje privada opcional', 'Sábanas de algodón egipcio 800 hilos'],
        badge: 'Experiencia Insignia',
        images: [`${baseImg}/about_hot_tub_detail.jpg`, `${baseImg}/lodge_jacuzzi_night.jpg`, `${baseImg}/family_lodge_living.jpg`],
        view_type: 'Santuario Privado 360°',
      },
    ];

    for (const r of seedRooms) {
      await sql`
        INSERT INTO rooms (
          id, slug, title, category, category_label, short_desc, full_desc,
          capacity, max_guests, size_sqm, bed_type, price_clp, price_usd,
          equipment, badge, images, view_type, available
        )
        VALUES (
          ${r.id}, ${r.slug}, ${r.title}, ${r.category}, ${r.category_label},
          ${r.short_desc}, ${r.full_desc}, ${r.capacity}, ${r.max_guests},
          ${r.size_sqm}, ${r.bed_type}, ${r.price_clp}, ${r.price_usd},
          ${JSON.stringify(r.equipment)}::jsonb, ${r.badge},
          ${JSON.stringify(r.images)}::jsonb, ${r.view_type}, TRUE
        )
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  const existingUsers = await sql`SELECT COUNT(*)::int AS count FROM admin_users`;
  if ((existingUsers[0]?.count ?? 0) === 0) {
    const adminPass = process.env.INITIAL_ADMIN_PASSWORD;
    const recepPass = process.env.INITIAL_RECEPTIONIST_PASSWORD;
    if (adminPass) {
      await sql`
        INSERT INTO admin_users (id, name, email, password_hash, role, active)
        VALUES ('usr-admin-1', 'Administrador Nativa', 'admin@nativahotel.cl', ${hashPassword(adminPass)}, 'admin', TRUE)
        ON CONFLICT (email) DO NOTHING
      `;
    }
    if (recepPass) {
      await sql`
        INSERT INTO admin_users (id, name, email, password_hash, role, active)
        VALUES ('usr-recep-1', 'Recepción Nativa', 'recepcion@nativahotel.cl', ${hashPassword(recepPass)}, 'receptionist', TRUE)
        ON CONFLICT (email) DO NOTHING
      `;
    }
  }

  const existingUnits = await sql`SELECT COUNT(*)::int AS count FROM room_units`;
  if ((existingUnits[0]?.count ?? 0) === 0) {
    const allRooms = await sql`SELECT id FROM rooms ORDER BY created_at ASC`;
    let unitSeq = 101;
    for (const r of allRooms) {
      for (let i = 0; i < 2; i++) {
        const num = String(unitSeq++);
        await sql`
          INSERT INTO room_units (id, room_id, unit_number, status)
          VALUES (${`unit-${r.id}-${num}`}, ${r.id}, ${num}, 'activa')
          ON CONFLICT DO NOTHING
        `;
      }
    }
  }
}

const app = express();
app.use(express.json({ limit: '100kb' }));

const memoryBookings: any[] = [];

const EXTRA_PRICES_CLP: Record<string, number> = {
  'hot-tub': 45000,
  'massage-duo': 85000,
  'dinner-wine': 68000,
  'trekking-guide': 35000,
};

const conciergeRateMap = new Map<string, { count: number; resetAt: number }>();

function checkConciergeRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = conciergeRateMap.get(ip);
  if (!entry || entry.resetAt < now) {
    conciergeRateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 15) return false;
  entry.count += 1;
  return true;
}

app.post('/api/concierge', async (req, res) => {
  try {
    const clientIp =
      (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
      req.socket?.remoteAddress ||
      'unknown';
    if (!checkConciergeRateLimit(clientIp)) {
      return res.status(429).json({
        reply: 'Has enviado muchas consultas seguidas. Por favor espera un minuto e intenta nuevamente.',
      });
    }

    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!rawMessage || rawMessage.length > 500) {
      return res.status(400).json({
        reply: 'Por favor escribe una consulta de hasta 500 caracteres.',
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      const lower = rawMessage.toLowerCase();
      let reply =
        '¡Hola! Soy Nativa, el concierge virtual del Hotel Boutique & Cabañas Premium. Te recomiendo reservar directamente en nuestra web para obtener el mejor precio garantizado y desayuno campesino gourmet de regalo.';
      if (lower.includes('familia') || lower.includes('niños') || lower.includes('4') || lower.includes('5')) {
        reply =
          'Para visitas familiares te sugiero la **Cabaña Gran Refugio Familiar** o la **Villa Alerce Tri-Dormitorio**. Cuentan con amplios espacios, cocina completa, terraza privada y tina caliente exterior.';
      } else if (lower.includes('pareja') || lower.includes('románt') || lower.includes('suite') || lower.includes('jacuzzi')) {
        reply =
          'Para una escapada romántica inolvidable, nuestra **Suite Bosque Imperial** o el **Lodge Royal Spa & Jacuzzi Privado** son ideales. Cuentan con chimenea a leña, vistas panorámicas al bosque centenario y amenities de lujo.';
      } else if (lower.includes('clima') || lower.includes('invierno') || lower.includes('llover') || lower.includes('frio')) {
        reply =
          'El sur mágico es hermoso todo el año. En invierno todas nuestras cabañas cuentan con calefacción central y chimenea de leña nativa certificada, ideal para ver la lluvia caer desde la tina caliente.';
      } else if (lower.includes('precio') || lower.includes('cuanto') || lower.includes('costo') || lower.includes('tarifa')) {
        reply =
          'Nuestras tarifas comienzan desde los $210.000 CLP ($235 USD) por noche. Puedes consultar disponibilidad en tiempo real en nuestra sección **Reservas**.';
      }
      return res.json({ reply });
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: rawMessage,
      config: {
        systemInstruction:
          'Eres "Nativa", la Concierge Virtual e Inteligente de "Hotel Boutique & Cabañas Premium del Bosque". Responde amablemente en español, en máximo 3 párrafos cortos, solo sobre consultas del hotel, reservas, cabañas y turismo local.',
      },
    });
    return res.json({ reply: response.text });
  } catch (error) {
    console.error('Concierge error:', error);
    return res.status(500).json({
      reply: "Disculpa, he tenido una pequeña interrupción momentánea. Puedes explorar nuestras cabañas en 'Habitaciones' o cotizar en 'Reservas'.",
    });
  }
});

app.get('/api/rooms', async (req, res) => {
  try {
    if (!hasDatabase()) return res.json({ rooms: [] });
    await ensureSchema();
    const sql = getSql();
    const checkIn = typeof req.query.checkIn === 'string' ? req.query.checkIn : '';
    const checkOut = typeof req.query.checkOut === 'string' ? req.query.checkOut : '';

    const rows = await sql`SELECT * FROM rooms WHERE available = TRUE ORDER BY created_at ASC`;
    const unitCounts = await sql`
      SELECT room_id, COUNT(*)::int AS active_units
      FROM room_units
      WHERE status = 'activa'
      GROUP BY room_id
    `;
    const unitsMap = new Map<string, number>();
    for (const u of unitCounts) {
      unitsMap.set(u.room_id, Number(u.active_units || 0));
    }

    const bookedMap = new Map<string, number>();
    if (checkIn && checkOut) {
      const overlaps = await sql`
        SELECT room_id, COUNT(*)::int AS booked_count
        FROM bookings
        WHERE status IN ('confirmada', 'pendiente', 'hospedado')
          AND check_in < ${checkOut}
          AND check_out > ${checkIn}
        GROUP BY room_id
      `;
      for (const o of overlaps) {
        bookedMap.set(o.room_id, Number(o.booked_count || 0));
      }
    }

    const rooms = rows.map((r: any) => {
      const totalActive = unitsMap.get(r.id) ?? 0;
      const booked = bookedMap.get(r.id) ?? 0;
      const availableCount = Math.max(0, totalActive - booked);
      return {
        id: r.id,
        slug: r.slug,
        title: r.title,
        category: r.category,
        categoryLabel: r.category_label,
        shortDesc: r.short_desc,
        fullDesc: r.full_desc,
        capacity: r.capacity,
        maxGuests: r.max_guests,
        sizeSqm: r.size_sqm,
        bedType: r.bed_type,
        priceClp: r.price_clp,
        priceUsd: r.price_usd,
        equipment: Array.isArray(r.equipment) ? r.equipment : [],
        badge: r.badge || undefined,
        images: Array.isArray(r.images) ? r.images : [],
        viewType: r.view_type,
        available: r.available,
        availableCount,
      };
    });
    return res.json({ rooms });
  } catch (error) {
    console.error('Error loading rooms:', error);
    return res.status(500).json({ error: 'Error loading rooms' });
  }
});

app.get('/api/room-types', async (_req, res) => {
  try {
    if (!hasDatabase()) return res.json({ roomTypes: [] });
    await ensureSchema();
    const sql = getSql();
    const rows = await sql`
      SELECT id, slug, label, description, sort_order
      FROM room_types
      ORDER BY sort_order ASC, created_at ASC
    `;
    const roomTypes = rows.map((t: any) => ({
      id: t.id,
      slug: t.slug,
      label: t.label,
      description: t.description || '',
      sortOrder: t.sort_order ?? 0,
    }));
    return res.json({ roomTypes });
  } catch (error) {
    console.error('Error loading room types:', error);
    return res.status(500).json({ error: 'Error loading room types' });
  }
});

app.post('/api/reservas', async (req, res) => {
  try {
    const body = req.body || {};
    const roomId = String(body.selectedRoomId || body.roomId || '').trim();
    const checkIn = String(body.checkIn || '').trim();
    const checkOut = String(body.checkOut || '').trim();
    const guestName = String(body.guestName || '').trim();
    const guestEmail = String(body.guestEmail || '').trim();
    const guestPhone = String(body.guestPhone || '').trim();
    const guestCountry = String(body.guestCountry || 'Chile').trim();
    const specialRequests = String(body.specialRequests || '').trim().slice(0, 1000);

    const isoDateRe = /^\d{4}-\d{2}-\d{2}$/;
    if (!roomId || !isoDateRe.test(checkIn) || !isoDateRe.test(checkOut)) {
      return res.status(400).json({
        success: false,
        error: 'Debes indicar habitación y fechas válidas (YYYY-MM-DD).',
      });
    }

    const startMs = Date.parse(`${checkIn}T00:00:00Z`);
    const endMs = Date.parse(`${checkOut}T00:00:00Z`);
    if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs <= startMs) {
      return res.status(400).json({
        success: false,
        error: 'La fecha de salida debe ser posterior a la fecha de llegada.',
      });
    }

    const nights = Math.min(90, Math.max(1, Math.round((endMs - startMs) / 86_400_000)));
    const adults = Math.max(1, Math.min(16, Math.floor(Number(body.adults)) || 2));
    const children = Math.max(0, Math.min(16, Math.floor(Number(body.children)) || 0));
    const guests = adults + children;

    if (!guestName || !guestEmail || !guestEmail.includes('@')) {
      return res.status(400).json({
        success: false,
        error: 'Nombre completo y correo electrónico válido son obligatorios.',
      });
    }

    const selectedExtras: string[] = Array.isArray(body.selectedExtras)
      ? body.selectedExtras.filter((x: unknown) => typeof x === 'string' && x in EXTRA_PRICES_CLP)
      : [];
    const extrasTotal = selectedExtras.reduce((sum, id) => sum + (EXTRA_PRICES_CLP[id] || 0), 0);

    const code = `RES-${crypto.randomInt(100000, 1000000)}`;
    const now = new Date().toISOString();

    if (hasDatabase()) {
      await ensureSchema();
      const sql = getSql();

      const roomRows = await sql`
        SELECT id, title, price_clp, max_guests
        FROM rooms
        WHERE id = ${roomId} AND available = TRUE
        LIMIT 1
      `;
      const room = roomRows[0];
      if (!room) {
        return res.status(404).json({
          success: false,
          error: 'La habitación seleccionada no está disponible.',
        });
      }
      if (guests > Number(room.max_guests)) {
        return res.status(400).json({
          success: false,
          error: `La capacidad máxima de ${room.title} es de ${room.max_guests} personas.`,
        });
      }

      const roomTotal = Number(room.price_clp) * nights;
      const grandTotal = roomTotal + extrasTotal;

      const inserted = await sql`
        INSERT INTO bookings (
          id, booking_code, room_id, room_title, check_in, check_out,
          nights, adults, children, guests, extras,
          room_total_clp, extras_total_clp, total_clp,
          guest_name, guest_email, guest_phone, guest_country,
          special_requests, status
        )
        SELECT
          ${code},
          ${code},
          ${room.id},
          ${room.title},
          ${checkIn},
          ${checkOut},
          ${nights},
          ${adults},
          ${children},
          ${guests},
          ${JSON.stringify(selectedExtras)}::jsonb,
          ${roomTotal},
          ${extrasTotal},
          ${grandTotal},
          ${guestName},
          ${guestEmail},
          ${guestPhone},
          ${guestCountry},
          ${specialRequests},
          'confirmada'
        WHERE (
          (SELECT COUNT(*)::int FROM room_units WHERE room_id = ${room.id} AND status = 'activa')
          -
          (SELECT COUNT(*)::int FROM bookings WHERE room_id = ${room.id} AND status IN ('confirmada', 'pendiente', 'hospedado') AND check_in < ${checkOut} AND check_out > ${checkIn})
        ) > 0
        RETURNING id, booking_code, room_id, room_title, check_in, check_out, nights, adults, children, guests, total_clp, status, created_at
      `;

      if (!inserted[0]) {
        return res.status(409).json({
          success: false,
          error:
            'Lo sentimos, ya no quedan unidades disponibles de este alojamiento para las fechas seleccionadas.',
        });
      }

      return res.status(201).json({
        success: true,
        booking: {
          id: inserted[0].id,
          bookingCode: inserted[0].booking_code,
          roomTitle: inserted[0].room_title,
          checkIn: inserted[0].check_in,
          checkOut: inserted[0].check_out,
          nights: inserted[0].nights,
          guests: inserted[0].guests,
          grandTotal: inserted[0].total_clp,
          status: inserted[0].status,
          createdAt: inserted[0].created_at,
        },
      });
    }

    const fallbackBooking = {
      id: code,
      bookingCode: code,
      createdAt: now,
      roomId,
      roomTitle: String(body.roomTitle || ''),
      checkIn,
      checkOut,
      nights,
      guests,
      grandTotal: 0,
      status: 'confirmada',
    };
    memoryBookings.push(fallbackBooking);
    return res.status(201).json({ success: true, booking: fallbackBooking });
  } catch (error) {
    console.error('Error creating booking:', error);
    return res.status(500).json({ success: false, error: 'Error al guardar la reserva' });
  }
});

export default app;
