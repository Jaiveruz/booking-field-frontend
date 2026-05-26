'use client';

import { useState, use, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { venuesApi } from '@/lib/api/venues';
import { courtsApi } from '@/lib/api/courts';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Sport } from '@/types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Plus, Trash2, Edit3, X, Check } from 'lucide-react';
import axios from 'axios';

const courtSchema = z.object({
  name: z.string().min(1, 'Requerido'),
  sport: z.nativeEnum(Sport),
  pricePerHour: z.preprocess((v) => Number(v), z.number().positive('Debe ser mayor a 0')),
  description: z.string().optional(),
  isActive: z.boolean().optional(),
});

type CourtFormData = z.infer<typeof courtSchema>;

const sportLabels: Record<Sport, string> = {
  FUTBOL: 'Fútbol', PADEL: 'Pádel', TENIS: 'Tenis',
  BASQUET: 'Básquet', VOLEY: 'Vóley', OTRO: 'Otro',
};

export default function VenueManagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const queryClient = useQueryClient();
  const [showCourtForm, setShowCourtForm] = useState(false);
  const [editingVenue, setEditingVenue] = useState(false);
  const [venueName, setVenueName] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [venueDesc, setVenueDesc] = useState('');

  const { data: venue, isLoading } = useQuery({
    queryKey: ['venues', id],
    queryFn: () => venuesApi.getById(id),
  });

  useEffect(() => {
    if (venue) {
      setVenueName(venue.name);
      setVenueAddress(venue.address);
      setVenueDesc(venue.description ?? '');
    }
  }, [venue]);

  const updateVenueMutation = useMutation({
    mutationFn: (data: { name: string; address: string; description?: string }) =>
      venuesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['venues', id] });
      queryClient.invalidateQueries({ queryKey: ['venues'] });
      setEditingVenue(false);
    },
  });

  const deleteVenueMutation = useMutation({
    mutationFn: () => venuesApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['venues'] });
      router.push('/dashboard');
    },
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<CourtFormData>({
    resolver: zodResolver(courtSchema) as any,
    defaultValues: { sport: Sport.FUTBOL, isActive: true },
  });

  const createCourtMutation = useMutation({
    mutationFn: (data: CourtFormData) =>
      courtsApi.create({ ...data, pricePerHour: Number(data.pricePerHour), venueId: id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['venues', id] });
      setShowCourtForm(false);
      reset();
    },
  });

  const deleteCourtMutation = useMutation({
    mutationFn: courtsApi.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['venues', id] }),
  });

  const toggleCourtMutation = useMutation({
    mutationFn: ({ courtId, isActive }: { courtId: string; isActive: boolean }) =>
      courtsApi.update(courtId, { isActive }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['venues', id] }),
  });

  if (isLoading) return <div className="animate-pulse space-y-4"><div className="h-8 bg-gray-200 rounded w-1/3" /></div>;
  if (!venue) return <div className="text-red-500">Complejo no encontrado.</div>;

  return (
    <div className="space-y-8">
      <Link href="/dashboard" className="text-sm text-gray-500 hover:text-emerald-600 flex items-center gap-1">
        <ChevronLeft className="w-4 h-4" /> Volver al dashboard
      </Link>

      {/* Venue info */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        {!editingVenue ? (
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{venue.name}</h1>
              <p className="text-gray-500 mt-1">{venue.address}</p>
              {venue.description && <p className="text-gray-400 text-sm mt-2">{venue.description}</p>}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditingVenue(true);
                  setVenueName(venue.name);
                  setVenueAddress(venue.address);
                  setVenueDesc(venue.description ?? '');
                }}
                className="p-2 text-gray-400 hover:text-emerald-600 transition"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  if (confirm('¿Eliminar este complejo? Esta acción no se puede deshacer.')) {
                    deleteVenueMutation.mutate();
                  }
                }}
                className="p-2 text-gray-400 hover:text-red-500 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <input
              value={venueName}
              onChange={(e) => setVenueName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
              placeholder="Nombre"
            />
            <input
              value={venueAddress}
              onChange={(e) => setVenueAddress(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
              placeholder="Dirección"
            />
            <textarea
              value={venueDesc}
              onChange={(e) => setVenueDesc(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm resize-none"
              rows={2}
              placeholder="Descripción"
            />
            <div className="flex gap-2">
              <button
                onClick={() => updateVenueMutation.mutate({ name: venueName, address: venueAddress, description: venueDesc })}
                disabled={updateVenueMutation.isPending}
                className="flex items-center gap-1 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-emerald-700 transition"
              >
                <Check className="w-4 h-4" /> Guardar
              </button>
              <button
                onClick={() => setEditingVenue(false)}
                className="flex items-center gap-1 border border-gray-200 text-gray-500 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition"
              >
                <X className="w-4 h-4" /> Cancelar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Courts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Canchas</h2>
          <button
            onClick={() => setShowCourtForm(!showCourtForm)}
            className="flex items-center gap-1 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-emerald-700 transition"
          >
            <Plus className="w-4 h-4" /> Agregar cancha
          </button>
        </div>

        {showCourtForm && (
          <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 mb-4">
            <h3 className="font-semibold text-gray-900 mb-4">Nueva cancha</h3>
            <form onSubmit={handleSubmit((data) => createCourtMutation.mutate(data))} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Nombre</label>
                  <input
                    {...register('name')}
                    placeholder="Ej: Cancha 1"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Deporte</label>
                  <select
                    {...register('sport')}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {Object.entries(sportLabels).map(([val, label]) => (
                      <option key={val} value={val}>{label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Precio por hora ($)</label>
                  <input
                    {...register('pricePerHour')}
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Ej: 5000"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  {errors.pricePerHour && <p className="text-red-500 text-xs mt-1">{errors.pricePerHour.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Descripción (opcional)</label>
                  <input
                    {...register('description')}
                    placeholder="Ej: Cancha con iluminación"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {createCourtMutation.error && (
                <p className="text-red-500 text-sm">
                  {axios.isAxiosError(createCourtMutation.error)
                    ? createCourtMutation.error.response?.data?.message || 'Error al crear'
                    : 'Error al crear'}
                </p>
              )}

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={createCourtMutation.isPending}
                  className="bg-emerald-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition disabled:opacity-60"
                >
                  {createCourtMutation.isPending ? 'Creando...' : 'Crear cancha'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCourtForm(false)}
                  className="border border-gray-200 text-gray-500 px-5 py-2 rounded-lg text-sm hover:bg-gray-50 transition"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {!venue.courts || venue.courts.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-400 text-sm">Sin canchas todavía.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {venue.courts.map((court) => (
              <div key={court.id} className="flex items-center justify-between bg-white rounded-xl border border-gray-100 px-5 py-4">
                <div>
                  <p className="font-medium text-gray-900">{court.name}</p>
                  <p className="text-sm text-gray-500">
                    {sportLabels[court.sport]} · ${Number(court.pricePerHour).toLocaleString('es-AR')}/h
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleCourtMutation.mutate({ courtId: court.id, isActive: !court.isActive })}
                    className={`text-xs px-3 py-1 rounded-full font-medium transition ${
                      court.isActive
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    {court.isActive ? 'Activa' : 'Inactiva'}
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`¿Eliminar la cancha "${court.name}"?`)) {
                        deleteCourtMutation.mutate(court.id);
                      }
                    }}
                    className="p-1.5 text-gray-300 hover:text-red-500 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
