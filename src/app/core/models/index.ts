// Tipos base
export type UserRole = 'anonymous' | 'cliente' | 'terapeuta' | 'admin';
export type BookingStatus = 'scheduled' | 'completed' | 'canceled' | 'no_show';
export type PurchaseStatus = 'pending' | 'succeeded' | 'failed';
export type Currency = 'COP' | 'USD';

// Interfaces principales
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
  preferences?: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: 'es' | 'en';
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  timezone: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  durationMin: number;
  price: number;
  currency: Currency;
  description: string;
  images: string[];
  isActive: boolean;
  category: string;
  contraindicaciones?: string;
  benefits?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Photo {
  id: string;
  title: string;
  description?: string;
  categories: string[];
  tags: string[];
  thumbnailUrl: string;
  watermarkedUrl: string;
  fullUrl: string;
  price: number;
  currency: Currency;
  isActive: boolean;
  metadata: PhotoMetadata;
  createdAt: Date;
  updatedAt: Date;
}

export interface PhotoMetadata {
  width: number;
  height: number;
  fileSize: number;
  format: string;
  photographer?: string;
  location?: string;
}

export interface Purchase {
  id: string;
  userId: string;
  items: PurchaseItem[];
  subtotal: number;
  taxes: number;
  discount: number;
  tip?: number;
  total: number;
  currency: Currency;
  status: PurchaseStatus;
  paymentMethod?: string;
  paymentId?: string;
  couponCode?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PurchaseItem {
  type: 'service' | 'photo';
  refId: string;
  name: string;
  qty: number;
  unitPrice: number;
  total: number;
}

export interface Booking {
  id: string;
  userId: string;
  therapistId: string;
  serviceId: string;
  locationId?: string;
  start: Date;
  end: Date;
  status: BookingStatus;
  notes?: string;
  reminderSent: boolean;
  createdAt: Date;
  updatedAt: Date;
  // Datos desnormalizados para facilitar consultas
  user?: Pick<User, 'id' | 'name' | 'email' | 'phone'>;
  therapist?: Pick<Therapist, 'id' | 'name'>;
  service?: Pick<Service, 'id' | 'name' | 'durationMin' | 'price'>;
}

export interface Therapist {
  id: string;
  name: string;
  email: string;
  phone?: string;
  bio?: string;
  avatarUrl?: string;
  specialties: string[];
  locations: string[];
  isActive: boolean;
  schedule: WeeklySchedule;
  createdAt: Date;
  updatedAt: Date;
}

export interface WeeklySchedule {
  monday?: DaySchedule;
  tuesday?: DaySchedule;
  wednesday?: DaySchedule;
  thursday?: DaySchedule;
  friday?: DaySchedule;
  saturday?: DaySchedule;
  sunday?: DaySchedule;
}

export interface DaySchedule {
  isAvailable: boolean;
  slots: TimeSlot[];
  breaks: TimeSlot[];
}

export interface TimeSlot {
  start: string; // HH:mm format
  end: string;   // HH:mm format
}

export interface Availability {
  therapistId: string;
  date: string; // YYYY-MM-DD
  slots: AvailabilitySlot[];
}

export interface AvailabilitySlot {
  start: string; // HH:mm
  end: string;   // HH:mm
  isBooked: boolean;
  bookingId?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  phone?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  isActive: boolean;
}

// Interfaces para autenticación
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
  expiresIn: number;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

// Interfaces para el carrito
export interface CartItem {
  type: 'service' | 'photo';
  refId: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
  metadata?: Record<string, unknown>;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  taxes: number;
  discount: number;
  couponCode?: string;
  total: number;
  currency: Currency;
}

export interface Coupon {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minimumAmount?: number;
  expiresAt?: Date;
  isActive: boolean;
}

// Interfaces para filtros y búsqueda
export interface ServiceFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minDuration?: number;
  maxDuration?: number;
  search?: string;
}

export interface PhotoFilters {
  categories?: string[];
  tags?: string[];
  search?: string;
  sortBy?: 'date' | 'price' | 'popularity';
  sortOrder?: 'asc' | 'desc';
}

// Interfaces para respuestas de API
export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: 'success' | 'error';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PhotoAccessResponse {
  canViewFull: boolean;
  purchaseId?: string;
  purchaseDate?: Date;
}

// Interfaces para configuración
export interface AppConfig {
  appName: string;
  version: string;
  locale: string;
  timezone: string;
  currency: Currency;
  features: {
    pushNotifications: boolean;
    offlineMode: boolean;
    analytics: boolean;
  };
}

// Interfaces para auditoría
export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId: string;
  details?: Record<string, unknown>;
  timestamp: Date;
  ip?: string;
  userAgent?: string;
}

// Tipos utilitarios
export type CreateUser = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateUser = Partial<Pick<User, 'name' | 'phone' | 'avatarUrl' | 'preferences'>>;
export type CreateService = Omit<Service, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateService = Partial<Omit<Service, 'id' | 'createdAt' | 'updatedAt'>>;
export type CreatePhoto = Omit<Photo, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdatePhoto = Partial<Omit<Photo, 'id' | 'createdAt' | 'updatedAt'>>;
export type CreateBooking = Omit<Booking, 'id' | 'createdAt' | 'updatedAt' | 'reminderSent' | 'user' | 'therapist' | 'service'>;
export type UpdateBooking = Partial<Pick<Booking, 'start' | 'end' | 'notes' | 'status'>>;