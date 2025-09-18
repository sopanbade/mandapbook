
export interface Venue {
  id: string;
  name: string;
  location: string;
  city: string;
  capacity: number;
  pricePerDay: number;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: string[];
  description: string;
  availableDates: string[];
  reviews: Review[];
  isPremium?: boolean;
  premiumTagline?: string;
  coordinates: { lat: number; lng: number };
  phone: string;
  bookingType?: 'online' | 'contact';
}

export interface Review {
  author: string;
  date: string;
  rating: number;
  comment: string;
  language: 'en' | 'mr';
}

export const FunctionTypes = [
  'Wedding',
  'Reception',
  'Birthday Party',
  'Corporate Event',
  'Engagement',
  'Anniversary',
  'Other',
];

export interface Booking {
  id: string;
  venue: Venue;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  bookingDate: string;
  functionType: string;
  status: 'pending' | 'confirmed' | 'past' | 'cancelled';
  totalPaid: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
}

export enum Language {
    EN = 'English',
    MR = 'Marathi'
}

export type AdminPage = 'dashboard' | 'venues' | 'bookings' | 'users' | 'reports';

export interface AdminNotification {
  id: string;
  bookingId: string;
  message: string;
  timestamp: string; // ISO string
  isRead: boolean;
}

export interface UserNotification {
  id: string;
  userId: string;
  message: string;
  bookingId?: string;
  timestamp: string; // ISO string
  isRead: boolean;
}