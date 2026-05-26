import apiClient from './client';
import { AvailabilityResponse, Court, Sport } from '@/types';

export interface CreateCourtData {
  name: string;
  sport: Sport;
  pricePerHour: number;
  description?: string;
  isActive?: boolean;
  venueId: string;
}

export const courtsApi = {
  getAll: (params?: { venueId?: string; sport?: Sport }) =>
    apiClient.get<Court[]>('/courts', { params }).then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<Court>(`/courts/${id}`).then((r) => r.data),

  getAvailability: (id: string, date: string) =>
    apiClient
      .get<AvailabilityResponse>(`/courts/${id}/availability`, {
        params: { date },
      })
      .then((r) => r.data),

  create: (data: CreateCourtData) =>
    apiClient.post<Court>('/courts', data).then((r) => r.data),

  update: (id: string, data: Partial<CreateCourtData>) =>
    apiClient.patch<Court>(`/courts/${id}`, data).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete(`/courts/${id}`).then((r) => r.data),
};
