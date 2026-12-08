import React from 'react';
import { Calendar, MessageSquare } from 'lucide-react';

interface FloatingReserveButtonProps {
  onReserveClick: () => void;
  onConciergeClick: () => void;
}

export const FloatingReserveButton: React.FC<FloatingReserveButtonProps> = ({
  onReserveClick,
  onConciergeClick,
}) => {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 pointer-events-auto">
      <button
        onClick={onConciergeClick}
        className="h-11 px-4 bg-[#faf7f2] hover:bg-[#f7eee3] text-[#2f4137] border border-[#2f4137]/25 shadow-lg transition-colors flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium whitespace-nowrap cursor-pointer"
        title="Consultar dudas con Concierge IA"
      >
        <MessageSquare className="w-4 h-4 text-[#d39364]" />
        <span>Concierge IA</span>
      </button>

      <button
        onClick={onReserveClick}
        className="hidden md:flex h-11 px-5 bg-[#2f4137] hover:bg-[#d39364] text-white border border-[#2f4137] hover:border-[#d39364] shadow-lg transition-colors items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap cursor-pointer"
      >
        <Calendar className="w-4 h-4" />
        <span>Reservar Ahora</span>
      </button>
    </div>
  );
};
