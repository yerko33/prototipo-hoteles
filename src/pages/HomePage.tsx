import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Star,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Coffee,
  Flame,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import { ACCOMMODATIONS, SERVICES_LIST, TESTIMONIALS } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';
import { IMAGES } from '../assets/images';

interface HomePageProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenConcierge: () => void;
  onSelectBookingParams?: (params: {
    checkIn?: string;
    checkOut?: string;
    adults?: number;
    children?: number;
  }) => void;
  onOpenLightbox?: (images: string[], index: number, title: string) => void;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenConcierge,
  onSelectBookingParams,
  onOpenLightbox,
}) => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextDay = new Date();
  nextDay.setDate(nextDay.getDate() + 3);

  const [checkIn, setCheckIn] = useState(tomorrow.toISOString().split('T')[0]);
  const [checkOut, setCheckOut] = useState(nextDay.toISOString().split('T')[0]);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const [roomFilter, setRoomFilter] = useState<'all' | 'suite' | 'cabanas' | 'familiar' | 'premium'>('all');
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const nights = Math.max(
    1,
    Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 3600 * 24))
  );
  const compatibleRoom =
    ACCOMMODATIONS.find((r) => r.maxGuests >= adults + children) || ACCOMMODATIONS[0];

  const filteredRooms =
    roomFilter === 'all'
      ? ACCOMMODATIONS.slice(0, 4)
      : ACCOMMODATIONS.filter((r) => r.category === roomFilter);

  const visibleTestimonials = [
    TESTIMONIALS[testimonialIndex % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length],
  ];

  const handleHeroBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSelectBookingParams) {
      onSelectBookingParams({ checkIn, checkOut, adults, children });
    }
    onNavigate('/reservas');
  };

  return (
    <div className="bg-[#faf7f2] text-[#2f4137]">
      {/* 1. HERO BANNER (Resort 128 Full-Viewport + Bottom Translucent Glass Booking Bar) */}
      <section className="relative min-h-[calc(100vh-76px)] flex flex-col justify-between items-center pt-16 sm:pt-24 pb-12 overflow-hidden">
        {/* Background Media with Cinematic Ken Burns Motion */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div
            initial={{ scale: 1.02, x: '0%', y: '0%' }}
            animate={{
              scale: [1.02, 1.1, 1.05],
              x: ['0%', '-1.5%', '1%'],
              y: ['0%', '-1%', '0.5%'],
            }}
            transition={{
              duration: 26,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
            className="w-full h-full will-change-transform"
          >
            <SafeImage
              src={IMAGES.heroResortSanctuary}
              alt="Hotel Boutique & Cabañas Premium Nativa"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          {/* Subtle drifting atmospheric mist / golden light */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: [0.16, 0.3, 0.18],
              x: ['-4%', '4%', '-4%'],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 75% 55% at 50% 42%, rgba(211,147,100,0.22) 0%, rgba(250,247,242,0.06) 45%, transparent 75%)',
            }}
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(14,14,14,0.72) 0%, rgba(14,14,14,0.38) 50%, rgba(14,14,14,0.78) 100%)',
            }}
          />
        </div>

        {/* Centered Editorial Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-[900px] mx-auto px-4 sm:px-6 text-center flex flex-col items-center my-auto py-8"
        >
          {/* 5 Stars */}
          <div className="flex items-center justify-center gap-1.5 mb-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-4 h-4 fill-[#d39364] text-[#d39364]" />
            ))}
          </div>

          <span className="text-xs sm:text-sm uppercase tracking-[0.28em] text-[#faf7f2] font-light mb-3">
            Santuario de Ecoturismo de Lujo
          </span>

          <h1 className="font-serif text-[42px] sm:text-[58px] lg:text-[68px] leading-[1.12] text-white font-normal mb-5">
            Donde el Bosque Abraza tu Descanso
          </h1>

          <p className="text-sm sm:text-base text-[#faf7f2]/90 max-w-2xl font-light leading-relaxed mb-8">
            Hotel Boutique &amp; Cabañas Premium exclusivas en el corazón de la selva valdiviana y ríos
            cordilleranos. Diseño arquitectónico, tinas calientes bajo las estrellas y desayuno gourmet de cortesía.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('/habitaciones')}
              className="resort-btn-copper"
            >
              <span>Explorar Cabañas</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenConcierge}
              className="resort-btn-outline-light"
            >
              <span>Asesoría IA</span>
            </button>
          </div>
        </motion.div>

        {/* Signature Translucent Glass Booking Bar (book-banner-wrap) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-[92%] max-w-[1140px] mx-auto mt-8 bg-[#faf7f2]/20 backdrop-blur-[6px] border border-[#faf7f2]/25 p-5 sm:p-6"
        >
          <form
            onSubmit={handleHeroBook}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch"
          >
            <div className="md:col-span-3 flex flex-col justify-center border border-[#faf7f2]/25 px-4 py-2 bg-[#0e0e0e]/25">
              <label
                htmlFor="hero-checkin"
                className="text-[11px] uppercase tracking-[0.2em] text-[#d39364] font-medium mb-0.5"
              >
                Check-In
              </label>
              <input
                id="hero-checkin"
                type="date"
                value={checkIn}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setCheckIn(e.target.value)}
                className="bg-transparent text-[#faf7f2] text-sm font-normal focus:outline-none tabular-nums"
              />
            </div>

            <div className="md:col-span-3 flex flex-col justify-center border border-[#faf7f2]/25 px-4 py-2 bg-[#0e0e0e]/25">
              <label
                htmlFor="hero-checkout"
                className="text-[11px] uppercase tracking-[0.2em] text-[#d39364] font-medium mb-0.5"
              >
                Check-Out
              </label>
              <input
                id="hero-checkout"
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="bg-transparent text-[#faf7f2] text-sm font-normal focus:outline-none tabular-nums"
              />
            </div>

            <div className="md:col-span-2 flex flex-col justify-center border border-[#faf7f2]/25 px-4 py-2 bg-[#0e0e0e]/25">
              <label
                htmlFor="hero-adults"
                className="text-[11px] uppercase tracking-[0.2em] text-[#d39364] font-medium mb-0.5"
              >
                Adultos
              </label>
              <select
                id="hero-adults"
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="bg-transparent text-[#faf7f2] text-sm font-normal focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n} className="bg-[#2f4137] text-[#faf7f2]">
                    {n} {n === 1 ? 'Adulto' : 'Adultos'}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 flex flex-col justify-center border border-[#faf7f2]/25 px-4 py-2 bg-[#0e0e0e]/25">
              <label
                htmlFor="hero-children"
                className="text-[11px] uppercase tracking-[0.2em] text-[#d39364] font-medium mb-0.5"
              >
                Niños
              </label>
              <select
                id="hero-children"
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="bg-transparent text-[#faf7f2] text-sm font-normal focus:outline-none cursor-pointer"
              >
                {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n} className="bg-[#2f4137] text-[#faf7f2]">
                    {n} {n === 1 ? 'Niño' : 'Niños'}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 flex">
              <button
                type="submit"
                className="w-full bg-[#2f4137] hover:bg-[#d39364] text-white border border-[#2f4137] hover:border-[#d39364] uppercase tracking-[1.3px] text-xs font-medium py-4 px-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                Reservar Ahora
              </button>
            </div>
          </form>

          <div className="mt-3 pt-3 border-t border-[#faf7f2]/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#faf7f2]/85">
            <span>
              Desde ({nights} {nights === 1 ? 'noche' : 'noches'}):{' '}
              <strong className="text-[#d39364] font-medium tabular-nums">
                ${(compatibleRoom.priceClp * nights).toLocaleString('es-CL')} CLP
              </strong>
            </span>
            <span className="text-[#faf7f2]/75">
              Desayuno Campesino Gourmet GRATIS · Mejor Tarifa Directa
            </span>
          </div>
        </motion.div>
      </section>

      {/* 2. ABOUT / EDITORIAL SPLIT WITH OVERLAPPING DOUBLE PHOTOGRAPHY */}
      <section className="py-20 sm:py-32 bg-[#faf7f2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Copy Column */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-[#d39364] text-[#d39364]" />
                ))}
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl text-[#2f4137] leading-[1.18]">
                Arquitectura Orgánica en 4 Categorías
              </h2>

              <p className="text-[#5a7666] text-base leading-relaxed">
                Cada espacio ha sido posicionado milimétricamente entre árboles nativos centenarios para
                garantizar total privacidad, silencio e inmersión sensorial. Suites Boutique, Cabañas A-Frame,
                Refugios Familiares y Luxury Lodges rodeados de selva valdiviana.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5a7666] border-t border-[#2f4137]/15">
                <span>Desayuno Campesino Gourmet</span>
                <span aria-hidden="true">·</span>
                <span>Cancelación Flexible Web</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">4.9/5 Tripadvisor</span>
              </div>

              <div className="pt-3">
                <button
                  onClick={() => onNavigate('/habitaciones')}
                  className="resort-btn-primary"
                >
                  Ver Alojamientos
                </button>
              </div>
            </motion.div>

            {/* Right Overlapping Architectural Photo Collage (.right-img / .big-img / .absolute-img) */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="lg:col-span-6 relative pb-10 sm:pb-14"
            >
              <div className="w-[90%] h-[420px] sm:h-[480px] overflow-hidden">
                <SafeImage
                  src={IMAGES.aboutCabinInterior}
                  alt="Interior Suite Bosque Imperial"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-[68%] sm:w-[70%] bg-[#faf7f2] p-2.5 border border-[#d39364]/30 absolute right-0 bottom-0 shadow-lg">
                <div className="h-[190px] sm:h-[230px] overflow-hidden">
                  <SafeImage
                    src={IMAGES.aboutHotTubDetail}
                    alt="Hot Tub de Ciprés junto al río"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. 4 TRANSLUCENT FEATURE TILES OVER PARALLAX FOREST IMAGE (section img) */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={IMAGES.mistyRiverValley}
            alt="Reserva privada Nativa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0e0e0e]/60" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            {[
              {
                icon: Coffee,
                title: 'Desayuno Campesino',
                desc: 'Pan en horno de leña y huevos de campo gratis',
              },
              {
                icon: Flame,
                title: 'Hot Tubs de Ciprés',
                desc: 'Agua pura de vertiente a 39°C bajo las estrellas',
              },
              {
                icon: ShieldCheck,
                title: 'Cancelación Flexible',
                desc: 'Modificación gratuita hasta 48 hrs antes',
              },
              {
                icon: Wifi,
                title: 'Wi-Fi Starlink 24/7',
                desc: 'Conectividad satelital de alta velocidad en el bosque',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#faf7f2]/20 backdrop-blur-[6px] border border-[#faf7f2]/20 p-7 text-center flex flex-col items-center justify-center space-y-3"
                >
                  <Icon className="w-7 h-7 text-[#d39364]" strokeWidth={1.35} />
                  <h4 className="font-serif text-2xl text-white font-normal">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-[#faf7f2]/85 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 4. SERVICES SECTION (section light-background #f7eee3) */}
      <section className="py-20 sm:py-32 bg-[#f7eee3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Asymmetric Title Wrap */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14"
          >
            <div className="lg:col-span-5">
              <div className="inline-block border-b border-[#2f4137]/25 pb-2 mb-3">
                <span className="text-xs uppercase tracking-[0.24em] text-[#d39364] font-medium">
                  Turismo &amp; Bienestar
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#2f4137] leading-[1.15]">
                Nuestros Servicios
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[#5a7666] text-base leading-relaxed">
                Tinas Calientes Bajo las Estrellas &amp; Kilómetro Cero. Nuestra propuesta turística invita a
                desacelerar el ritmo entre aguas termales de ciprés, masajes botánicos y gastronomía patagónica de autor.
              </p>
            </div>
          </motion.div>

          {/* 3-Column Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES_LIST.slice(0, 3).map((srv, idx) => (
              <motion.article
                key={srv.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08 }}
                onClick={() => onNavigate('/servicios')}
                className="group cursor-pointer text-center"
              >
                <div className="h-[380px] sm:h-[420px] w-full overflow-hidden mb-5 bg-[#2f4137]/5">
                  <SafeImage
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-[26px] text-[#2f4137] group-hover:text-[#d39364] transition-colors mb-2">
                  {srv.title}
                </h3>
                <p className="text-sm text-[#5a7666] leading-relaxed max-w-sm mx-auto">{srv.desc}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button onClick={() => onNavigate('/servicios')} className="resort-btn-primary">
              Conocer Spa &amp; Restaurante
            </button>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS ON DEEP FOREST GREEN (section primary-color-background #2f4137) */}
      <section className="py-20 sm:py-32 bg-[#2f4137] text-[#faf7f2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Header Wrap */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 pb-8 border-b border-[#faf7f2]/15">
            <div className="lg:col-span-5">
              <div className="inline-block border-b border-[#faf7f2]/25 pb-2 mb-3">
                <span className="text-xs uppercase tracking-[0.24em] text-[#d39364] font-medium">
                  Experiencias Reales
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-white leading-[1.15]">
                Testimonios
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[#faf7f2]/80 text-base leading-relaxed">
                Huéspedes que eligieron reservar directo en nuestra web oficial y vivieron el descanso del bosque.
              </p>
            </div>

            <div className="lg:col-span-2 flex items-center lg:justify-end gap-3">
              <button
                onClick={() =>
                  setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                aria-label="Testimonio anterior"
                className="w-11 h-11 border border-[#faf7f2]/30 hover:border-[#d39364] hover:text-[#d39364] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                aria-label="Siguiente testimonio"
                className="w-11 h-11 border border-[#faf7f2]/30 hover:border-[#d39364] hover:text-[#d39364] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 2-Column Editorial Testimonials Slider */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            {visibleTestimonials.map((t) => (
              <div key={t.id} className="space-y-6 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#d39364] text-[#d39364]" />
                    ))}
                  </div>
                  <p className="font-serif text-xl sm:text-[22px] leading-relaxed text-[#faf7f2] font-normal">
                    “{t.text}”
                  </p>
                </div>

                <div className="pt-4 border-t border-[#faf7f2]/15 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="text-sm font-medium text-white block">{t.author}</span>
                    <span className="text-[#faf7f2]/70">{t.location}</span>
                  </div>
                  <span className="text-[#d39364] uppercase tracking-wider">{t.accommodationTitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ROOMS & LIVING SHOWCASE WITH INSET FLOATING IVORY INFO CARDS */}
      <section className="py-20 sm:py-32 bg-[#faf7f2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Centered Title Block */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center max-w-[740px] mx-auto space-y-4 mb-12"
          >
            <div className="flex items-center justify-center gap-1.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4 fill-[#d39364] text-[#d39364]" />
              ))}
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#2f4137]">
              Habitaciones &amp; Cabañas
            </h2>
            <p className="text-[#5a7666] text-base leading-relaxed">
              Reserva la categoría que prefieras. Suites Boutique, Cabañas A-Frame, Refugios Familiares y Luxury Lodges rodeados de naturaleza nativa.
            </p>

            {/* Interactive Category Filter Bar */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
              {[
                { id: 'all', label: 'Destacadas' },
                { id: 'suite', label: '#suite' },
                { id: 'cabanas', label: '#cabanas' },
                { id: 'familiar', label: '#familiar' },
                { id: 'premium', label: '#premium' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setRoomFilter(tab.id as any)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors border whitespace-nowrap shrink-0 cursor-pointer ${
                    roomFilter === tab.id
                      ? 'bg-[#2f4137] text-white border-[#2f4137]'
                      : 'bg-transparent text-[#2f4137] border-[#2f4137]/25 hover:border-[#d39364]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Rooms Showcase Grid with Resort 128 Inset Ivory Card (.info-room) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredRooms.map((room, idx) => (
              <motion.div
                key={room.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06 }}
                className="relative h-[430px] sm:h-[460px] overflow-hidden group cursor-pointer"
                onClick={() => onNavigate('/habitaciones', room.category)}
              >
                <SafeImage
                  src={room.images[0]}
                  alt={room.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e]/45 via-transparent to-transparent" />

                {/* Signature Inset Floating Ivory Card (.info-room) */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#faf7f2] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#d39364]/20">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#d39364] block mb-1">
                      {room.categoryLabel}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[26px] text-[#2f4137] leading-tight">
                      {room.title}
                    </h3>
                    <p className="text-xs text-[#5a7666] mt-1 tabular-nums">
                      Desde ${room.priceClp.toLocaleString('es-CL')} CLP / noche · {room.capacity}
                    </p>
                  </div>

                  <span className="text-xs uppercase tracking-[0.18em] text-[#2f4137] group-hover:text-[#d39364] border-b border-[#2f4137]/30 group-hover:border-[#d39364] pb-1 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
                    Ver Detalles →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROMOTIONAL SANCTUARY / VIDEO BANNER (section img-background-scroll) */}
      <section className="relative py-28 sm:py-36 overflow-hidden text-center text-white">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={IMAGES.promoVideoBanner}
            alt="Escapada en Nativa Hotel Boutique"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0e0e0e]/60" />
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="relative z-10 max-w-[780px] mx-auto px-4 sm:px-6 flex flex-col items-center space-y-5"
        >
          <div className="flex items-center justify-center gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-4 h-4 fill-[#d39364] text-[#d39364]" />
            ))}
          </div>

          <span className="text-xs uppercase tracking-[0.28em] text-[#faf7f2]/90">
            Garantía de Hospedaje Premium
          </span>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-white leading-[1.15]">
            ¿Planeando tu Próxima Escapada?
          </h2>

          <p className="text-sm sm:text-base text-[#faf7f2]/85 max-w-xl leading-relaxed">
            Evita comisiones de intermediarios. Reservando aquí accedes a tarifa preferencial, sábanas de
            algodón egipcio 600 hilos y late check-out sujeto a disponibilidad.
          </p>

          {/* Iconic Circular Play / Gallery Tour Button from Resort 128 */}
          <div className="pt-4 pb-2 flex flex-col sm:flex-row items-center gap-6">
            <button
              onClick={() => {
                if (onOpenLightbox) {
                  onOpenLightbox(
                    [
                      IMAGES.heroResortSanctuary,
                      IMAGES.aboutCabinInterior,
                      IMAGES.aboutHotTubDetail,
                      IMAGES.lodgeJacuzziNight,
                      IMAGES.gourmetBreakfastTerrace,
                      IMAGES.mistyRiverValley,
                    ],
                    0,
                    'Recorrido Visual Nativa'
                  );
                } else {
                  onNavigate('/galeria');
                }
              }}
              aria-label="Abrir recorrido visual del santuario"
              className="w-[74px] h-[74px] rounded-full bg-[#faf7f2] text-[#2f4137] hover:bg-[#d39364] hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-xl cursor-pointer"
            >
              <Play className="w-6 h-6 fill-current ml-0.5" />
            </button>

            <button
              onClick={() => onNavigate('/reservas')}
              className="resort-btn-copper"
            >
              Ir a Motor de Reservas Web
            </button>
          </div>
        </motion.div>
      </section>

      {/* 8. EDITORIAL HIGHLIGHTS / EXPERIENCES (Resort 128 Blog/Journal Grid) */}
      <section className="py-20 sm:py-32 bg-[#faf7f2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14"
          >
            <div className="lg:col-span-5">
              <div className="inline-block border-b border-[#2f4137]/25 pb-2 mb-3">
                <span className="text-xs uppercase tracking-[0.24em] text-[#d39364] font-medium">
                  Experiencias &amp; Entorno
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#2f4137] leading-[1.15]">
                Vida en el Bosque
              </h2>
            </div>

            <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <p className="text-[#5a7666] text-base leading-relaxed max-w-xl">
                Descubre senderos interpretativos entre cascadas, cocina de recolección en Restaurante Raíces y
                atardeceres frente al volcán.
              </p>
              <button
                onClick={() => onNavigate('/galeria')}
                className="text-xs uppercase tracking-[0.18em] text-[#2f4137] hover:text-[#d39364] border-b border-[#2f4137]/30 pb-1 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-end"
              >
                Ver Galería →
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[SERVICES_LIST[0], SERVICES_LIST[3]].map((item) => (
              <motion.article
                key={item.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                onClick={() => onNavigate('/servicios')}
                className="group cursor-pointer"
              >
                <div className="h-[340px] sm:h-[380px] overflow-hidden mb-5">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-3">
                  <div className="text-xs text-[#d39364] uppercase tracking-[0.16em]">
                    <span>{item.schedule}</span>
                  </div>
                  <h3 className="font-serif text-3xl text-[#2f4137] group-hover:text-[#d39364] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5a7666] leading-relaxed">{item.extendedDesc}</p>
                  <span className="inline-block text-xs uppercase tracking-[0.18em] text-[#2f4137] group-hover:text-[#d39364] border-b border-[#2f4137]/30 pb-1 pt-1 transition-colors">
                    Explorar Experiencia →
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
