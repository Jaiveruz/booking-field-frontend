'use client';

import { useQuery } from '@tanstack/react-query';
import { venuesApi } from '@/lib/api/venues';
import { useAuthStore } from '@/store/auth';
import { UserRole } from '@/types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Building2, Plus, MapPin, ChevronRight } from 'lucide-react';

export default function DashboardPage() {
  const { user, isLoaded } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && (!user || (user.role !== UserRole.OWNER && user.role !== UserRole.ADMIN))) {
      router.push('/');
    }
  }, [isLoaded, user, router]);

  const { data: venues, isLoading } = useQuery({
    queryKey: ['venues'],
    queryFn: venuesApi.getAll,
    enabled: !!user,
  });

  const myVenues = venues?.filter((v) =>
    user?.role === UserRole.ADMIN ? true : v.ownerId === user?.id
  );

  if (!isLoaded || isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/4" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map((i) => <div key={i} className="bg-white rounded-2xl border h-32" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Gestiona tus complejos y canchas</p>
        </div>
        <Link
          href="/dashboard/venues/new"
          className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-emerald-700 transition text-sm"
        >
          <Plus className="w-4 h-4" /> Nuevo complejo
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <p className="text-sm text-gray-500">Mis complejos</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{myVenues?.length ?? 0}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <p className="text-sm text-gray-500">Total de canchas</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">
            {myVenues?.reduce((sum, v) => sum + (v.courts?.length ?? 0), 0) ?? 0}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <p className="text-sm text-gray-500">Rol</p>
          <p className="text-xl font-bold text-emerald-600 mt-1">{user?.role}</p>
        </div>
      </div>

      {/* Venues list */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Mis complejos</h2>
        {!myVenues || myVenues.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
            <Building2 className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 mb-4">Aún no tienes complejos registrados.</p>
            <Link
              href="/dashboard/venues/new"
              className="bg-emerald-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition inline-block"
            >
              Crear mi primer complejo
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {myVenues.map((venue) => (
              <Link
                key={venue.id}
                href={`/dashboard/venues/${venue.id}`}
                className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-sm hover:border-emerald-200 transition group"
              >
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-emerald-600 transition">{venue.name}</h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5" />{venue.address}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {venue.courts?.length ?? 0} {venue.courts?.length === 1 ? 'cancha' : 'canchas'}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-emerald-500 transition" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
