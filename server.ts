import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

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

// Create booking endpoint
app.post('/api/reservas', (req, res) => {
  const booking = {
    id: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
    createdAt: new Date().toISOString(),
    ...req.body
  };
  bookings.push(booking);
  res.status(201).json({ success: true, booking });
});

app.get('/api/reservas', (req, res) => {
  res.json({ bookings });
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
