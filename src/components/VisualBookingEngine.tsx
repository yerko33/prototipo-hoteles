import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Users,
  CheckCircle,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Minus,
  Plus,
  Check,
} from 'lucide-react';
import { EXTRA_EXPERIENCES } from '../data/mockData';
import { useHotelCatalog } from '../hooks/useHotelCatalog';
import { BookingState } from '../types';
import { SafeImage } from './SafeImage';

interface VisualBookingEngineProps {
  initialRoomId?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialAdults?: number;
  initialChildren?: number;
  onBookingSuccess: (reserva: any) => void;
  isWidgetMode?: boolean;
  onOpenFullEngine?: () => void;
}

export const VisualBookingEngine: React.FC<VisualBookingEngineProps> = ({
  initialRoomId,
  initialCheckIn,
  initialCheckOut,
  initialAdults = 2,
  initialChildren = 0,
  onBookingSuccess,
  isWidgetMode = false,
  onOpenFullEngine,
}) => {
  const { rooms } = useHotelCatalog();

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextDay = new Date();
  nextDay.setDate(nextDay.getDate() + 3);

  const [state, setState] = useState<BookingState>({
    checkIn: initialCheckIn || tomorrow.toISOString().split('T')[0],
    checkOut: initialCheckOut || nextDay.toISOString().split('T')[0],
    adults: initialAdults,
    children: initialChildren,
    guests: initialAdults + initialChildren,
    selectedRoomId: initialRoomId || rooms[0]?.id || '',
    selectedExtras: [],
    step: 1,
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    guestCountry: 'Chile',
    specialRequests: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<any | null>(null);
  const [datedRooms, setDatedRooms] = useState(rooms);
  const [loadingAvailability, setLoadingAvailability] = useState(false);

  useEffect(() => {
    setDatedRooms(rooms);
  }, [rooms]);

  useEffect(() => {
    if (!state.checkIn || !state.checkOut) return;
    let cancelled = false;
    setLoadingAvailability(true);
    fetch(`/api/rooms?checkIn=${encodeURIComponent(state.checkIn)}&checkOut=${encodeURIComponent(state.checkOut)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.rooms?.length) return;
        setDatedRooms(data.rooms);
        setState((prev) => {
          const validRooms = data.rooms.filter(
            (r: any) => r.availableCount === undefined || r.availableCount > 0
          );
          const current = validRooms.find((r: any) => r.id === prev.selectedRoomId);
          if (!current && validRooms.length > 0) {
            const compat =
              validRooms.find((r: any) => r.maxGuests >= prev.adults + prev.children) || validRooms[0];
            return { ...prev, selectedRoomId: compat.id };
          }
          return prev;
        });
      })
      .catch(() => null)
      .finally(() => {
        if (!cancelled) setLoadingAvailability(false);
      });
    return () => {
      cancelled = true;
    };
  }, [state.checkIn, state.checkOut]);

  const availableRooms = datedRooms.filter(
    (r) => r.availableCount === undefined || r.availableCount > 0
  );

  const totalGuests = state.adults + state.children;

  const selectedRoom =
    availableRooms.find((r) => r.id === state.selectedRoomId) || availableRooms[0] || rooms[0];

  const start = new Date(state.checkIn);
  const end = new Date(state.checkOut);
  const nights = Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 3600 * 24)));

  const roomTotal = selectedRoom.priceClp * nights;
  const extrasTotal = EXTRA_EXPERIENCES.filter((ex) =>
    state.selectedExtras.includes(ex.id)
  ).reduce((acc, ex) => acc + ex.priceClp, 0);
  const grandTotal = roomTotal + extrasTotal;

  const handleCheckInChange = (newCheckIn: string) => {
    const inDate = new Date(newCheckIn);
    const outDate = new Date(state.checkOut);
    let updatedCheckOut = state.checkOut;
    if (outDate <= inDate) {
      const next = new Date(inDate);
      next.setDate(next.getDate() + 1);
      updatedCheckOut = next.toISOString().split('T')[0];
    }
    setState((prev) => ({
      ...prev,
      checkIn: newCheckIn,
      checkOut: updatedCheckOut,
    }));
  };

  const updateGuestsCount = (nextAdults: number, nextChildren: number) => {
    const safeAdults = Math.max(1, Math.min(8, nextAdults));
    const safeChildren = Math.max(0, Math.min(6, nextChildren));
    const newTotal = safeAdults + safeChildren;

    setState((prev) => {
      const currentRoom = rooms.find((r) => r.id === prev.selectedRoomId);
      let nextRoomId = prev.selectedRoomId;
      if (!currentRoom || currentRoom.maxGuests < newTotal) {
        const firstCompatible = rooms.find((r) => r.maxGuests >= newTotal);
        if (firstCompatible) nextRoomId = firstCompatible.id;
      }
      return {
        ...prev,
        adults: safeAdults,
        children: safeChildren,
        guests: newTotal,
        selectedRoomId: nextRoomId,
      };
    });
  };

  const toggleExtra = (id: string) => {
    setState((prev) => ({
      ...prev,
      selectedExtras: prev.selectedExtras.includes(id)
        ? prev.selectedExtras.filter((x) => x !== id)
        : [...prev.selectedExtras, id],
    }));
  };

  const handleConfirmReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.guestName || !state.guestEmail) return;

    setSubmitting(true);
    setBookingError('');
    try {
      const payload = {
        ...state,
        guests: totalGuests,
        roomTitle: selectedRoom.title,
        roomCategory: selectedRoom.categoryLabel,
        nights,
        roomTotal,
        extrasTotal,
        grandTotal,
        status: 'confirmada',
      };

      const resp = await fetch('/api/reservas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setBookingError(data.error || 'No fue posible confirmar la reserva para estas fechas.');
        return;
      }
      setConfirmedBooking(data.booking || payload);
      onBookingSuccess(data.booking || payload);
      setState((prev) => ({ ...prev, step: 5 }));
    } catch {
      setBookingError('Error de conexión al guardar la reserva. Intenta nuevamente.');
    } finally {
      setSubmitting(false);
    }
  };

  if (isWidgetMode) {
    return (
      <div className="bg-[#faf7f2]/20 backdrop-blur-[6px] p-6 border border-[#faf7f2]/25 text-white">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#faf7f2]/20">
          <span className="font-serif text-lg tracking-wider text-white">Cotizador Directo</span>
          <span className="text-xs text-[#d39364] uppercase tracking-widest">
            Mejor Tarifa Garantizada
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#d39364] mb-1">
              Check-In
            </label>
            <input
              type="date"
              value={state.checkIn}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="w-full bg-[#0e0e0e]/30 border border-[#faf7f2]/25 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#d39364] tabular-nums"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#d39364] mb-1">
              Check-Out
            </label>
            <input
              type="date"
              value={state.checkOut}
              min={state.checkIn}
              onChange={(e) => setState({ ...state, checkOut: e.target.value })}
              className="w-full bg-[#0e0e0e]/30 border border-[#faf7f2]/25 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#d39364] tabular-nums"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#d39364] mb-1">
              Adultos / Niños
            </label>
            <select
              value={`${state.adults}-${state.children}`}
              onChange={(e) => {
                const [a, c] = e.target.value.split('-').map(Number);
                updateGuestsCount(a, c);
              }}
              className="w-full bg-[#0e0e0e]/30 border border-[#faf7f2]/25 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#d39364]"
            >
              <option value="2-0" className="bg-[#2f4137]">2 Adultos</option>
              <option value="1-0" className="bg-[#2f4137]">1 Adulto</option>
              <option value="2-1" className="bg-[#2f4137]">2 Adultos, 1 Niño</option>
              <option value="2-2" className="bg-[#2f4137]">2 Adultos, 2 Niños</option>
              <option value="4-0" className="bg-[#2f4137]">4 Adultos</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-3 gap-4 border-t border-[#faf7f2]/20">
          <div className="text-left w-full sm:w-auto">
            <span className="text-xs text-[#faf7f2]/80 block">
              Valor estimado ({nights} noches)
            </span>
            <span className="font-serif text-2xl text-[#d39364] tabular-nums">
              ${(selectedRoom.priceClp * nights).toLocaleString('es-CL')} CLP
            </span>
          </div>

          <button onClick={onOpenFullEngine} className="resort-btn-copper w-full sm:w-auto">
            <span>Reservar Ahora</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  const stepsMeta = [
    { n: 1, short: 'Paso 01', label: 'Fechas y Huéspedes' },
    { n: 2, short: 'Paso 02', label: 'Habitación' },
    { n: 3, short: 'Paso 03', label: 'Experiencias Extra' },
    { n: 4, short: 'Paso 04', label: 'Confirmación' },
  ];

  const progressPercent = state.step >= 5 ? 100 : ((state.step - 1) / (stepsMeta.length - 1)) * 100;

  return (
    <div className="bg-white border border-[#2f4137]/15 shadow-sm overflow-hidden">
      {/* Top 4-Step Editorial Progress Bar */}
      <div className="bg-[#2f4137] text-white p-6 md:p-8 border-b border-[#d39364]/30 space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#d39364] block mb-1">
              Reserva Directa · Sin Intermediarios
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white">
              Motor Visual de Reservas Directas
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#faf7f2]/75 max-w-md">
            Desayuno Campesino Gourmet y acceso a senderos incluidos en tu estadía.
          </p>
        </div>

        {/* Professional Stepper */}
        <div className="relative pt-1">
          {/* Connecting track on md+ */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[22px] left-[12%] right-[12%] h-[2px] bg-[#faf7f2]/15"
          >
            <div
              className="h-full bg-[#d39364] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 relative z-10">
            {stepsMeta.map((s) => {
              const isCurrent = state.step === s.n;
              const isCompleted = state.step > s.n;
              const isClickable = isCompleted && state.step < 5;

              return (
                <button
                  key={s.n}
                  type="button"
                  disabled={!isClickable}
                  onClick={() => {
                    if (isClickable) {
                      setState((prev) => ({ ...prev, step: s.n }));
                    }
                  }}
                  className={`group flex md:flex-col items-center md:text-center gap-3 md:gap-2.5 p-2.5 md:p-1 rounded-sm transition-all ${
                    isClickable ? 'cursor-pointer' : 'cursor-default'
                  } ${
                    isCurrent
                      ? 'bg-[#faf7f2]/10 md:bg-transparent'
                      : 'bg-transparent'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-medium shrink-0 transition-all duration-300 ${
                      isCompleted
                        ? 'bg-[#d39364] text-[#0e0e0e] shadow-md group-hover:scale-105'
                        : isCurrent
                        ? 'bg-[#d39364] text-white ring-4 ring-[#d39364]/25 shadow-lg'
                        : 'bg-[#25342c] text-[#faf7f2]/55 border border-[#faf7f2]/25'
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : `0${s.n}`}
                  </span>

                  <div className="text-left md:text-center min-w-0">
                    <span
                      className={`block text-[10px] uppercase tracking-[0.2em] ${
                        isCurrent || isCompleted ? 'text-[#d39364]' : 'text-[#faf7f2]/45'
                      }`}
                    >
                      {s.short}
                    </span>
                    <span
                      className={`block text-xs sm:text-sm font-medium truncate transition-colors ${
                        isCurrent
                          ? 'text-white'
                          : isCompleted
                          ? 'text-[#faf7f2]/90 group-hover:text-[#d39364]'
                          : 'text-[#faf7f2]/50'
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-6 md:p-10">
        {/* PASO 1: FECHA DE LLEGADA, FECHA DE SALIDA Y CANTIDAD DE HUÉSPEDES (ADULTOS Y NIÑOS) */}
        {state.step === 1 && (
          <div className="space-y-8 max-w-4xl mx-auto">
            <div className="border-b border-[#2f4137]/15 pb-4">
              <span className="text-xs uppercase tracking-[0.2em] text-[#d39364] block mb-1">
                Paso 1 de 4
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#2f4137]">
                Selecciona tus Fechas y Huéspedes
              </h3>
              <p className="text-sm text-[#5a7666] mt-1">
                Indica tu fecha de llegada, salida y cuántas personas viajarán para mostrarte los alojamientos disponibles.
              </p>
            </div>

            {/* Fechas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#f7eee3] p-6 sm:p-8 border border-[#2f4137]/15">
              <div>
                <label
                  htmlFor="step1-checkin"
                  className="text-xs uppercase tracking-[0.16em] text-[#2f4137] font-medium mb-2 flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-[#d39364]" /> Fecha de Llegada (Check-In)
                </label>
                <input
                  id="step1-checkin"
                  type="date"
                  value={state.checkIn}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => handleCheckInChange(e.target.value)}
                  className="w-full bg-white border border-[#2f4137]/20 px-4 py-3.5 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="step1-checkout"
                  className="text-xs uppercase tracking-[0.16em] text-[#2f4137] font-medium mb-2 flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-[#d39364]" /> Fecha de Salida (Check-Out)
                </label>
                <input
                  id="step1-checkout"
                  type="date"
                  value={state.checkOut}
                  min={state.checkIn}
                  onChange={(e) => setState({ ...state, checkOut: e.target.value })}
                  className="w-full bg-white border border-[#2f4137]/20 px-4 py-3.5 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137] tabular-nums"
                />
              </div>
            </div>

            {/* Cantidad de Huéspedes: Adultos y Niños */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Adultos */}
              <div className="bg-[#faf7f2] p-6 border border-[#2f4137]/15 flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.16em] text-[#d39364] block mb-1">
                    Mayores de 12 años
                  </span>
                  <h4 className="font-serif text-2xl text-[#2f4137]">Cantidad de Adultos</h4>
                  <p className="text-xs text-[#5a7666] mt-0.5">Mínimo 1 adulto por reserva</p>
                </div>

                <div className="flex items-center border border-[#2f4137]/25 bg-white">
                  <button
                    type="button"
                    aria-label="Disminuir adultos"
                    disabled={state.adults <= 1}
                    onClick={() => updateGuestsCount(state.adults - 1, state.children)}
                    className="w-11 h-11 flex items-center justify-center text-[#2f4137] hover:bg-[#f7eee3] disabled:opacity-35 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-serif text-2xl text-[#2f4137] tabular-nums">
                    {state.adults}
                  </span>
                  <button
                    type="button"
                    aria-label="Aumentar adultos"
                    disabled={state.adults >= 8}
                    onClick={() => updateGuestsCount(state.adults + 1, state.children)}
                    className="w-11 h-11 flex items-center justify-center text-[#2f4137] hover:bg-[#f7eee3] disabled:opacity-35 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Niños */}
              <div className="bg-[#faf7f2] p-6 border border-[#2f4137]/15 flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.16em] text-[#d39364] block mb-1">
                    Hasta 12 años
                  </span>
                  <h4 className="font-serif text-2xl text-[#2f4137]">Cantidad de Niños</h4>
                  <p className="text-xs text-[#5a7666] mt-0.5">Opcional según tu grupo familiar</p>
                </div>

                <div className="flex items-center border border-[#2f4137]/25 bg-white">
                  <button
                    type="button"
                    aria-label="Disminuir niños"
                    disabled={state.children <= 0}
                    onClick={() => updateGuestsCount(state.adults, state.children - 1)}
                    className="w-11 h-11 flex items-center justify-center text-[#2f4137] hover:bg-[#f7eee3] disabled:opacity-35 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-serif text-2xl text-[#2f4137] tabular-nums">
                    {state.children}
                  </span>
                  <button
                    type="button"
                    aria-label="Aumentar niños"
                    disabled={state.children >= 6}
                    onClick={() => updateGuestsCount(state.adults, state.children + 1)}
                    className="w-11 h-11 flex items-center justify-center text-[#2f4137] hover:bg-[#f7eee3] disabled:opacity-35 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Summary & Continue */}
            <div className="bg-[#2f4137] text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-sm">
                <Users className="w-5 h-5 text-[#d39364] shrink-0" />
                <div>
                  <span className="text-[#faf7f2]/75 block text-xs uppercase tracking-wider">
                    Resumen de Estadía
                  </span>
                  <span className="tabular-nums font-medium">
                    {nights} {nights === 1 ? 'noche' : 'noches'} ({state.checkIn} al {state.checkOut}) ·{' '}
                    {state.adults} {state.adults === 1 ? 'adulto' : 'adultos'}
                    {state.children > 0
                      ? `, ${state.children} ${state.children === 1 ? 'niño' : 'niños'}`
                      : ''}{' '}
                    ({totalGuests} huéspedes)
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, step: 2 }))}
                className="resort-btn-copper w-full sm:w-auto"
              >
                <span>Elegir Habitación</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* PASO 2: SELECCIÓN DE LA HABITACIÓN */}
        {state.step === 2 && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#2f4137]/15">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#d39364] block mb-1">
                  Paso 2 de 4 · {nights} {nights === 1 ? 'noche' : 'noches'} · {state.adults} adultos
                  {state.children > 0 ? `, ${state.children} niños` : ''}
                </span>
                <h3 className="font-serif text-3xl text-[#2f4137]">
                  Elige tu Habitación o Cabaña
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, step: 1 }))}
                className="text-xs uppercase tracking-[0.14em] text-[#2f4137] hover:text-[#d39364] border-b border-[#2f4137]/30 pb-1 cursor-pointer"
              >
                ← Cambiar fechas o huéspedes
              </button>
            </div>

            {loadingAvailability ? (
              <div className="bg-[#faf7f2] border border-[#2f4137]/15 p-10 text-center text-sm text-[#5a7666]">
                Verificando disponibilidad real para las fechas seleccionadas...
              </div>
            ) : availableRooms.length === 0 ? (
              <div className="bg-[#f7eee3] border border-[#d39364]/40 p-10 text-center space-y-3">
                <h4 className="font-serif text-2xl text-[#2f4137]">
                  Sin disponibilidad para estas fechas
                </h4>
                <p className="text-sm text-[#5a7666] max-w-md mx-auto">
                  Todas nuestras habitaciones y cabañas están reservadas entre el {state.checkIn} y el {state.checkOut}. Prueba seleccionando otro rango de fechas.
                </p>
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, step: 1 }))}
                  className="resort-btn-primary mt-2"
                >
                  Cambiar Fechas
                </button>
              </div>
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {availableRooms.map((room) => {
                const isSelected = state.selectedRoomId === room.id;
                const fitsGroup = room.maxGuests >= totalGuests;

                return (
                  <div
                    key={room.id}
                    onClick={() => {
                      if (fitsGroup) {
                        setState((prev) => ({ ...prev, selectedRoomId: room.id }));
                      }
                    }}
                    className={`transition-colors border flex flex-col justify-between ${
                      !fitsGroup
                        ? 'border-[#2f4137]/10 bg-[#faf7f2]/60 opacity-60 cursor-not-allowed'
                        : isSelected
                        ? 'border-[#2f4137] bg-[#f7eee3] cursor-pointer'
                        : 'border-[#2f4137]/15 bg-[#faf7f2] hover:border-[#d39364] cursor-pointer'
                    }`}
                  >
                    <div className="relative h-60 w-full overflow-hidden">
                      <SafeImage
                        src={room.images[0]}
                        alt={room.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-3 left-3 bg-[#faf7f2] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#2f4137]">
                        {room.categoryLabel}
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-serif text-2xl text-[#2f4137]">{room.title}</h4>
                          {isSelected && fitsGroup && (
                            <CheckCircle className="w-5 h-5 text-[#2f4137] shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-[#5a7666] mt-1 tabular-nums">
                          Capacidad: {room.capacity} · {room.sizeSqm} m²
                        </p>
                        {!fitsGroup && (
                          <p className="text-xs text-[#a85134] mt-2 font-medium">
                            Capacidad máxima de {room.maxGuests} personas (tu grupo es de {totalGuests}).
                          </p>
                        )}
                        <p className="text-sm text-[#5a7666] mt-3 line-clamp-2 leading-relaxed">
                          {room.shortDesc}
                        </p>
                      </div>

                      <div className="pt-5 mt-5 border-t border-[#2f4137]/15 flex items-center justify-between gap-4">
                        <div>
                          <span className="text-xs text-[#5a7666] block tabular-nums">
                            ${room.priceClp.toLocaleString('es-CL')} CLP / noche
                          </span>
                          <span className="font-serif text-2xl text-[#2f4137] tabular-nums">
                            ${(room.priceClp * nights).toLocaleString('es-CL')} CLP
                          </span>
                          <span className="text-xs text-[#5a7666] ml-1.5 tabular-nums">
                            ({nights} {nights === 1 ? 'noche' : 'noches'})
                          </span>
                        </div>

                        <span
                          className={`px-4 py-2 text-xs uppercase tracking-[0.14em] whitespace-nowrap ${
                            !fitsGroup
                              ? 'border border-[#2f4137]/20 text-[#5a7666]'
                              : isSelected
                              ? 'bg-[#2f4137] text-white'
                              : 'border border-[#2f4137]/30 text-[#2f4137]'
                          }`}
                        >
                          {!fitsGroup ? 'No disponible' : isSelected ? 'Seleccionada' : 'Seleccionar'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            )}

            <div className="bg-[#f7eee3] p-6 border border-[#2f4137]/15 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <p className="text-xs text-[#5a7666] uppercase tracking-[0.16em]">
                  Alojamiento Seleccionado
                </p>
                <p className="font-serif text-2xl text-[#2f4137] tabular-nums">
                  {selectedRoom.title} — ${roomTotal.toLocaleString('es-CL')} CLP
                </p>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, step: 1 }))}
                  className="px-6 py-4 border border-[#2f4137]/30 text-[#2f4137] text-xs uppercase tracking-[0.14em] flex items-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Atrás</span>
                </button>
                <button
                  type="button"
                  disabled={availableRooms.length === 0}
                  onClick={() => setState((prev) => ({ ...prev, step: 3 }))}
                  className="resort-btn-primary flex-1 sm:flex-initial disabled:opacity-50"
                >
                  <span>Continuar a Servicios Extra</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PASO 3: SERVICIOS EXTRA (OPCIONAL) */}
        {state.step === 3 && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#2f4137]/15">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#d39364] block mb-1">
                  Paso 3 de 4 · Opcional
                </span>
                <h3 className="font-serif text-3xl text-[#2f4137]">
                  Servicios Extra y Experiencias (Opcional)
                </h3>
                <p className="text-sm text-[#5a7666] mt-1">
                  Puedes añadir experiencias exclusivas a tu estadía en {selectedRoom.title} o continuar directamente sin extras.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, step: 2 }))}
                className="text-xs uppercase tracking-[0.14em] text-[#2f4137] hover:text-[#d39364] border-b border-[#2f4137]/30 pb-1 cursor-pointer"
              >
                ← Cambiar habitación
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EXTRA_EXPERIENCES.map((extra) => {
                const checked = state.selectedExtras.includes(extra.id);
                return (
                  <div
                    key={extra.id}
                    onClick={() => toggleExtra(extra.id)}
                    className={`cursor-pointer p-6 border transition-colors flex items-start gap-4 ${
                      checked
                        ? 'border-[#2f4137] bg-[#f7eee3]'
                        : 'border-[#2f4137]/15 bg-[#faf7f2] hover:border-[#d39364]'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 flex items-center justify-center shrink-0 mt-1 border ${
                        checked
                          ? 'bg-[#2f4137] border-[#2f4137] text-white'
                          : 'border-[#2f4137]/30 bg-white'
                      }`}
                    >
                      {checked && <CheckCircle className="w-3.5 h-3.5" />}
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-serif text-xl text-[#2f4137]">{extra.title}</h4>
                        <span className="font-serif text-xl text-[#d39364] shrink-0 tabular-nums">
                          +${extra.priceClp.toLocaleString('es-CL')}
                        </span>
                      </div>
                      <p className="text-sm text-[#5a7666] mt-2 leading-relaxed">{extra.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-[#f7eee3] p-6 border border-[#2f4137]/15 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <p className="text-xs text-[#5a7666] uppercase tracking-[0.16em]">
                  Subtotal ({nights} {nights === 1 ? 'noche' : 'noches'} + {state.selectedExtras.length} extras)
                </p>
                <p className="font-serif text-3xl text-[#2f4137] tabular-nums">
                  ${grandTotal.toLocaleString('es-CL')} CLP
                </p>
              </div>
              <div className="flex flex-wrap gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, step: 2 }))}
                  className="px-6 py-4 border border-[#2f4137]/30 text-[#2f4137] text-xs uppercase tracking-[0.14em] flex items-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Atrás</span>
                </button>
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, step: 4 }))}
                  className="resort-btn-primary flex-1 sm:flex-initial"
                >
                  <span>
                    {state.selectedExtras.length === 0
                      ? 'Continuar sin Extras a Datos Personales'
                      : 'Continuar a Datos Personales'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PASO 4: INGRESO DE DATOS PERSONALES */}
        {state.step === 4 && (
          <form onSubmit={handleConfirmReservation} className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#2f4137]/15">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#d39364] block mb-1">
                  Paso 4 de 4
                </span>
                <h3 className="font-serif text-3xl text-[#2f4137]">
                  Ingreso de Datos Personales
                </h3>
                <p className="text-sm text-[#5a7666] mt-1">
                  Garantía sin prepago inmediato. Te contactaremos en minutos con el link seguro de pago.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, step: 3 }))}
                className="text-xs uppercase tracking-[0.14em] text-[#2f4137] hover:text-[#d39364] border-b border-[#2f4137]/30 pb-1 cursor-pointer"
              >
                ← Volver a Servicios Extra
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#f7eee3] p-8 border border-[#2f4137]/15">
              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#2f4137] mb-2">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Camila Morales Valdés"
                  value={state.guestName}
                  onChange={(e) => setState({ ...state, guestName: e.target.value })}
                  className="w-full bg-white border border-[#2f4137]/20 px-4 py-3 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#2f4137] mb-2">
                  Correo Electrónico *
                </label>
                <input
                  type="email"
                  required
                  placeholder="ejemplo@correo.com"
                  value={state.guestEmail}
                  onChange={(e) => setState({ ...state, guestEmail: e.target.value })}
                  className="w-full bg-white border border-[#2f4137]/20 px-4 py-3 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#2f4137] mb-2">
                  Teléfono / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+56 9 1234 5678"
                  value={state.guestPhone}
                  onChange={(e) => setState({ ...state, guestPhone: e.target.value })}
                  className="w-full bg-white border border-[#2f4137]/20 px-4 py-3 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#2f4137] mb-2">
                  País de Residencia
                </label>
                <input
                  type="text"
                  value={state.guestCountry}
                  onChange={(e) => setState({ ...state, guestCountry: e.target.value })}
                  className="w-full bg-white border border-[#2f4137]/20 px-4 py-3 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-[0.14em] text-[#2f4137] mb-2">
                  Peticiones Especiales (Opcional)
                </label>
                <textarea
                  rows={3}
                  placeholder="¿Alergias alimentarias para el desayuno gourmet? ¿Hora estimada de check-in? ¿Aniversario?"
                  value={state.specialRequests}
                  onChange={(e) => setState({ ...state, specialRequests: e.target.value })}
                  className="w-full bg-white border border-[#2f4137]/20 p-4 text-sm text-[#2f4137] focus:outline-none focus:border-[#2f4137]"
                />
              </div>
            </div>

            {bookingError && (
              <div className="bg-red-50 border border-red-300 text-red-800 px-5 py-4 text-sm">
                {bookingError}
              </div>
            )}

            {/* Resume Card */}
            <div className="bg-[#2f4137] text-white p-8 flex flex-col md:flex-row justify-between items-center gap-6 border border-[#d39364]/40">
              <div className="space-y-2 text-left w-full md:w-auto">
                <span className="text-xs uppercase tracking-[0.2em] text-[#d39364]">
                  Resumen Oficial de Reserva
                </span>
                <h4 className="font-serif text-3xl text-white">
                  {selectedRoom.title} ({nights} {nights === 1 ? 'Noche' : 'Noches'})
                </h4>
                <p className="text-xs text-[#faf7f2]/80 tabular-nums">
                  Del {state.checkIn} al {state.checkOut} · {state.adults} adultos
                  {state.children > 0 ? `, ${state.children} niños` : ''} ·{' '}
                  {state.selectedExtras.length === 0
                    ? 'Sin servicios extra'
                    : `${state.selectedExtras.length} servicio(s) extra`}
                </p>
                <div className="flex items-center gap-2 pt-1 text-xs text-[#d39364]">
                  <ShieldCheck className="w-4 h-4" /> Pago 100% Protegido con Confirmación Inmediata
                </div>
              </div>

              <div className="flex flex-col md:items-end w-full md:w-auto">
                <span className="text-xs text-[#faf7f2]/75">A pagar en recepción o link online</span>
                <span className="font-serif text-4xl text-[#d39364] tabular-nums">
                  ${grandTotal.toLocaleString('es-CL')} CLP
                </span>
                <div className="flex gap-3 mt-4 w-full md:w-auto">
                  <button
                    type="button"
                    onClick={() => setState((prev) => ({ ...prev, step: 3 }))}
                    className="px-5 py-4 border border-[#faf7f2]/30 text-[#faf7f2] text-xs uppercase tracking-[0.14em] cursor-pointer"
                  >
                    Atrás
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="resort-btn-copper flex-1 md:flex-initial disabled:opacity-50"
                  >
                    {submitting ? 'Asegurando Reserva...' : 'Confirmar Reserva Web'}
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* CONFIRMACIÓN FINAL */}
        {state.step === 5 && confirmedBooking && (
          <div className="text-center py-12 px-4 max-w-2xl mx-auto space-y-6">
            <div className="w-16 h-16 bg-[#2f4137] text-[#d39364] mx-auto flex items-center justify-center border border-[#d39364]">
              <CheckCircle className="w-8 h-8" />
            </div>

            <h3 className="font-serif text-4xl text-[#2f4137]">
              ¡Reserva Confirmada con Éxito!
            </h3>
            <p className="text-base text-[#5a7666] leading-relaxed">
              Muchas gracias por elegir Hotel Boutique &amp; Cabañas Premium Nativa,{' '}
              <strong className="text-[#2f4137] font-medium">{state.guestName}</strong>. Hemos
              reservado tu estadía en{' '}
              <strong className="text-[#2f4137] font-medium">{confirmedBooking.roomTitle}</strong>.
            </p>

            <div className="bg-[#f7eee3] p-6 border border-[#2f4137]/20 text-left space-y-3 text-sm">
              <div className="flex justify-between border-b border-[#2f4137]/15 pb-2">
                <span className="text-[#5a7666]">Código de Reserva:</span>
                <span className="font-medium text-[#2f4137] tabular-nums">{confirmedBooking.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5a7666]">Huéspedes:</span>
                <span className="tabular-nums">
                  {state.adults} adultos{state.children > 0 ? `, ${state.children} niños` : ''}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5a7666]">Check-In:</span>
                <span className="tabular-nums">{state.checkIn} (Desde las 15:00 hrs)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5a7666]">Check-Out:</span>
                <span className="tabular-nums">{state.checkOut} (Hasta las 12:00 hrs)</span>
              </div>
              <div className="flex justify-between font-medium text-base pt-2 border-t border-[#2f4137]/15">
                <span>Total Confirmado:</span>
                <span className="text-[#2f4137] tabular-nums">
                  ${grandTotal.toLocaleString('es-CL')} CLP
                </span>
              </div>
            </div>

            <p className="text-xs text-[#5a7666]">
              Hemos enviado los detalles y el mapa de acceso privado a {state.guestEmail}. Recepción
              está disponible 24/7 en WhatsApp +56 9 8877 6655.
            </p>

            <div className="pt-4">
              <button
                onClick={() => {
                  setState((prev) => ({ ...prev, step: 1 }));
                  if (onOpenFullEngine) onOpenFullEngine();
                }}
                className="resort-btn-primary"
              >
                Realizar Otra Consulta
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
