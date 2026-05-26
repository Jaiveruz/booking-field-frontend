import apiClient from './client';
import { Venue } from '@/types';

export interface CreateVenueData {
  name: string;
  address: string;
  description?: string;
}

export const venuesApi = {
  getAll: () => apiClient.get<Venue[]>('/venues').then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<Venue>(`/venues/${id}`).then((r) => r.data),

  create: (data: CreateVenueData) =>
    apiClient.post<Venue>('/venues', data).then((r) => r.data),

  update: (id: string, data: Partial<CreateVenueData>) =>
    apiClient.patch<Venue>(`/venues/${id}`, data).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete(`/venues/${id}`).then((r) => r.data),
};
