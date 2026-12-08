import React, { useState, useRef, useEffect } from 'react';
import { X, Send, User, Bot, Loader2, ArrowRight } from 'lucide-react';

interface Message {
  sender: 'bot' | 'user';
  text: string;
}

interface ConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToReserve: () => void;
}

export const ConciergeModal: React.FC<ConciergeModalProps> = ({
  isOpen,
  onClose,
  onGoToReserve,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: 'Bienvenido al Refugio Nativa. Soy Nativa, tu concierge virtual. Puedo asesorarte sobre nuestras 4 categorías de alojamiento (#suite, #cabanas, #familiar, #premium), el clima local o ayudarte con tu reserva directa.',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;

    const userMsg = inputText.trim();
    setInputText('');
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const response = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, history: messages }),
      });
      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: data.reply || 'No pude procesar la respuesta momentáneamente.' },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: 'He tenido una leve desconexión de red. Puedes consultar tarifas directamente en la pestaña Reservas.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    '¿Qué cabaña recomiendas para pareja?',
    'Voy con 4 niños, ¿qué refugio conviene?',
    '¿Incluye desayuno y hot tub?',
    '¿Cuál es el precio de la Suite Imperial?',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0e0e0e]/65 backdrop-blur-xs">
      <div className="bg-[#faf7f2] w-full max-w-xl border border-[#2f4137]/25 shadow-2xl overflow-hidden flex flex-col h-[600px] max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#2f4137] px-6 py-4 flex items-center justify-between text-[#faf7f2] border-b border-[#d39364]/40">
          <div>
            <h3 className="font-serif text-2xl tracking-wide text-white">NATIVA · Concierge</h3>
            <p className="text-xs text-[#d39364] uppercase tracking-[0.18em] mt-0.5">
              Asesoría de Estadía &amp; Reservas
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#faf7f2]/80 hover:text-[#d39364] transition-colors cursor-pointer"
            aria-label="Cerrar asistente"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#faf7f2]">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'bot' && (
                <div className="w-8 h-8 bg-[#2f4137] text-[#d39364] flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[82%] px-4 py-3 text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#2f4137] text-white'
                    : 'bg-[#f7eee3] text-[#2f4137] border border-[#2f4137]/15'
                }`}
              >
                {msg.text.split('\n').map((line, lIdx) => (
                  <p key={lIdx} className="mb-1.5 last:mb-0">
                    {line.replace(/\*\*(.*?)\*\*/g, '$1')}
                  </p>
                ))}
              </div>
              {msg.sender === 'user' && (
                <div className="w-8 h-8 bg-[#d39364] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-2.5 items-center text-[#5a7666] text-xs pl-11">
              <Loader2 className="w-4 h-4 animate-spin text-[#d39364]" />
              <span>Consultando disponibilidad en el bosque...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="px-4 py-2.5 bg-[#f7eee3] border-t border-[#2f4137]/15 overflow-x-auto flex gap-2 no-scrollbar">
          {quickPrompts.map((prompt, qIdx) => (
            <button
              key={qIdx}
              onClick={() => setInputText(prompt)}
              className="whitespace-nowrap shrink-0 px-3 py-1.5 text-xs bg-[#faf7f2] hover:bg-[#2f4137] hover:text-white border border-[#2f4137]/20 text-[#2f4137] transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Footer */}
        <form
          onSubmit={handleSend}
          className="p-4 bg-[#faf7f2] border-t border-[#2f4137]/15 flex gap-2 items-center"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Pregunta sobre cabañas, spa, desayuno o precios..."
            className="flex-1 px-4 py-3 bg-white border border-[#2f4137]/25 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137]"
          />
          <button
            type="submit"
            disabled={loading || !inputText.trim()}
            aria-label="Enviar mensaje"
            className="p-3 bg-[#2f4137] hover:bg-[#d39364] disabled:opacity-40 text-white transition-colors cursor-pointer"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>

        {/* Footer Action */}
        <div className="bg-[#2f4137] px-5 py-3 text-[#faf7f2] flex items-center justify-between text-xs">
          <span>¿Listo para asegurar tu fecha preferida?</span>
          <button
            onClick={() => {
              onClose();
              onGoToReserve();
            }}
            className="flex items-center gap-1.5 font-medium text-[#d39364] hover:text-white uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            <span>Motor de Reservas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
