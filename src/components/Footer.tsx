import React from 'react';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent, path: string, hash?: string) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className="bg-[#2f4137] text-[#faf7f2] pt-16 sm:pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Centered Top Brand Logo (Resort 128 Signature) */}
        <div className="text-center pb-12 border-b border-[#faf7f2]/20">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-block font-serif text-4xl sm:text-5xl tracking-[0.22em] text-[#faf7f2] uppercase hover:text-[#d39364] transition-colors"
          >
            NATIVA
          </a>
          <p className="mt-3 text-xs uppercase tracking-[0.28em] text-[#d39364]">
            Hotel Boutique &amp; Cabañas Premium · Patagonia Norte
          </p>
        </div>

        {/* 3-Column Architectural Grid with Vertical Hairline Dividers */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#faf7f2]/20 py-12 text-center">
          {/* Col 1: Ubicación */}
          <div className="px-6 py-6 md:py-2 flex flex-col items-center justify-between space-y-4">
            <h6 className="font-sans text-xs uppercase tracking-[0.24em] text-[#d39364] font-medium">
              Ubicación
            </h6>
            <div className="space-y-2 text-sm text-[#faf7f2]/85 leading-relaxed max-w-xs">
              <p className="inline-flex items-start justify-center gap-2">
                <MapPin className="w-4 h-4 text-[#d39364] shrink-0 mt-1" />
                <span>Camino al Volcán Km 14.5, Sector Valle del Río, Sur de Chile.</span>
              </p>
            </div>
            <a
              href="/contacto"
              onClick={(e) => handleLinkClick(e, '/contacto')}
              className="text-xs uppercase tracking-[0.18em] text-[#faf7f2] hover:text-[#d39364] border-b border-[#faf7f2]/30 hover:border-[#d39364] pb-1 transition-colors"
            >
              Cómo Llegar
            </a>
          </div>

          {/* Col 2: Reservas */}
          <div className="px-6 py-6 md:py-2 flex flex-col items-center justify-between space-y-4">
            <h6 className="font-sans text-xs uppercase tracking-[0.24em] text-[#d39364] font-medium">
              Reservas Directas
            </h6>
            <div className="space-y-2 text-sm text-[#faf7f2]/90">
              <a
                href="tel:+56988776655"
                className="flex items-center justify-center gap-2 hover:text-[#d39364] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#d39364]" />
                <span className="tabular-nums">+56 9 8877 6655 (24 hrs)</span>
              </a>
              <a
                href="mailto:reservas@hotelnativa.cl"
                className="flex items-center justify-center gap-2 hover:text-[#d39364] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#d39364]" />
                <span>reservas@hotelnativa.cl</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-[0.15em]">
              <a
                href="/habitaciones"
                onClick={(e) => handleLinkClick(e, '/habitaciones')}
                className="text-[#faf7f2]/80 hover:text-[#d39364] transition-colors"
              >
                Alojamientos
              </a>
              <span className="text-[#faf7f2]/30">·</span>
              <a
                href="/servicios"
                onClick={(e) => handleLinkClick(e, '/servicios')}
                className="text-[#faf7f2]/80 hover:text-[#d39364] transition-colors"
              >
                Spa &amp; Raíces
              </a>
              <span className="text-[#faf7f2]/30">·</span>
              <a
                href="/reservas"
                onClick={(e) => handleLinkClick(e, '/reservas')}
                className="text-[#d39364] hover:text-white transition-colors"
              >
                Cotizar
              </a>
            </div>
          </div>

          {/* Col 3: Categorías & Redes */}
          <div className="px-6 py-6 md:py-2 flex flex-col items-center justify-between space-y-4">
            <h6 className="font-sans text-xs uppercase tracking-[0.24em] text-[#d39364] font-medium">
              Categorías &amp; Redes
            </h6>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-[#faf7f2]/85">
              <a
                href="/habitaciones#suite"
                onClick={(e) => handleLinkClick(e, '/habitaciones', 'suite')}
                className="hover:text-[#d39364] transition-colors"
              >
                #suite
              </a>
              <span className="text-[#faf7f2]/30">/</span>
              <a
                href="/habitaciones#cabanas"
                onClick={(e) => handleLinkClick(e, '/habitaciones', 'cabanas')}
                className="hover:text-[#d39364] transition-colors"
              >
                #cabanas
              </a>
              <span className="text-[#faf7f2]/30">/</span>
              <a
                href="/habitaciones#familiar"
                onClick={(e) => handleLinkClick(e, '/habitaciones', 'familiar')}
                className="hover:text-[#d39364] transition-colors"
              >
                #familiar
              </a>
              <span className="text-[#faf7f2]/30">/</span>
              <a
                href="/habitaciones#premium"
                onClick={(e) => handleLinkClick(e, '/habitaciones', 'premium')}
                className="hover:text-[#d39364] transition-colors"
              >
                #premium
              </a>
            </div>
            <div className="flex items-center justify-center gap-3">
              <a
                href="/galeria"
                onClick={(e) => handleLinkClick(e, '/galeria')}
                aria-label="Instagram"
                className="w-10 h-10 border border-[#faf7f2]/25 hover:border-[#d39364] hover:text-[#d39364] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="/galeria"
                onClick={(e) => handleLinkClick(e, '/galeria')}
                aria-label="Facebook"
                className="w-10 h-10 border border-[#faf7f2]/25 hover:border-[#d39364] hover:text-[#d39364] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-[#faf7f2]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#faf7f2]/70">
          <p>
            © {new Date().getFullYear()} Hotel Boutique &amp; Cabañas Premium Nativa. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="/reservas"
              onClick={(e) => handleLinkClick(e, '/reservas')}
              className="hover:text-[#d39364] transition-colors"
            >
              Términos de Reserva
            </a>
            <a
              href="/contacto"
              onClick={(e) => handleLinkClick(e, '/contacto')}
              className="hover:text-[#d39364] transition-colors"
            >
              Sello S Sustentabilidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
