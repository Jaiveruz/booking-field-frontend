'use client';

import { useQuery } from '@tanstack/react-query';
import { venuesApi } from '@/lib/api/venues';
import Link from 'next/link';
import { use } from 'react';
import { MapPin, ChevronLeft, DollarSign, Activity } from 'lucide-react';
import { Sport } from '@/types';

const sportLabels: Record<Sport, string> = {
  FUTBOL: 'Fútbol',
  PADEL: 'Pádel',
  TENIS: 'Tenis',
  BASQUET: 'Básquet',
  VOLEY: 'Vóley',
  OTRO: 'Otro',
};

const sportColors: Record<Sport, string> = {
  FUTBOL: 'bg-green-100 text-green-700',
  PADEL: 'bg-blue-100 text-blue-700',
  TENIS: 'bg-yellow-100 text-yellow-700',
  BASQUET: 'bg-orange-100 text-orange-700',
  VOLEY: 'bg-purple-100 text-purple-700',
  OTRO: 'bg-gray-100 text-gray-700',
};

export default function VenueDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  const { data: venue, isLoading, isError } = useQuery({
    queryKey: ['venues', id],
    queryFn: () => venuesApi.getById(id),
  });

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/3" />
        <div className="h-4 bg-gray-100 rounded w-1/2" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 h-40" />
          ))}
        </div>
      </div>
    );
  }

  if (isError || !venue) {
    return (
      <div className="text-center py-16">
        <p className="text-red-500">No se pudo cargar el complejo.</p>
        <Link href="/venues" className="text-emerald-600 mt-4 inline-block">← Volver</Link>
      </div>
    );
  }

  const activeCourts = venue.courts?.filter((c) => c.isActive) ?? [];

  return (
    <div className="space-y-8">
      <div>
        <Link href="/venues" className="text-sm text-gray-500 hover:text-emerald-600 flex items-center gap-1 mb-4">
          <ChevronLeft className="w-4 h-4" /> Volver a complejos
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{venue.name}</h1>
        <p className="text-gray-500 flex items-center gap-1">
          <MapPin className="w-4 h-4" /> {venue.address}
        </p>
        {venue.description && (
          <p className="text-gray-600 mt-3 max-w-2xl">{venue.description}</p>
        )}
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Canchas disponibles
          <span className="ml-2 text-sm font-normal text-gray-400">({activeCourts.length})</span>
        </h2>

        {activeCourts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-500">Este complejo aún no tiene canchas disponibles.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeCourts.map((court) => (
              <Link
                key={court.id}
                href={`/courts/${court.id}`}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md hover:border-emerald-200 transition group"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition">
                    {court.name}
                  </h3>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${sportColors[court.sport]}`}>
                    {sportLabels[court.sport]}
                  </span>
                </div>
                {court.description && (
                  <p className="text-sm text-gray-400 mb-3 line-clamp-2">{court.description}</p>
                )}
                <div className="flex items-center justify-between mt-auto">
                  <p className="text-emerald-600 font-semibold flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    ${Number(court.pricePerHour).toLocaleString('es-AR')} / hora
                  </p>
                  <span className="text-xs text-emerald-600 flex items-center gap-1 font-medium">
                    <Activity className="w-3.5 h-3.5" /> Disponible
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
