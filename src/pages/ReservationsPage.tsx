import React from 'react';
import { ShieldCheck, Award, Phone, Star } from 'lucide-react';
import { VisualBookingEngine } from '../components/VisualBookingEngine';

interface ReservationsPageProps {
  initialRoomId?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialAdults?: number;
  initialChildren?: number;
  onBookingSuccess: (reserva: any) => void;
  onNavigate: (path: string) => void;
}

export const ReservationsPage: React.FC<ReservationsPageProps> = ({
  initialRoomId,
  initialCheckIn,
  initialCheckOut,
  initialAdults,
  initialChildren,
  onBookingSuccess,
}) => {
  return (
    <div className="bg-[#faf7f2] pb-24 min-h-screen space-y-16">
      {/* Header */}
      <section className="bg-[#2f4137] text-white py-20 px-4 text-center border-b border-[#d39364]/30">
        <div className="max-w-[900px] mx-auto space-y-5">
          <div className="flex items-center justify-center gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-4 h-4 fill-[#d39364] text-[#d39364]" />
            ))}
          </div>
          <span className="text-xs uppercase tracking-[0.28em] text-[#d39364] block">
            Portal Oficial de Reservas Directas
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white">
            Asegura tu Refugio en el Bosque
          </h1>
          <p className="text-[#faf7f2]/85 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            Al reservar en nuestro sitio oficial obtienes Desayuno Campesino Gourmet gratis todos los días, acceso a los senderos e internet Starlink ilimitado.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-xs text-[#faf7f2]/85">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#d39364]" /> Sin cargos de gestión ocultos
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#d39364]" /> Mejor Tarifa Garantizada
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-[#d39364]" /> Asistencia telefónica 24/7
            </span>
          </div>
        </div>
      </section>

      {/* Main Booking Container */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <VisualBookingEngine
          initialRoomId={initialRoomId}
          initialCheckIn={initialCheckIn}
          initialCheckOut={initialCheckOut}
          initialAdults={initialAdults}
          initialChildren={initialChildren}
          onBookingSuccess={onBookingSuccess}
          isWidgetMode={false}
        />
      </div>

      {/* FAQ Reservas */}
      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 space-y-8 pt-6">
        <h3 className="font-serif text-3xl sm:text-4xl text-center text-[#2f4137]">
          Preguntas Frecuentes sobre Reservas
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          {[
            {
              q: '¿Cómo funciona la garantía y pago?',
              a: 'Al confirmar tu reserva web congelamos la tarifa. Te contactamos por correo/WhatsApp con un enlace seguro de pago por transferencia o tarjeta (Webpay/MercadoPago).',
            },
            {
              q: '¿Cuál es la política de cancelación?',
              a: 'Reservando directamente aquí tienes cancelación o modificación de fechas 100% gratuita hasta 48 horas antes de tu check-in programado.',
            },
            {
              q: '¿Se aceptan mascotas (Pet Friendly)?',
              a: 'Por ser una reserva ecológica orientada a la protección de fauna nativa silvestre (pudúes, chucaos), no permitimos el ingreso de mascotas domésticas.',
            },
            {
              q: '¿Hay horarios de Check-In y Check-Out?',
              a: 'El Check-In es a partir de las 15:00 hrs y el Check-Out hasta las 12:00 hrs. Ofrecemos custodia de equipaje gratuita si llegas antes o sales después.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-white p-6 border border-[#2f4137]/15">
              <h4 className="font-serif text-xl text-[#2f4137] mb-2">{item.q}</h4>
              <p className="text-[#5a7666] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
