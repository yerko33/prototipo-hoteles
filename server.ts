import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { ensureSchema, getSql, hasDatabase } from './lib/db';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory bookings storage for demo
const bookings: any[] = [];

// Gemini Concierge AI endpoint
app.post('/api/concierge', async (req, res) => {
  try {
    const { message, history } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      // Fallback intelligent responses if API key is not configured
      const lower = (message || '').toLowerCase();
      let reply = "¡Hola! Soy Nativa, el concierge virtual del Hotel Boutique & Cabañas Premium. Te recomiendo reservar directamente en nuestra web para obtener el mejor precio garantizado y desayuno campesino gourmet de regalo.";
      if (lower.includes('familia') || lower.includes('niños') || lower.includes('4') || lower.includes('5')) {
        reply = "Para visitas familiares te sugiero la **Cabaña Gran Refugio Familiar** o la **Villa Alerce Tri-Dormitorio**. Cuentan con amplios espacios, cocina completa, terraza privada y tina caliente exterior.";
      } else if (lower.includes('pareja') || lower.includes('románt') || lower.includes('suite') || lower.includes('jacuzzi')) {
        reply = "Para una escapada romántica inolvidable, nuestra **Suite Bosque Imperial** o el **Lodge Royal Spa & Jacuzzi Privado** son ideales. Cuentan con chimenea a leña, vistas panorámicas al bosque centenario y amenities de lujo.";
      } else if (lower.includes('clima') || lower.includes('invierno') || lower.includes('llover') || lower.includes('frio')) {
        reply = "El sur mágico es hermoso todo el año. En invierno todas nuestras cabañas cuentan con calefacción central y chimenea de leña nativa certificada, ideal para ver la lluvia caer desde la tina caliente.";
      } else if (lower.includes('precio') || lower.includes('cuanto') || lower.includes('costo') || lower.includes('tarifa')) {
        reply = "Nuestras tarifas comienzan desde los $190.000 CLP ($210 USD) por noche en Suites exclusivas. Puedes consultar disponibilidad en tiempo real en nuestra sección **Reservas**.";
      }
      return res.json({ reply });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `Eres "Nativa", la Concierge Virtual e Inteligente de "Hotel Boutique & Cabañas Premium del Bosque", un refugio de ecoturismo de lujo rodeado de bosques centenarios, ríos cordilleranos y lagos.
Tu tono es cálido, hospitalario, elegante y experto en turismo local y reservas.

Información clave del hotel:
- Alojamiento en 4 categorías:
  1. Suites Boutique (#suite): Bosque Imperial ($240.000 CLP / $270 USD), Panorámica Selva ($260.000 CLP / $295 USD). Para parejas, máximo relax.
  2. Cabañas Premium (#cabanas): Alpina Los Cipreses ($210.000 CLP / $235 USD), Escondida del Río ($230.000 CLP / $260 USD). Arquitectura de madera nativa.
  3. Refugios Familiares (#familiar): Gran Refugio Familiar 6 pax ($340.000 CLP / $385 USD), Villa Alerce 8 pax ($420.000 CLP / $475 USD).
  4. Luxury Lodge & Spa (#premium): Lodge Royal Spa con Jacuzzi exterior ($380.000 CLP / $430 USD), Eco-Villa Luxury ($450.000 CLP / $510 USD).
- Servicios incluidos reservando directo: Desayuno campesino gourmet con productos orgánicos locales, Wi-Fi Starlink de alta velocidad, estacionamiento privado, acceso a senderos privados.
- Experiencias opcionales: Masajes relajantes en pareja en Spa del Bosque, Tinas Calientes (Hot Tubs) infusiones de eucalipto, Gastronomía de autor en restaurante "Raíces", Senderismo nocturno guiado.
- Política de cancelación: Flexible hasta 48 horas antes del check-in.

Pregunta del huésped: "${message}"

Responde en máximo 3 o 4 párrafos cortos usando formato Markdown atractivo (negritas, viñetas). Invítalo siempre amablemente a usar el motor visual de reservas de la pestaña "Reservas".`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Concierge error:", error);
    return res.status(500).json({ 
      reply: "Disculpa, he tenido una pequeña interrupción momentánea. Puedes explorar nuestras cabañas en la sección 'Habitaciones' o cotizar en 'Reservas'."
    });
  }
});

// Public catalog endpoints (from shared Neon Postgres)
app.get('/api/rooms', async (_req, res) => {
  try {
    if (!hasDatabase()) {
      return res.json({ rooms: [] });
    }
    await ensureSchema();
    const sql = getSql();
    const rows = await sql`
      SELECT * FROM rooms
      WHERE available = TRUE
      ORDER BY created_at ASC
    `;
    const rooms = rows.map((r: any) => ({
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
    }));
    return res.json({ rooms });
  } catch (error) {
    console.error('Error loading rooms:', error);
    return res.status(500).json({ error: 'Error loading rooms' });
  }
});

app.get('/api/room-types', async (_req, res) => {
  try {
    if (!hasDatabase()) {
      return res.json({ roomTypes: [] });
    }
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

// Create booking endpoint
app.post('/api/reservas', async (req, res) => {
  try {
    const code = `RES-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date().toISOString();
    const body = req.body || {};

    const booking = {
      id: code,
      bookingCode: code,
      createdAt: now,
      ...body,
      status: body.status || 'confirmada',
    };

    if (hasDatabase()) {
      await ensureSchema();
      const sql = getSql();
      await sql`
        INSERT INTO bookings (
          id, booking_code, room_id, room_title, check_in, check_out,
          nights, adults, children, guests, extras,
          room_total_clp, extras_total_clp, total_clp,
          guest_name, guest_email, guest_phone, guest_country,
          special_requests, status
        )
        VALUES (
          ${code},
          ${code},
          ${String(body.selectedRoomId || body.roomId || '')},
          ${String(body.roomTitle || '')},
          ${String(body.checkIn || '')},
          ${String(body.checkOut || '')},
          ${Number(body.nights || 1)},
          ${Number(body.adults || 2)},
          ${Number(body.children || 0)},
          ${Number(body.guests || 2)},
          ${JSON.stringify(body.selectedExtras || body.extras || [])}::jsonb,
          ${Number(body.roomTotal || 0)},
          ${Number(body.extrasTotal || 0)},
          ${Number(body.grandTotal || body.totalClp || 0)},
          ${String(body.guestName || '')},
          ${String(body.guestEmail || '')},
          ${String(body.guestPhone || '')},
          ${String(body.guestCountry || 'Chile')},
          ${String(body.specialRequests || '')},
          ${String(body.status || 'confirmada')}
        )
      `;
    } else {
      bookings.push(booking);
    }

    return res.status(201).json({ success: true, booking });
  } catch (error) {
    console.error('Error creating booking:', error);
    return res.status(500).json({ success: false, error: 'Error al guardar la reserva' });
  }
});

app.get('/api/reservas', async (_req, res) => {
  try {
    if (hasDatabase()) {
      await ensureSchema();
      const sql = getSql();
      const rows = await sql`SELECT * FROM bookings ORDER BY created_at DESC LIMIT 200`;
      return res.json({ bookings: rows });
    }
    return res.json({ bookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return res.status(500).json({ error: 'Error al obtener reservas' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server boutique running on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;
