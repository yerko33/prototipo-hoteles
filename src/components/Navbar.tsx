import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
  onOpenConcierge: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Inicio', path: '/' },
    { label: 'Habitaciones', path: '/habitaciones' },
    { label: 'Servicios', path: '/servicios' },
    { label: 'Galería', path: '/galeria' },
    { label: 'Ubicación', path: '/contacto' },
  ];

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 bg-[#faf7f2] border-b border-[#2f4137]/20 transition-shadow duration-200 ${
        isScrolled ? 'shadow-[0_6px_24px_rgba(47,65,55,0.08)]' : ''
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="h-[76px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="font-serif text-2xl sm:text-[28px] tracking-[0.18em] uppercase text-[#2f4137] hover:text-[#d39364] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f4137]"
          >
            NATIVA
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
            {navItems.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path !== '/' && currentPath.startsWith(item.path));
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`relative py-2 font-serif text-[18px] leading-none transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f4137] ${
                    isActive
                      ? 'text-[#d39364]'
                      : 'text-[#2f4137] hover:text-[#d39364]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#d39364]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="/reservas"
              onClick={(e) => handleLinkClick(e, '/reservas')}
              className="resort-btn-primary !py-3 !px-6 !text-[12px]"
            >
              Reservar Web
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 text-[#2f4137] hover:text-[#d39364] transition-colors focus-visible:outline-2 focus-visible:outline-[#2f4137]"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#faf7f2] border-t border-[#2f4137]/15 px-6 py-6 shadow-lg">
          <div className="flex flex-col divide-y divide-[#2f4137]/10">
            {navItems.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path !== '/' && currentPath.startsWith(item.path));
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`py-3.5 font-serif text-xl flex items-center justify-between transition-colors ${
                    isActive ? 'text-[#d39364]' : 'text-[#2f4137]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-sans uppercase tracking-widest">Actual</span>}
                </a>
              );
            })}
          </div>

          <div className="pt-5 mt-3 border-t border-[#2f4137]/15">
            <a
              href="/reservas"
              onClick={(e) => handleLinkClick(e, '/reservas')}
              className="resort-btn-primary w-full"
            >
              Reservar Web
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
