import React, { useEffect } from 'react';
import { Users, Maximize2, CheckCircle, Calendar, ShieldCheck, Star } from 'lucide-react';
import { useHotelCatalog } from '../hooks/useHotelCatalog';
import { RoomCategory } from '../types';
import { SafeImage } from '../components/SafeImage';

interface RoomsPageProps {
  activeHash?: string;
  onNavigate: (path: string) => void;
  onSelectRoomForBooking: (roomId: string) => void;
  onOpenLightbox: (images: string[], index: number, title: string) => void;
}

export const RoomsPage: React.FC<RoomsPageProps> = ({
  activeHash,
  onNavigate,
  onSelectRoomForBooking,
  onOpenLightbox,
}) => {
  useEffect(() => {
    if (activeHash) {
      const el = document.getElementById(activeHash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [activeHash]);

  const { rooms, roomTypes } = useHotelCatalog();

  const defaultMeta: Record<string, { desc: string; badge: string }> = {
    suite: {
      desc: 'Diseñadas exclusivamente para parejas que buscan privacidad total, vistas al bosque virgen y diseño arquitectónico en madera nativa.',
      badge: 'Romántico & Exclusivo',
    },
    cabanas: {
      desc: 'Cabañas independientes completamente equipadas en medio del bosque, con tinas calientes (Hot Tubs) privadas y chimenea.',
      badge: 'Independencia & Confort',
    },
    familiar: {
      desc: 'Amplios refugios de hasta 3 dormitorios para vivir la aventura del sur en familia o grupos, con quinchos privados.',
      badge: 'Para Toda la Familia',
    },
    premium: {
      desc: 'Nuestras propiedades insignia con sauna finlandés privado, jacuzzi temperado y servicios exclusivos all-inclusive.',
      badge: 'Lujo Incomparable',
    },
  };

  const categories = roomTypes.map((rt) => ({
    id: rt.slug as RoomCategory,
    title: rt.label,
    desc: rt.description || defaultMeta[rt.slug]?.desc || 'Alojamientos exclusivos en el santuario natural Nativa.',
    badge: defaultMeta[rt.slug]?.badge || 'Colección Nativa',
  }));

  return (
    <div className="bg-[#faf7f2] pb-24">
      {/* Page Header */}
      <section className="relative bg-[#2f4137] text-white py-20 sm:py-24 px-4 text-center border-b border-[#d39364]/30">
        <div className="max-w-[900px] mx-auto space-y-5">
          <div className="flex items-center justify-center gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-4 h-4 fill-[#d39364] text-[#d39364]" />
            ))}
          </div>
          <span className="text-xs uppercase tracking-[0.28em] text-[#d39364] block">
            Guía Oficial de Alojamientos
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white">
            Habitaciones y Cabañas del Bosque
          </h1>
          <p className="text-[#faf7f2]/85 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Explora nuestras 4 categorías exclusivas. Cada refugio incluye desayuno campesino gourmet de cortesía y acceso a senderos privados.
          </p>

          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors border whitespace-nowrap shrink-0 ${
                  activeHash === cat.id
                    ? 'bg-[#d39364] text-white border-[#d39364]'
                    : 'bg-transparent text-[#faf7f2] border-[#faf7f2]/30 hover:border-[#d39364]'
                }`}
              >
                #{cat.id}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Sections */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-20 space-y-24">
        {categories.map((catMeta) => {
          const roomsInCat = rooms.filter((r) => r.category === catMeta.id);

          return (
            <section key={catMeta.id} id={catMeta.id} className="scroll-mt-28 space-y-10">
              {/* Category Header */}
              <div className="pb-6 border-b border-[#2f4137]/20 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#d39364] block mb-1">
                    Colección #{catMeta.id} · {catMeta.badge}
                  </span>
                  <h2 className="font-serif text-3xl md:text-5xl text-[#2f4137]">{catMeta.title}</h2>
                  <p className="text-[#5a7666] mt-2 max-w-2xl text-sm md:text-base leading-relaxed">
                    {catMeta.desc}
                  </p>
                </div>
              </div>

              {/* Accommodations List */}
              <div className="grid grid-cols-1 gap-12">
                {roomsInCat.map((room) => (
                  <div
                    key={room.id}
                    className="bg-white border border-[#2f4137]/15 grid grid-cols-1 lg:grid-cols-12 items-stretch"
                  >
                    {/* Left: Interactive Gallery */}
                    <div className="lg:col-span-6 p-6 bg-[#f7eee3] flex flex-col justify-between space-y-4">
                      <div
                        onClick={() => onOpenLightbox(room.images, 0, room.title)}
                        className="relative h-72 sm:h-96 w-full overflow-hidden cursor-pointer group"
                      >
                        <SafeImage
                          src={room.images[0]}
                          alt={room.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-[#0e0e0e]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="flex items-center gap-2 bg-[#faf7f2] text-[#2f4137] px-5 py-2.5 text-xs uppercase tracking-[0.16em]">
                            <Maximize2 className="w-4 h-4 text-[#d39364]" /> Ampliar Galería ({room.images.length})
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        {room.images.slice(1, 4).map((imgUrl, thumbIdx) => (
                          <div
                            key={thumbIdx}
                            onClick={() => onOpenLightbox(room.images, thumbIdx + 1, room.title)}
                            className="relative h-20 sm:h-24 overflow-hidden cursor-pointer group border border-[#2f4137]/15"
                          >
                            <SafeImage
                              src={imgUrl}
                              alt={`${room.title} vista ${thumbIdx + 2}`}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right: Spec & CTA */}
                    <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2f4137]/15 pb-5">
                          <div>
                            <span className="text-xs uppercase tracking-[0.18em] text-[#d39364] block mb-1">
                              {room.categoryLabel}
                            </span>
                            <h3 className="font-serif text-3xl sm:text-4xl text-[#2f4137]">
                              {room.title}
                            </h3>
                          </div>
                          <div className="text-left sm:text-right">
                            <span className="text-xs text-[#5a7666] block uppercase tracking-wider">
                              Tarifa / Noche
                            </span>
                            <span className="font-serif text-3xl text-[#2f4137] tabular-nums">
                              ${room.priceClp.toLocaleString('es-CL')} CLP
                            </span>
                            <span className="text-xs text-[#5a7666] block tabular-nums">
                              ({room.priceUsd} USD)
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#5a7666] bg-[#faf7f2] px-4 py-3 border border-[#2f4137]/15">
                          <span className="flex items-center gap-1.5 text-[#2f4137]">
                            <Users className="w-4 h-4 text-[#d39364]" /> {room.capacity}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">Superficie: {room.sizeSqm} m²</span>
                          <span aria-hidden="true">·</span>
                          <span>{room.bedType.split('con')[0]}</span>
                        </div>

                        <div>
                          <h4 className="text-xs uppercase tracking-[0.18em] text-[#d39364] mb-2">
                            Experiencia &amp; Arquitectura
                          </h4>
                          <p className="text-[#5a7666] text-sm sm:text-base leading-relaxed">
                            {room.fullDesc}
                          </p>
                        </div>

                        <div>
                          <h4 className="text-xs uppercase tracking-[0.18em] text-[#2f4137] mb-3">
                            Equipamiento &amp; Amenities Incluidos
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#5a7666]">
                            {room.equipment.map((eq, eqIdx) => (
                              <div key={eqIdx} className="flex items-start gap-2">
                                <CheckCircle className="w-4 h-4 text-[#d39364] shrink-0 mt-0.5" />
                                <span>{eq}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-[#2f4137]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="text-xs text-[#2f4137]">
                          <span className="flex items-center gap-1.5 font-medium">
                            <ShieldCheck className="w-4 h-4 text-[#d39364]" /> Desayuno Campesino Gourmet Incluido
                          </span>
                          <span className="text-[#5a7666] block mt-0.5">
                            Disponibilidad verificable al instante
                          </span>
                        </div>

                        <button
                          onClick={() => {
                            onSelectRoomForBooking(room.id);
                            onNavigate('/reservas');
                          }}
                          className="resort-btn-primary w-full sm:w-auto"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>Reservar Esta Categoría</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
