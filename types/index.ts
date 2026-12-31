export type UserRole = 'customer' | 'provider';

export type ThemeMode = 'light' | 'dark' | 'system';

export type BookingStatus =
  | 'pending'
  | 'accepted'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'rejected';

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface ServiceCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  iconName: string;
  color: string;
  bgLight: string;
  bgDark: string;
  startingPrice: number;
  providerCount: number;
}

export interface ProviderServiceItem {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  isPopular?: boolean;
}

export interface Review {
  id: string;
  providerId: string;
  customerName: string;
  customerArea: string;
  rating: number;
  comment: string;
  date: string;
  serviceName: string;
}

export interface AvailabilitySchedule {
  isAvailableNow: boolean;
  workingDays: DayOfWeek[];
  startTime: string; // e.g. "08:00 AM"
  endTime: string;   // e.g. "07:00 PM"
  slotDurationMinutes: number;
}

export interface ServiceProvider {
  id: string;
  name: string;
  profileImage: string;
  category: string;      // matches ServiceCategory.slug
  categoryName: string;  // display name
  description: string;
  experience: number;    // years
  rating: number;
  totalReviews: number;
  startingPrice: number; // INR
  location: string;      // Area in Moga, Punjab
  distance: number;      // km
  verified: boolean;     // demo/sample verification flag
  available: boolean;
  completedJobs: number;
  responseTime: string;
  languages: string[];
  services: ProviderServiceItem[];
  portfolioImages: string[];
  reviews: Review[];
  availability?: AvailabilitySchedule;
}

export interface Address {
  id: string;
  label: string;
  line1: string;
  landmark?: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
  defaultLocation: string;
  addresses: Address[];
  memberSince: string;
}

export interface ProviderProfile {
  id: string;
  providerId: string; // links to mockProviders item
  businessName: string;
  ownerName: string;
  phone: string;
  email: string;
  category: string;
  categoryName: string;
  bio: string;
  experience: number;
  area: string;
  city: string;
  profileImage: string;
  verified: boolean;
  availability: AvailabilitySchedule;
}

export interface Booking {
  id: string;
  providerId: string;
  providerName: string;
  providerImage: string;
  providerCategory: string;
  providerLocation: string;
  serviceId: string;
  serviceName: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  date: string;       // YYYY-MM-DD
  timeSlot: string;   // e.g., "10:00 AM - 11:00 AM"
  address: Address;
  instructions: string;
  basePrice: number;
  visitingFee: number;
  discount: number;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  isSample?: boolean;
}

export interface AppPreferences {
  themeMode: ThemeMode;
  selectedLocation: string;
  notificationsEnabled: boolean;
  bookingReminders: boolean;
  demoBannerVisible: boolean;
}

export interface ProviderSearchFilters {
  query?: string;
  category?: string;
  location?: string;
  minRating?: number;
  maxPrice?: number;
  onlyAvailable?: boolean;
  onlyVerified?: boolean;
  sortBy?: 'distance' | 'rating' | 'price_low' | 'price_high' | 'popular';
}

export interface CreateBookingInput {
  providerId: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  address: Address;
  instructions: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
}

export interface PromoBanner {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  ctaLabel: string;
  categorySlug: string;
  gradientStart: string;
  gradientEnd: string;
  badge: string;
}
