import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { DEMO_ACTIVE_PROVIDER_ID, STORAGE_KEYS } from '../constants/config';
import { Colors, ThemeColors } from '../constants/theme';
import {
  mockBookings,
  mockCategories,
  mockCustomerProfile,
  mockPromoBanners,
  mockProviderProfile,
  mockProviders,
} from '../data/mockData';
import { bookingService } from '../services/bookingService';
import { favoriteService } from '../services/favoriteService';
import { providerService } from '../services/providerService';
import { storageService } from '../storage/storageService';
import {
  Address,
  AppPreferences,
  AvailabilitySchedule,
  Booking,
  BookingStatus,
  CreateBookingInput,
  CustomerProfile,
  PromoBanner,
  ProviderProfile,
  ProviderServiceItem,
  ServiceCategory,
  ServiceProvider,
  ThemeMode,
  UserRole,
} from '../types';
import { generateId } from '../utils/format';

const DEFAULT_PREFERENCES: AppPreferences = {
  themeMode: 'light',
  selectedLocation: 'Model Town, Moga',
  notificationsEnabled: true,
  bookingReminders: true,
  demoBannerVisible: true,
};

interface AppContextValue {
  isHydrated: boolean;
  role: UserRole;
  switchRole: (nextRole: UserRole) => Promise<void>;

  // Theme & preferences
  preferences: AppPreferences;
  isDark: boolean;
  colors: ThemeColors;
  updatePreferences: (patch: Partial<AppPreferences>) => Promise<void>;
  setThemeMode: (mode: ThemeMode) => Promise<void>;

  // Catalog data
  categories: ServiceCategory[];
  promoBanners: PromoBanner[];
  providers: ServiceProvider[];
  activeProvider: ServiceProvider | null;

  // Bookings
  bookings: Booking[];
  customerBookings: Booking[];
  providerBookings: Booking[];
  createBooking: (input: Omit<CreateBookingInput, 'customerId' | 'customerName' | 'customerPhone'>) => Promise<Booking>;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => Promise<void>;
  cancelBooking: (bookingId: string) => Promise<void>;

  // Favorites
  favoriteIds: string[];
  favoriteProviders: ServiceProvider[];
  isFavorite: (providerId: string) => boolean;
  toggleFavorite: (providerId: string) => Promise<void>;

  // Profiles
  customerProfile: CustomerProfile;
  updateCustomerProfile: (patch: Partial<CustomerProfile>) => Promise<void>;
  addAddress: (address: Omit<Address, 'id'>) => Promise<Address>;
  deleteAddress: (addressId: string) => Promise<void>;
  setDefaultAddress: (addressId: string) => Promise<void>;

  providerProfile: ProviderProfile;
  updateProviderProfile: (patch: Partial<ProviderProfile>) => Promise<void>;
  updateProviderAvailability: (availability: Partial<AvailabilitySchedule>) => Promise<void>;

  // Provider services management
  addProviderService: (service: Omit<ProviderServiceItem, 'id'>) => Promise<void>;
  editProviderService: (service: ProviderServiceItem) => Promise<void>;
  deleteProviderService: (serviceId: string) => Promise<void>;

  // Demo utilities
  resetDemoData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [isHydrated, setIsHydrated] = useState(false);

  const [role, setRole] = useState<UserRole>('customer');
  const [preferences, setPreferences] = useState<AppPreferences>(DEFAULT_PREFERENCES);
  const [providers, setProviders] = useState<ServiceProvider[]>(mockProviders);
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(['prov-001', 'prov-008', 'prov-014']);
  const [customerProfile, setCustomerProfile] = useState<CustomerProfile>(mockCustomerProfile);
  const [providerProfile, setProviderProfile] = useState<ProviderProfile>(mockProviderProfile);

  useEffect(() => {
    let mounted = true;
    async function hydrate() {
      const [
        savedRole,
        savedPrefs,
        savedProviders,
        savedBookings,
        savedFavs,
        savedCustomer,
        savedProvider,
      ] = await Promise.all([
        storageService.getItem<UserRole>(STORAGE_KEYS.ROLE, 'customer'),
        storageService.getItem<AppPreferences>(STORAGE_KEYS.PREFERENCES, DEFAULT_PREFERENCES),
        providerService.getAllProviders(),
        bookingService.getAllBookings(),
        favoriteService.getFavoriteIds(),
        storageService.getItem<CustomerProfile>(STORAGE_KEYS.CUSTOMER_PROFILE, mockCustomerProfile),
        storageService.getItem<ProviderProfile>(STORAGE_KEYS.PROVIDER_PROFILE, mockProviderProfile),
      ]);

      if (!mounted) return;
      setRole(savedRole);
      setPreferences(savedPrefs);
      setProviders(savedProviders);
      setBookings(savedBookings);
      setFavoriteIds(savedFavs);
      setCustomerProfile(savedCustomer);
      setProviderProfile(savedProvider);
      setIsHydrated(true);
    }
    hydrate();
    return () => {
      mounted = false;
    };
  }, []);

  const isDark =
    preferences.themeMode === 'dark' ||
    (preferences.themeMode === 'system' && systemScheme === 'dark');
  const colors = isDark ? Colors.dark : Colors.light;

  const categories = useMemo(
    () =>
      mockCategories.map((cat) => ({
        ...cat,
        providerCount: providers.filter((p) => p.category === cat.slug).length,
      })),
    [providers]
  );

  const activeProvider = useMemo(
    () => providers.find((p) => p.id === (providerProfile.providerId || DEMO_ACTIVE_PROVIDER_ID)) ?? providers[0] ?? null,
    [providers, providerProfile.providerId]
  );

  const favoriteProviders = useMemo(
    () => providers.filter((p) => favoriteIds.includes(p.id)),
    [providers, favoriteIds]
  );

  const customerBookings = useMemo(
    () =>
      bookings
        .filter((b) => b.customerId === customerProfile.id || b.customerId === 'cust-001')
        .sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1)),
    [bookings, customerProfile.id]
  );

  const providerBookings = useMemo(
    () =>
      bookings
        .filter((b) => b.providerId === (providerProfile.providerId || DEMO_ACTIVE_PROVIDER_ID))
        .sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1)),
    [bookings, providerProfile.providerId]
  );

  const switchRole = useCallback(async (nextRole: UserRole) => {
    setRole(nextRole);
    await storageService.setItem(STORAGE_KEYS.ROLE, nextRole);
  }, []);

  const updatePreferences = useCallback(async (patch: Partial<AppPreferences>) => {
    setPreferences((prev) => {
      const next = { ...prev, ...patch };
      storageService.setItem(STORAGE_KEYS.PREFERENCES, next);
      return next;
    });
  }, []);

  const setThemeMode = useCallback(
    async (mode: ThemeMode) => {
      await updatePreferences({ themeMode: mode });
    },
    [updatePreferences]
  );

  const createBooking = useCallback(
    async (input: Omit<CreateBookingInput, 'customerId' | 'customerName' | 'customerPhone'>) => {
      const provider = providers.find((p) => p.id === input.providerId);
      if (!provider) {
        throw new Error('Selected provider not found.');
      }
      const { booking, all } = await bookingService.createBooking(
        {
          ...input,
          customerId: customerProfile.id,
          customerName: customerProfile.name,
          customerPhone: customerProfile.phone,
        },
        provider
      );
      setBookings(all);
      return booking;
    },
    [providers, customerProfile]
  );

  const updateBookingStatus = useCallback(async (bookingId: string, status: BookingStatus) => {
    const updated = await bookingService.updateBookingStatus(bookingId, status);
    setBookings(updated);
  }, []);

  const cancelBooking = useCallback(async (bookingId: string) => {
    const updated = await bookingService.cancelBooking(bookingId);
    setBookings(updated);
  }, []);

  const isFavorite = useCallback((providerId: string) => favoriteIds.includes(providerId), [favoriteIds]);

  const toggleFavorite = useCallback(async (providerId: string) => {
    const updated = await favoriteService.toggleFavorite(providerId);
    setFavoriteIds(updated);
  }, []);

  const updateCustomerProfile = useCallback(async (patch: Partial<CustomerProfile>) => {
    setCustomerProfile((prev) => {
      const next = { ...prev, ...patch };
      storageService.setItem(STORAGE_KEYS.CUSTOMER_PROFILE, next);
      return next;
    });
  }, []);

  const addAddress = useCallback(async (address: Omit<Address, 'id'>): Promise<Address> => {
    const created: Address = { ...address, id: generateId('addr') };
    setCustomerProfile((prev) => {
      const base = address.isDefault
        ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
        : prev.addresses;
      const next: CustomerProfile = { ...prev, addresses: [created, ...base] };
      storageService.setItem(STORAGE_KEYS.CUSTOMER_PROFILE, next);
      return next;
    });
    return created;
  }, []);

  const deleteAddress = useCallback(async (addressId: string) => {
    setCustomerProfile((prev) => {
      const remaining = prev.addresses.filter((a) => a.id !== addressId);
      if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      const next = { ...prev, addresses: remaining };
      storageService.setItem(STORAGE_KEYS.CUSTOMER_PROFILE, next);
      return next;
    });
  }, []);

  const setDefaultAddress = useCallback(async (addressId: string) => {
    setCustomerProfile((prev) => {
      const next = {
        ...prev,
        addresses: prev.addresses.map((a) => ({ ...a, isDefault: a.id === addressId })),
      };
      storageService.setItem(STORAGE_KEYS.CUSTOMER_PROFILE, next);
      return next;
    });
  }, []);

  const updateProviderProfile = useCallback(async (patch: Partial<ProviderProfile>) => {
    setProviderProfile((prev) => {
      const next = { ...prev, ...patch };
      storageService.setItem(STORAGE_KEYS.PROVIDER_PROFILE, next);
      return next;
    });
  }, []);

  const updateProviderAvailability = useCallback(
    async (availabilityPatch: Partial<AvailabilitySchedule>) => {
      setProviderProfile((prev) => {
        const nextAvailability = { ...prev.availability, ...availabilityPatch };
        const next = { ...prev, availability: nextAvailability };
        storageService.setItem(STORAGE_KEYS.PROVIDER_PROFILE, next);
        return next;
      });
      if (typeof availabilityPatch.isAvailableNow === 'boolean') {
        const updated = await providerService.setProviderAvailability(
          providerProfile.providerId || DEMO_ACTIVE_PROVIDER_ID,
          availabilityPatch.isAvailableNow
        );
        setProviders(updated);
      }
    },
    [providerProfile.providerId]
  );

  const addProviderService = useCallback(
    async (service: Omit<ProviderServiceItem, 'id'>) => {
      const updated = await providerService.addServiceToProvider(
        providerProfile.providerId || DEMO_ACTIVE_PROVIDER_ID,
        service
      );
      setProviders(updated);
    },
    [providerProfile.providerId]
  );

  const editProviderService = useCallback(
    async (service: ProviderServiceItem) => {
      const updated = await providerService.updateProviderService(
        providerProfile.providerId || DEMO_ACTIVE_PROVIDER_ID,
        service
      );
      setProviders(updated);
    },
    [providerProfile.providerId]
  );

  const deleteProviderService = useCallback(
    async (serviceId: string) => {
      const updated = await providerService.deleteProviderService(
        providerProfile.providerId || DEMO_ACTIVE_PROVIDER_ID,
        serviceId
      );
      setProviders(updated);
    },
    [providerProfile.providerId]
  );

  const resetDemoData = useCallback(async () => {
    await storageService.clearKeys(Object.values(STORAGE_KEYS));
    setRole('customer');
    setPreferences(DEFAULT_PREFERENCES);
    setProviders(mockProviders);
    setBookings(mockBookings);
    setFavoriteIds(['prov-001', 'prov-008', 'prov-014']);
    setCustomerProfile(mockCustomerProfile);
    setProviderProfile(mockProviderProfile);
  }, []);

  const value: AppContextValue = {
    isHydrated,
    role,
    switchRole,
    preferences,
    isDark,
    colors,
    updatePreferences,
    setThemeMode,
    categories,
    promoBanners: mockPromoBanners,
    providers,
    activeProvider,
    bookings,
    customerBookings,
    providerBookings,
    createBooking,
    updateBookingStatus,
    cancelBooking,
    favoriteIds,
    favoriteProviders,
    isFavorite,
    toggleFavorite,
    customerProfile,
    updateCustomerProfile,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    providerProfile,
    updateProviderProfile,
    updateProviderAvailability,
    addProviderService,
    editProviderService,
    deleteProviderService,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
