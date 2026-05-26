'use client';

import { useState, use } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { courtsApi } from '@/lib/api/courts';
import { reservationsApi } from '@/lib/api/reservations';
import { useAuthStore } from '@/store/auth';
import Link from 'next/link';
import { format, addHours, parseISO, isBefore, startOfDay, addDays } from 'date-fns';
import { es } from 'date-fns/locale';
import { ChevronLeft, DollarSign, Clock, Calendar, MapPin } from 'lucide-react';
import { Sport } from '@/types';
import axios from 'axios';

const sportLabels: Record<Sport, string> = {
  FUTBOL: 'Fútbol', PADEL: 'Pádel', TENIS: 'Tenis',
  BASQUET: 'Básquet', VOLEY: 'Vóley', OTRO: 'Otro',
};

const HOURS = Array.from({ length: 14 }, (_, i) => i + 8); // 8:00 to 21:00

export default function CourtDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user } = useAuthStore();
  const queryClient = useQueryClient();

  const [selectedDate, setSelectedDate] = useState(() => format(new Date(), 'yyyy-MM-dd'));
  const [startHour, setStartHour] = useState<number | null>(null);
  const [duration, setDuration] = useState(1);
  const [notes, setNotes] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const { data: court, isLoading } = useQuery({
    queryKey: ['courts', id],
    queryFn: () => courtsApi.getById(id),
  });

  const { data: availability } = useQuery({
    queryKey: ['availability', id, selectedDate],
    queryFn: () => courtsApi.getAvailability(id, selectedDate),
    enabled: !!selectedDate,
  });

  const mutation = useMutation({
    mutationFn: reservationsApi.create,
    onSuccess: () => {
      setBookingSuccess(true);
      setStartHour(null);
      setNotes('');
      queryClient.invalidateQueries({ queryKey: ['availability', id, selectedDate] });
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
    },
  });

  const isHourBusy = (hour: number): boolean => {
    if (!availability) return false;
    const slotStart = new Date(`${selectedDate}T${String(hour).padStart(2, '0')}:00:00`);
    const slotEnd = addHours(slotStart, 1);
    return availability.busySlots.some((slot) => {
      const busyStart = parseISO(slot.startTime);
      const busyEnd = parseISO(slot.endTime);
      return slotStart < busyEnd && slotEnd > busyStart;
    });
  };

  const isHourInPast = (hour: number): boolean => {
    const slotTime = new Date(`${selectedDate}T${String(hour).padStart(2, '0')}:00:00`);
    return isBefore(slotTime, new Date());
  };

  const handleBook = () => {
    if (!startHour || !user) return;
    const startTime = new Date(`${selectedDate}T${String(startHour).padStart(2, '0')}:00:00`).toISOString();
    const endTime = addHours(new Date(`${selectedDate}T${String(startHour).padStart(2, '0')}:00:00`), duration).toISOString();
    mutation.mutate({ courtId: id, startTime, endTime, notes: notes || undefined });
  };

  const totalPrice = court && startHour ? Number(court.pricePerHour) * duration : 0;
  const minDate = format(new Date(), 'yyyy-MM-dd');
  const maxDate = format(addDays(new Date(), 30), 'yyyy-MM-dd');

  if (isLoading) {
    return <div className="animate-pulse space-y-4"><div className="h-8 bg-gray-200 rounded w-1/3" /><div className="h-64 bg-gray-100 rounded-2xl" /></div>;
  }

  if (!court) {
    return <div className="text-center py-16 text-red-500">Cancha no encontrada.</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <Link href={`/venues/${court.venueId}`} className="text-sm text-gray-500 hover:text-emerald-600 flex items-center gap-1 mb-4">
          <ChevronLeft className="w-4 h-4" /> Volver al complejo
        </Link>
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">{court.name}</h1>
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{court.venue?.name}</span>
              <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
                {sportLabels[court.sport]}
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-emerald-600 flex items-center gap-1">
              <DollarSign className="w-5 h-5" />${Number(court.pricePerHour).toLocaleString('es-AR')}
            </p>
            <p className="text-sm text-gray-400">por hora</p>
          </div>
        </div>
        {court.description && <p className="text-gray-600 mt-3">{court.description}</p>}
      </div>

      {!user ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
          <p className="text-gray-700 mb-3">Inicia sesión para hacer una reserva</p>
          <Link href="/auth/login" className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-emerald-700 transition inline-block">
            Iniciar sesión
          </Link>
        </div>
      ) : bookingSuccess ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
          <div className="text-4xl mb-3">✓</div>
          <h3 className="text-xl font-semibold text-emerald-700 mb-2">¡Reserva creada!</h3>
          <p className="text-gray-600 mb-4">Tu reserva está pendiente de confirmación.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/reservations" className="bg-emerald-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition">
              Ver mis reservas
            </Link>
            <button onClick={() => setBookingSuccess(false)} className="border border-gray-200 text-gray-600 px-5 py-2 rounded-lg text-sm hover:bg-gray-50 transition">
              Hacer otra reserva
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-6">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-600" /> Reservar cancha
          </h2>

          {/* Date picker */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fecha</label>
            <input
              type="date"
              value={selectedDate}
              min={minDate}
              max={maxDate}
              onChange={(e) => { setSelectedDate(e.target.value); setStartHour(null); }}
              className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Hour grid */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Horario de inicio</label>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {HOURS.map((hour) => {
                const busy = isHourBusy(hour);
                const past = isHourInPast(hour);
                const selected = startHour === hour;
                const disabled = busy || past;
                return (
                  <button
                    key={hour}
                    onClick={() => !disabled && setStartHour(hour)}
                    disabled={disabled}
                    className={`py-2 px-1 rounded-lg text-sm font-medium transition text-center ${
                      disabled
                        ? 'bg-red-50 text-red-300 cursor-not-allowed line-through'
                        : selected
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-gray-50 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 border border-gray-200'
                    }`}
                  >
                    {String(hour).padStart(2, '0')}:00
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-600 rounded-sm inline-block" /> Seleccionado</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-50 border border-red-200 rounded-sm inline-block" /> Ocupado</span>
            </div>
          </div>

          {startHour !== null && (
            <>
              {/* Duration */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock className="w-4 h-4 inline mr-1" />Duración
                </label>
                <div className="flex gap-2">
                  {[1, 1.5, 2, 3].map((h) => (
                    <button
                      key={h}
                      onClick={() => setDuration(h)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                        duration === h
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'border-gray-200 text-gray-700 hover:border-emerald-300'
                      }`}
                    >
                      {h}h
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notas (opcional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej: somos 4 personas, traemos pelota..."
                  rows={2}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />
              </div>

              {/* Summary */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Fecha</span>
                  <span className="font-medium">{format(parseISO(selectedDate), "d 'de' MMMM yyyy", { locale: es })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Horario</span>
                  <span className="font-medium">
                    {String(startHour).padStart(2, '0')}:00 - {String(startHour + duration).padStart(2, '0')}:00
                  </span>
                </div>
                <div className="flex justify-between text-sm border-t border-gray-200 pt-2 mt-2">
                  <span className="font-semibold text-gray-700">Total</span>
                  <span className="font-bold text-emerald-600">${totalPrice.toLocaleString('es-AR')}</span>
                </div>
              </div>

              {mutation.error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
                  {axios.isAxiosError(mutation.error)
                    ? mutation.error.response?.data?.message || 'Error al crear la reserva'
                    : 'Error al crear la reserva'}
                </div>
              )}

              <button
                onClick={handleBook}
                disabled={mutation.isPending}
                className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {mutation.isPending ? 'Reservando...' : 'Confirmar reserva'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
