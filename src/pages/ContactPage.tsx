import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Star } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-[#faf7f2] pb-24 min-h-screen space-y-20">
      {/* Header */}
      <section className="bg-[#2f4137] text-white py-20 sm:py-24 px-4 text-center border-b border-[#d39364]/30">
        <div className="max-w-[900px] mx-auto space-y-5">
          <div className="flex items-center justify-center gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-4 h-4 fill-[#d39364] text-[#d39364]" />
            ))}
          </div>
          <span className="text-xs uppercase tracking-[0.28em] text-[#d39364] block">
            Ubicación Cordillerana Privilegiada
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white">
            Cómo Llegar al Santuario
          </h1>
          <p className="text-[#faf7f2]/85 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Estamos ubicados en el Sector Valle del Río, Camino al Volcán Km 14.5, Sur de Chile. Pavimento transitable todo el año para cualquier tipo de vehículo.
          </p>
        </div>
      </section>

      {/* Grid: Info + Contact Form */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Coordenadas & Recepción */}
        <div className="lg:col-span-5 space-y-8 bg-[#2f4137] p-8 md:p-10 text-white border border-[#d39364]/30">
          <h3 className="font-serif text-3xl text-white border-b border-[#faf7f2]/15 pb-4">
            Recepción &amp; Conserjería
          </h3>

          <div className="space-y-6 text-sm text-[#faf7f2]/85">
            <div className="flex items-start gap-4">
              <div className="p-2.5 border border-[#d39364]/40 text-[#d39364] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-xl text-white">Dirección Física</h4>
                <p className="mt-1">
                  Camino al Volcán Km 14.5, Interior Fundo Valle Nativo, Sur de Chile.
                </p>
                <p className="text-xs text-[#d39364] mt-1 tabular-nums">
                  GPS: 39°16&apos;44.2&quot;S 71°53&apos;12.8&quot;W
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 border border-[#d39364]/40 text-[#d39364] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-xl text-white">Atención Huéspedes 24/7</h4>
                <p className="mt-1 tabular-nums">+56 9 8877 6655 (Llamadas y WhatsApp directo)</p>
                <p className="text-xs text-[#faf7f2]/70">Recepción bilingüe español/inglés</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 border border-[#d39364]/40 text-[#d39364] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-xl text-white">Consultas &amp; Eventos</h4>
                <p className="mt-1">reservas@hotelnativa.cl</p>
                <p className="text-xs text-[#faf7f2]/70">
                  Cotizaciones para bodas boutique o retiros corporativos
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 border border-[#d39364]/40 text-[#d39364] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-xl text-white">Horarios de Recepción</h4>
                <p className="mt-1 tabular-nums">Check-In: 15:00 a 22:00 hrs</p>
                <p className="tabular-nums">Check-Out: 08:00 a 12:00 hrs</p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#faf7f2]/15 text-xs text-[#faf7f2]/75">
            Servicio de traslado VIP opcional desde el aeropuerto (reservable al momento de cotizar tu cabaña).
          </div>
        </div>

        {/* Right: Formulario directo */}
        <div className="lg:col-span-7 bg-white p-8 md:p-12 border border-[#2f4137]/15">
          <h3 className="font-serif text-3xl text-[#2f4137] mb-2">Envíanos un Mensaje</h3>
          <p className="text-[#5a7666] text-sm mb-8">
            ¿Tienes consultas específicas sobre el clima, traslados o requerimientos de accesibilidad? Escríbenos.
          </p>

          {sent ? (
            <div className="bg-[#f7eee3] p-8 border border-[#2f4137]/25 text-center space-y-4">
              <CheckCircle className="w-10 h-10 text-[#2f4137] mx-auto" />
              <h4 className="font-serif text-2xl text-[#2f4137]">¡Mensaje Recibido con Éxito!</h4>
              <p className="text-sm text-[#5a7666]">
                Nuestro equipo de recepción te responderá en menos de 15 minutos al correo proporcionado o por WhatsApp.
              </p>
              <button
                onClick={() => setSent(false)}
                className="text-xs uppercase tracking-[0.16em] text-[#2f4137] border-b border-[#2f4137]/40 pb-1 cursor-pointer"
              >
                Enviar nueva consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#2f4137] mb-2">
                    Tu Nombre *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Ignacio Silva"
                    className="w-full bg-[#faf7f2] border border-[#2f4137]/20 px-4 py-3 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#2f4137] mb-2">
                    Tu Correo *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="correo@ejemplo.com"
                    className="w-full bg-[#faf7f2] border border-[#2f4137]/20 px-4 py-3 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#2f4137] mb-2">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    type="tel"
                    placeholder="+56 9 ..."
                    className="w-full bg-[#faf7f2] border border-[#2f4137]/20 px-4 py-3 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#2f4137] mb-2">
                    Asunto de Interés
                  </label>
                  <select className="w-full bg-[#faf7f2] border border-[#2f4137]/20 px-4 py-3 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137]">
                    <option>Información General</option>
                    <option>Cotización Grupal / Familiar</option>
                    <option>Traslado Aeropuerto</option>
                    <option>Regalo o Voucher de Estadía</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#2f4137] mb-2">
                  Mensaje *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Escribe aquí tu consulta..."
                  className="w-full bg-[#faf7f2] border border-[#2f4137]/20 p-4 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137]"
                />
              </div>

              <button type="submit" className="resort-btn-primary w-full">
                <Send className="w-4 h-4" />
                <span>Enviar Mensaje a Recepción</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Mapa Integrado */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="text-center space-y-2">
          <h3 className="font-serif text-3xl text-[#2f4137]">Mapa Satelital Integrado</h3>
          <p className="text-sm text-[#5a7666]">
            Rodeado por el Parque Nacional e imponentes volcanes cordilleranos.
          </p>
        </div>

        <div className="w-full h-96 sm:h-[480px] overflow-hidden border border-[#2f4137]/20">
          <iframe
            title="Mapa del Sur de Chile"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d198188.42398453472!2d-72.15830985!3d-39.27830155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x96116c90dbff4e5b%3A0x6a05e26ecf0f2096!2sPuc%C3%B3n%2C%20Araucan%C3%ADa!5e0!3m2!1ses!2scl!4v1700000000000!5m2!1ses!2scl"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
};
