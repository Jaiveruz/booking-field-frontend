import apiClient from './client';
import { Reservation } from '@/types';

export interface CreateReservationData {
  courtId: string;
  startTime: string;
  endTime: string;
  notes?: string;
}

export const reservationsApi = {
  getMyReservations: () =>
    apiClient.get<Reservation[]>('/reservations').then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<Reservation>(`/reservations/${id}`).then((r) => r.data),

  create: (data: CreateReservationData) =>
    apiClient.post<Reservation>('/reservations', data).then((r) => r.data),

  cancel: (id: string) =>
    apiClient
      .patch<Reservation>(`/reservations/${id}/cancel`)
      .then((r) => r.data),

  confirm: (id: string) =>
    apiClient
      .patch<Reservation>(`/reservations/${id}/confirm`)
      .then((r) => r.data),
};
