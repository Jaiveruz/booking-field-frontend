'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { venuesApi } from '@/lib/api/venues';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import axios from 'axios';

const schema = z.object({
  name: z.string().min(2, 'Mínimo 2 caracteres'),
  address: z.string().min(3, 'Mínimo 3 caracteres'),
  description: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function NewVenuePage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const mutation = useMutation({
    mutationFn: venuesApi.create,
    onSuccess: (venue) => {
      queryClient.invalidateQueries({ queryKey: ['venues'] });
      router.push(`/dashboard/venues/${venue.id}`);
    },
  });

  const onSubmit = (data: FormData) => mutation.mutate(data);

  const errorMessage = mutation.error
    ? axios.isAxiosError(mutation.error)
      ? mutation.error.response?.data?.message || 'Error al crear el complejo'
      : 'Error al crear el complejo'
    : null;

  return (
    <div className="max-w-xl mx-auto">
      <Link href="/dashboard" className="text-sm text-gray-500 hover:text-emerald-600 flex items-center gap-1 mb-6">
        <ChevronLeft className="w-4 h-4" /> Volver al dashboard
      </Link>

      <div className="bg-white rounded-2xl border border-gray-100 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Crear nuevo complejo</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del complejo</label>
            <input
              {...register('name')}
              placeholder="Ej: Complejo Deportivo El Parque"
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
            <input
              {...register('address')}
              placeholder="Ej: Av. Corrientes 1234, Buenos Aires"
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descripción (opcional)</label>
            <textarea
              {...register('description')}
              placeholder="Describe tu complejo: instalaciones, estacionamiento, etc."
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
            />
          </div>

          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full bg-emerald-600 text-white py-2.5 rounded-lg font-semibold hover:bg-emerald-700 transition disabled:opacity-60"
          >
            {mutation.isPending ? 'Creando...' : 'Crear complejo'}
          </button>
        </form>
      </div>
    </div>
  );
}
