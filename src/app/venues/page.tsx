'use client';

import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { venuesApi } from '@/lib/api/venues';
import Link from 'next/link';
import { MapPin, ChevronRight, Building2, Search } from 'lucide-react';
import { Sport, Venue } from '@/types';

const sportConfig: Record<Sport, { emoji: string; label: string; gradient: string; badge: string }> = {
  FUTBOL:  { emoji: '⚽', label: 'Fútbol',   gradient: 'from-emerald-400 to-green-600',   badge: 'bg-emerald-100 text-emerald-700' },
  PADEL:   { emoji: '🏓', label: 'Pádel',    gradient: 'from-sky-400 to-blue-600',        badge: 'bg-sky-100 text-sky-700' },
  TENIS:   { emoji: '🎾', label: 'Tenis',    gradient: 'from-lime-400 to-yellow-500',     badge: 'bg-lime-100 text-lime-700' },
  BASQUET: { emoji: '🏀', label: 'Básquet',  gradient: 'from-orange-400 to-red-500',      badge: 'bg-orange-100 text-orange-700' },
  VOLEY:   { emoji: '🏐', label: 'Vóley',    gradient: 'from-violet-400 to-purple-600',   badge: 'bg-violet-100 text-violet-700' },
  OTRO:    { emoji: '🏅', label: 'Otro',     gradient: 'from-gray-400 to-slate-600',      badge: 'bg-gray-100 text-gray-600' },
};

function getCardGradient(venue: Venue): string {
  const courts = venue.courts ?? [];
  if (courts.length === 0) return 'from-gray-300 to-slate-400';
  const sports = [...new Set(courts.map((c) => c.sport))];
  if (sports.length === 1) return sportConfig[sports[0]].gradient;
  return 'from-emerald-400 to-blue-500';
}

function getVenueSports(venue: Venue): Sport[] {
  if (!venue.courts) return [];
  return [...new Set(venue.courts.map((c) => c.sport))];
}

function VenueCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
      <div className="h-28 bg-gray-200" />
      <div className="p-5 space-y-2">
        <div className="h-5 bg-gray-200 rounded w-2/3" />
        <div className="h-4 bg-gray-100 rounded w-full" />
        <div className="flex gap-1 mt-3">
          <div className="h-5 bg-gray-100 rounded-full w-16" />
          <div className="h-5 bg-gray-100 rounded-full w-14" />
        </div>
      </div>
    </div>
  );
}

export default function VenuesPage() {
  const [selectedSport, setSelectedSport] = useState<Sport | null>(null);
  const [search, setSearch] = useState('');

  const { data: venues, isLoading, isError } = useQuery({
    queryKey: ['venues'],
    queryFn: venuesApi.getAll,
  });

  const availableSports = useMemo<Sport[]>(() => {
    if (!venues) return [];
    const set = new Set<Sport>();
    venues.forEach((v) => v.courts?.forEach((c) => set.add(c.sport)));
    return Array.from(set);
  }, [venues]);

  const filteredVenues = useMemo(() => {
    if (!venues) return [];
    return venues.filter((v) => {
      const matchesSport = !selectedSport || v.courts?.some((c) => c.sport === selectedSport);
      const matchesSearch =
        !search ||
        v.name.toLowerCase().includes(search.toLowerCase()) ||
        v.address.toLowerCase().includes(search.toLowerCase());
      return matchesSport && matchesSearch;
    });
  }, [venues, selectedSport, search]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Canchas disponibles</h1>
            <p className="text-gray-500 text-sm mt-1">
              {isLoading ? 'Cargando...' : `${filteredVenues.length} complejo${filteredVenues.length !== 1 ? 's' : ''} encontrado${filteredVenues.length !== 1 ? 's' : ''}`}
            </p>
          </div>
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar complejo..."
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>
        </div>

        {/* Sport filters */}
        {availableSports.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedSport(null)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                selectedSport === null
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Todos
            </button>
            {availableSports.map((sport) => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport === selectedSport ? null : sport)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition flex items-center gap-1.5 ${
                  selectedSport === sport
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>{sportConfig[sport].emoji}</span>
                {sportConfig[sport].label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => <VenueCardSkeleton key={i} />)}
        </div>
      ) : isError ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <p className="text-red-500">Error al cargar las canchas. ¿Está el servidor activo?</p>
        </div>
      ) : filteredVenues.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <Building2 className="w-14 h-14 text-gray-200 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">No se encontraron complejos</p>
          <p className="text-gray-400 text-sm mt-1">Probá con otro deporte o buscá por nombre</p>
          {selectedSport && (
            <button
              onClick={() => setSelectedSport(null)}
              className="mt-4 text-emerald-600 text-sm font-medium hover:underline"
            >
              Ver todos los deportes
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVenues.map((venue) => {
            const sports = getVenueSports(venue);
            const gradient = getCardGradient(venue);
            const activeCourts = venue.courts?.filter((c) => c.isActive).length ?? 0;

            return (
              <Link
                key={venue.id}
                href={`/venues/${venue.id}`}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 group block"
              >
                {/* Sport gradient header */}
                <div className={`bg-gradient-to-br ${gradient} p-6 relative overflow-hidden`}>
                  <div className="absolute -right-4 -top-4 text-7xl opacity-20 select-none">
                    {sports.length > 0 ? sportConfig[sports[0]].emoji : '🏟️'}
                  </div>
                  <div className="flex items-end justify-between relative">
                    <div className="flex gap-1">
                      {sports.slice(0, 3).map((s) => (
                        <span key={s} className="text-2xl drop-shadow">{sportConfig[s].emoji}</span>
                      ))}
                      {sports.length > 3 && (
                        <span className="text-white/80 text-sm font-medium self-end ml-1">+{sports.length - 3}</span>
                      )}
                    </div>
                    <span className="bg-white/20 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
                      {activeCourts} {activeCourts === 1 ? 'cancha' : 'canchas'}
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h2 className="text-base font-bold text-gray-900 group-hover:text-emerald-600 transition truncate">
                        {venue.name}
                      </h2>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="truncate">{venue.address}</span>
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-emerald-500 transition flex-shrink-0 mt-0.5" />
                  </div>

                  {venue.description && (
                    <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
                      {venue.description}
                    </p>
                  )}

                  {sports.length > 0 && (
                    <div className="flex gap-1.5 mt-3 flex-wrap">
                      {sports.map((s) => (
                        <span key={s} className={`text-xs font-medium px-2 py-0.5 rounded-full ${sportConfig[s].badge}`}>
                          {sportConfig[s].label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
