'use client';

import { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reservationsApi } from '@/lib/api/reservations';
import { useAuthStore } from '@/store/auth';
import { ReservationStatus, Sport, UserRole } from '@/types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, Clock, DollarSign, MapPin, CheckCircle2, XCircle, AlertCircle, BadgeCheck } from 'lucide-react';
import { ConfirmModal } from '@/components/ui/ConfirmModal';

const sportConfig: Record<Sport, { emoji: string; label: string; badge: string }> = {
  FUTBOL:  { emoji: '⚽', label: 'Fútbol',  badge: 'bg-emerald-100 text-emerald-700' },
  PADEL:   { emoji: '🏓', label: 'Pádel',   badge: 'bg-sky-100 text-sky-700' },
  TENIS:   { emoji: '🎾', label: 'Tenis',   badge: 'bg-lime-100 text-lime-700' },
  BASQUET: { emoji: '🏀', label: 'Básquet', badge: 'bg-orange-100 text-orange-700' },
  VOLEY:   { emoji: '🏐', label: 'Vóley',   badge: 'bg-violet-100 text-violet-700' },
  OTRO:    { emoji: '🏅', label: 'Otro',    badge: 'bg-gray-100 text-gray-600' },
};

const statusConfig: Record<ReservationStatus, {
  label: string;
  borderColor: string;
  badgeBg: string;
  icon: React.ReactNode;
}> = {
  PENDING:   { label: 'Pendiente',   borderColor: 'border-l-amber-400',   badgeBg: 'bg-amber-100 text-amber-700',  icon: <AlertCircle className="w-3.5 h-3.5" /> },
  CONFIRMED: { label: 'Confirmada',  borderColor: 'border-l-emerald-500', badgeBg: 'bg-emerald-100 text-emerald-700', icon: <BadgeCheck className="w-3.5 h-3.5" /> },
  CANCELLED: { label: 'Cancelada',   borderColor: 'border-l-red-400',     badgeBg: 'bg-red-100 text-red-600',     icon: <XCircle className="w-3.5 h-3.5" /> },
  COMPLETED: { label: 'Completada',  borderColor: 'border-l-blue-400',    badgeBg: 'bg-blue-100 text-blue-700',   icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
};

type FilterTab = 'ALL' | ReservationStatus;

export default function ReservationsPage() {
  const { user, isLoaded } = useAuthStore();
  const router = useRouter();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const [cancelTarget, setCancelTarget] = useState<string | null>(null);
  const [confirmTarget, setConfirmTarget] = useState<string | null>(null);

  useEffect(() => {
    if (isLoaded && !user) router.push('/auth/login');
  }, [isLoaded, user, router]);

  const { data: reservations, isLoading } = useQuery({
    queryKey: ['reservations'],
    queryFn: reservationsApi.getMyReservations,
    enabled: !!user,
  });

  const cancelMutation = useMutation({
    mutationFn: reservationsApi.cancel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      setCancelTarget(null);
    },
  });

  const confirmMutation = useMutation({
    mutationFn: reservationsApi.confirm,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      setConfirmTarget(null);
    },
  });

  const canManage = user?.role === UserRole.OWNER || user?.role === UserRole.ADMIN;

  const stats = useMemo(() => {
    if (!reservations) return { total: 0, pending: 0, confirmed: 0, cancelled: 0 };
    return {
      total:     reservations.length,
      pending:   reservations.filter((r) => r.status === ReservationStatus.PENDING).length,
      confirmed: reservations.filter((r) => r.status === ReservationStatus.CONFIRMED).length,
      cancelled: reservations.filter((r) => r.status === ReservationStatus.CANCELLED).length,
    };
  }, [reservations]);

  const filtered = useMemo(() => {
    if (!reservations) return [];
    if (activeTab === 'ALL') return reservations;
    return reservations.filter((r) => r.status === activeTab);
  }, [reservations, activeTab]);

  if (!isLoaded || isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-10 bg-white rounded-2xl border border-gray-100" />
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <div key={i} className="h-20 bg-white rounded-2xl border border-gray-100" />)}
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-36 bg-white rounded-2xl border border-gray-100" />
        ))}
      </div>
    );
  }

  const tabs: { key: FilterTab; label: string; count: number }[] = [
    { key: 'ALL',                          label: 'Todas',      count: stats.total },
    { key: ReservationStatus.PENDING,      label: 'Pendientes', count: stats.pending },
    { key: ReservationStatus.CONFIRMED,    label: 'Confirmadas', count: stats.confirmed },
    { key: ReservationStatus.CANCELLED,    label: 'Canceladas', count: stats.cancelled },
  ];

  return (
    <>
      <div className="space-y-6">
        {/* Page header */}
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Mis reservas</h1>
          <p className="text-gray-500 text-sm mt-1">Gestioná todas tus reservas desde acá</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm text-center">
            <p className="text-3xl font-extrabold text-gray-900">{stats.total}</p>
            <p className="text-xs text-gray-500 mt-0.5 font-medium">Total</p>
          </div>
          <div className="bg-white rounded-2xl border border-amber-100 p-4 shadow-sm text-center">
            <p className="text-3xl font-extrabold text-amber-600">{stats.pending}</p>
            <p className="text-xs text-amber-600/70 mt-0.5 font-medium">Pendientes</p>
          </div>
          <div className="bg-white rounded-2xl border border-emerald-100 p-4 shadow-sm text-center">
            <p className="text-3xl font-extrabold text-emerald-600">{stats.confirmed}</p>
            <p className="text-xs text-emerald-600/70 mt-0.5 font-medium">Confirmadas</p>
          </div>
          <div className="bg-white rounded-2xl border border-red-100 p-4 shadow-sm text-center">
            <p className="text-3xl font-extrabold text-red-500">{stats.cancelled}</p>
            <p className="text-xs text-red-500/70 mt-0.5 font-medium">Canceladas</p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="bg-white rounded-2xl border border-gray-100 p-1.5 shadow-sm flex gap-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 min-w-max px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 ${
                activeTab === tab.key
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                  activeTab === tab.key ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Reservations list */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <Calendar className="w-14 h-14 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">
              {activeTab === 'ALL' ? 'Aún no tenés reservas' : `Sin reservas ${statusConfig[activeTab as ReservationStatus]?.label.toLowerCase()}`}
            </p>
            {activeTab === 'ALL' && (
              <Link
                href="/venues"
                className="mt-4 inline-block bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-emerald-700 transition text-sm"
              >
                Explorar canchas
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((reservation) => {
              const st = statusConfig[reservation.status];
              const sport = reservation.court?.sport;
              const sp = sport ? sportConfig[sport] : null;

              return (
                <div
                  key={reservation.id}
                  className={`bg-white rounded-2xl border border-gray-100 border-l-4 ${st.borderColor} shadow-sm overflow-hidden`}
                >
                  <div className="p-5">
                    {/* Top row */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        {sp && (
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${sp.badge}`}>
                            {sp.emoji} {sp.label}
                          </span>
                        )}
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${st.badgeBg}`}>
                          {st.icon}
                          {st.label}
                        </span>
                      </div>
                      <span className="text-base font-extrabold text-emerald-600 whitespace-nowrap flex items-center gap-0.5">
                        <DollarSign className="w-4 h-4" />
                        {Number(reservation.totalPrice).toLocaleString('es-AR')}
                      </span>
                    </div>

                    {/* Court name */}
                    <h3 className="font-bold text-gray-900 text-base mb-2">
                      {reservation.court?.name ?? 'Cancha'}
                    </h3>

                    {/* Date / time row */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 flex-wrap">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-emerald-500" />
                        {format(parseISO(reservation.startTime), "EEE d 'de' MMM", { locale: es })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-emerald-500" />
                        {format(parseISO(reservation.startTime), 'HH:mm')}
                        {' – '}
                        {format(parseISO(reservation.endTime), 'HH:mm')}
                      </span>
                      {reservation.court?.venue?.address && (
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-emerald-500" />
                          {reservation.court.venue.address}
                        </span>
                      )}
                    </div>

                    {reservation.notes && (
                      <p className="text-xs text-gray-400 italic mt-2 bg-gray-50 px-3 py-2 rounded-lg">
                        "{reservation.notes}"
                      </p>
                    )}

                    {/* Actions */}
                    {(reservation.status === ReservationStatus.PENDING || reservation.status === ReservationStatus.CONFIRMED) && (
                      <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                        {canManage && reservation.status === ReservationStatus.PENDING && (
                          <button
                            onClick={() => setConfirmTarget(reservation.id)}
                            className="flex-1 bg-emerald-600 text-white text-sm font-semibold py-2 rounded-xl hover:bg-emerald-700 transition flex items-center justify-center gap-1.5"
                          >
                            <BadgeCheck className="w-4 h-4" /> Confirmar
                          </button>
                        )}
                        <button
                          onClick={() => setCancelTarget(reservation.id)}
                          className="flex-1 border border-red-200 text-red-500 text-sm font-semibold py-2 rounded-xl hover:bg-red-50 transition flex items-center justify-center gap-1.5"
                        >
                          <XCircle className="w-4 h-4" /> Cancelar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Confirm cancel modal */}
      <ConfirmModal
        isOpen={!!cancelTarget}
        title="¿Cancelar esta reserva?"
        message="Esta acción no se puede deshacer. La reserva quedará marcada como cancelada."
        confirmLabel="Sí, cancelar reserva"
        cancelLabel="No, volver"
        variant="danger"
        loading={cancelMutation.isPending}
        onConfirm={() => cancelTarget && cancelMutation.mutate(cancelTarget)}
        onCancel={() => setCancelTarget(null)}
      />

      {/* Confirm reservation modal */}
      <ConfirmModal
        isOpen={!!confirmTarget}
        title="¿Confirmar esta reserva?"
        message="El cliente recibirá la confirmación de su turno."
        confirmLabel="Sí, confirmar"
        cancelLabel="Cancelar"
        variant="warning"
        loading={confirmMutation.isPending}
        onConfirm={() => confirmTarget && confirmMutation.mutate(confirmTarget)}
        onCancel={() => setConfirmTarget(null)}
      />
    </>
  );
}
