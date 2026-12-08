import React, { useState } from 'react';
import { Maximize2, Star } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

interface GalleryPageProps {
  onOpenLightbox: (images: string[], index: number, title: string) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenLightbox }) => {
  const [filter, setFilter] = useState<'todas' | 'alojamientos' | 'entorno' | 'spa' | 'gastronomia'>('todas');

  const filteredItems =
    filter === 'todas' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  const categories = [
    { id: 'todas', label: 'Todo el Hotel' },
    { id: 'alojamientos', label: 'Cabañas & Suites' },
    { id: 'entorno', label: 'Bosque & Río' },
    { id: 'spa', label: 'Hot Tubs & Wellness' },
    { id: 'gastronomia', label: 'Restaurante Raíces' },
  ];

  const allUrls = filteredItems.map((x) => x.url);

  return (
    <div className="bg-[#faf7f2] pb-24 min-h-screen">
      {/* Header */}
      <section className="bg-[#2f4137] text-white py-20 sm:py-24 px-4 text-center border-b border-[#d39364]/30">
        <div className="max-w-[900px] mx-auto space-y-5">
          <div className="flex items-center justify-center gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-4 h-4 fill-[#d39364] text-[#d39364]" />
            ))}
          </div>
          <span className="text-xs uppercase tracking-[0.28em] text-[#d39364] block">
            Galería Visual Inmersiva
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white">
            Ventanas a la Naturaleza Virgen
          </h1>
          <p className="text-[#faf7f2]/85 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Explora rincones reales de nuestro hotel boutique. Haz clic en cualquier foto para abrir el modo inmersivo de pantalla completa con teclas de dirección.
          </p>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-5">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id as any)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors border whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === c.id
                    ? 'bg-[#d39364] text-white border-[#d39364]'
                    : 'bg-transparent text-[#faf7f2] border-[#faf7f2]/30 hover:border-[#d39364]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Grid */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-16">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(allUrls, index, item.title)}
              className="break-inside-avoid relative overflow-hidden cursor-pointer group border border-[#2f4137]/15 bg-white"
            >
              <SafeImage
                src={item.url}
                alt={item.title}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e]/85 via-[#0e0e0e]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#d39364] mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif text-xl flex items-center justify-between gap-2">
                  <span>{item.title}</span>
                  <Maximize2 className="w-4 h-4 text-[#d39364] shrink-0" />
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
