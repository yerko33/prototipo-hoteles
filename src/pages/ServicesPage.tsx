import React from 'react';
import { Clock, CheckCircle, Calendar, ArrowRight, Star } from 'lucide-react';
import { SERVICES_LIST } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#faf7f2] pb-24">
      {/* Header */}
      <section className="bg-[#2f4137] text-white py-20 sm:py-24 px-4 text-center border-b border-[#d39364]/30">
        <div className="max-w-[900px] mx-auto space-y-5">
          <div className="flex items-center justify-center gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-4 h-4 fill-[#d39364] text-[#d39364]" />
            ))}
          </div>
          <span className="text-xs uppercase tracking-[0.28em] text-[#d39364] block">
            Hospitalidad &amp; Experiencias de Sentidos
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white">
            Gastronomía de Autor &amp; Spa del Bosque
          </h1>
          <p className="text-[#faf7f2]/85 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Creemos en el verdadero descanso: el que reconecta tu reloj biológico con los ciclos de la tierra, la lluvia y los sabores auténticos de la Patagonia.
          </p>
        </div>
      </section>

      {/* Services List */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-20 space-y-24">
        {SERVICES_LIST.map((srv, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={srv.id}
              id={srv.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                isEven ? '' : 'lg:grid-flow-dense'
              }`}
            >
              {/* Image */}
              <div className={`lg:col-span-6 ${isEven ? '' : 'lg:col-start-7'}`}>
                <div className="relative border border-[#2f4137]/15 group h-80 sm:h-[450px] overflow-hidden">
                  <SafeImage
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {srv.priceNote && (
                    <div className="absolute bottom-4 left-4 right-4 bg-[#faf7f2] px-5 py-3 text-[#2f4137] text-xs border border-[#d39364]/30">
                      {srv.priceNote}
                    </div>
                  )}
                </div>
              </div>

              {/* Text Information */}
              <div className={`lg:col-span-6 space-y-6 ${isEven ? '' : 'lg:col-start-1'}`}>
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#d39364] block">
                    Servicio Exclusivo Nativa
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#2f4137]">{srv.title}</h2>
                  <p className="font-serif text-lg text-[#5a7666] italic">“{srv.subtitle}”</p>
                </div>

                <p className="text-[#5a7666] leading-relaxed text-sm sm:text-base">
                  {srv.extendedDesc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {srv.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-[#2f4137]">
                      <CheckCircle className="w-4 h-4 text-[#d39364] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-5 border-t border-[#2f4137]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-[#5a7666] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#d39364] shrink-0" />
                    <span>{srv.schedule}</span>
                  </div>

                  <button
                    onClick={() => onNavigate('/reservas')}
                    className="resort-btn-primary self-start sm:self-auto"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Reservar Estadía</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Philosophy Banner */}
      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-24 text-center">
        <div className="bg-[#f7eee3] p-10 sm:p-14 border border-[#d39364]/40 space-y-6">
          <h3 className="font-serif text-3xl sm:text-4xl text-[#2f4137]">
            Ingredientes Orgánicos &amp; Sustentabilidad Certificada
          </h3>
          <p className="text-[#5a7666] text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Nuestro huerto orgánico produce el 60% de las hortalizas de hoja y flores comestibles de nuestro menú. No utilizamos pesticidas químicos ni envases plásticos de un solo uso en nuestras habitaciones ni en el spa.
          </p>
          <button
            onClick={() => onNavigate('/habitaciones')}
            className="text-xs uppercase tracking-[0.18em] text-[#2f4137] hover:text-[#d39364] border-b border-[#2f4137]/30 pb-1 inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <span>Ver nuestras habitaciones compatibles con este estilo de vida</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
