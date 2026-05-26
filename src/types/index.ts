export enum UserRole {
  ADMIN = 'ADMIN',
  OWNER = 'OWNER',
  CLIENT = 'CLIENT',
}

export enum Sport {
  FUTBOL = 'FUTBOL',
  PADEL = 'PADEL',
  TENIS = 'TENIS',
  BASQUET = 'BASQUET',
  VOLEY = 'VOLEY',
  OTRO = 'OTRO',
}

export enum ReservationStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  description?: string;
  ownerId: string;
  owner?: User;
  courts?: Court[];
  createdAt: string;
  updatedAt: string;
}

export interface Court {
  id: string;
  name: string;
  sport: Sport;
  pricePerHour: number;
  description?: string;
  isActive: boolean;
  venueId: string;
  venue?: Venue;
  createdAt: string;
  updatedAt: string;
}

export interface Reservation {
  id: string;
  courtId: string;
  court?: Court;
  userId: string;
  user?: User;
  startTime: string;
  endTime: string;
  totalPrice: number;
  status: ReservationStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  accessToken: string;
  user: {
    id: string;
    email: string;
    role: UserRole;
  };
}

export interface BusySlot {
  startTime: string;
  endTime: string;
}

export interface AvailabilityResponse {
  date: string;
  busySlots: BusySlot[];
}
