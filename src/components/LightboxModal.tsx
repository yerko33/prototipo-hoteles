import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex?: (index: number) => void;
  title?: string;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  images,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext,
  onSelectIndex,
  title,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !images || images.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0e0e]/95 backdrop-blur-xs">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 px-6 py-5 flex items-center justify-between text-[#faf7f2] z-10 border-b border-white/10">
        <div className="font-serif text-xl sm:text-2xl tracking-wide text-[#faf7f2]">
          {title || 'Galería Inmersiva'}{' '}
          <span className="text-sm font-sans text-[#d39364] ml-2 tabular-nums">
            {currentIndex + 1} / {images.length}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-2.5 border border-white/20 hover:border-[#d39364] hover:text-[#d39364] text-white transition-colors cursor-pointer"
          aria-label="Cerrar galería"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image View */}
      <div className="relative max-w-5xl max-h-[76vh] px-14 flex items-center justify-center">
        <SafeImage
          key={`${currentIndex}-${images[currentIndex]}`}
          src={images[currentIndex]}
          alt={title || `Imagen ${currentIndex + 1}`}
          className="max-h-[76vh] max-w-full object-contain select-none shadow-2xl"
        />
      </div>

      {/* Navigation Controls */}
      {images.length > 1 && (
        <>
          <button
            onClick={onPrev}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#2f4137] hover:bg-[#d39364] text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={onNext}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#2f4137] hover:bg-[#d39364] text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Bottom Thumbnails */}
      {images.length > 1 && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 max-w-xl px-3 py-2 overflow-x-auto flex gap-2 no-scrollbar bg-[#0e0e0e]/70 border border-white/15">
          {images.map((imgUrl, idx) => (
            <button
              key={idx}
              onClick={() => {
                if (onSelectIndex) {
                  onSelectIndex(idx);
                } else if (idx > currentIndex) {
                  for (let i = 0; i < idx - currentIndex; i++) onNext();
                } else if (idx < currentIndex) {
                  for (let i = 0; i < currentIndex - idx; i++) onPrev();
                }
              }}
              className={`w-14 h-12 overflow-hidden transition-opacity shrink-0 border-2 cursor-pointer ${
                idx === currentIndex
                  ? 'border-[#d39364] opacity-100'
                  : 'border-transparent opacity-50 hover:opacity-85'
              }`}
            >
              <SafeImage src={imgUrl} alt="Miniatura" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
