import { STORAGE_KEYS } from '../constants/config';
import { mockCategories, mockPromoBanners, mockProviders } from '../data/mockData';
import {
  PromoBanner,
  ProviderSearchFilters,
  ProviderServiceItem,
  ServiceCategory,
  ServiceProvider,
} from '../types';
import { generateId } from '../utils/format';
import { storageService } from '../storage/storageService';

export interface IProviderService {
  getCategories(): Promise<ServiceCategory[]>;
  getPromoBanners(): Promise<PromoBanner[]>;
  getAllProviders(): Promise<ServiceProvider[]>;
  getProviderById(id: string): Promise<ServiceProvider | null>;
  searchProviders(filters: ProviderSearchFilters): Promise<ServiceProvider[]>;
  getProvidersByCategory(slug: string, filters?: ProviderSearchFilters): Promise<ServiceProvider[]>;
  saveProviders(providers: ServiceProvider[]): Promise<void>;
  addServiceToProvider(
    providerId: string,
    service: Omit<ProviderServiceItem, 'id'>
  ): Promise<ServiceProvider[]>;
  updateProviderService(
    providerId: string,
    service: ProviderServiceItem
  ): Promise<ServiceProvider[]>;
  deleteProviderService(providerId: string, serviceId: string): Promise<ServiceProvider[]>;
  setProviderAvailability(providerId: string, available: boolean): Promise<ServiceProvider[]>;
}

class MockProviderService implements IProviderService {
  async getCategories(): Promise<ServiceCategory[]> {
    const providers = await this.getAllProviders();
    return mockCategories.map((cat) => ({
      ...cat,
      providerCount: providers.filter((p) => p.category === cat.slug).length,
    }));
  }

  async getPromoBanners(): Promise<PromoBanner[]> {
    return mockPromoBanners;
  }

  async getAllProviders(): Promise<ServiceProvider[]> {
    return storageService.getItem<ServiceProvider[]>(STORAGE_KEYS.PROVIDERS_DATA, mockProviders);
  }

  async saveProviders(providers: ServiceProvider[]): Promise<void> {
    await storageService.setItem(STORAGE_KEYS.PROVIDERS_DATA, providers);
  }

  async getProviderById(id: string): Promise<ServiceProvider | null> {
    const providers = await this.getAllProviders();
    return providers.find((p) => p.id === id) ?? null;
  }

  async searchProviders(filters: ProviderSearchFilters): Promise<ServiceProvider[]> {
    const providers = await this.getAllProviders();
    const q = (filters.query ?? '').trim().toLowerCase();

    let results = providers.filter((p) => {
      if (filters.category && filters.category !== 'all' && p.category !== filters.category) {
        return false;
      }
      if (
        filters.location &&
        filters.location !== 'All Moga Areas' &&
        !p.location.toLowerCase().includes(filters.location.toLowerCase().split(',')[0])
      ) {
        return false;
      }
      if (typeof filters.minRating === 'number' && p.rating < filters.minRating) {
        return false;
      }
      if (typeof filters.maxPrice === 'number' && p.startingPrice > filters.maxPrice) {
        return false;
      }
      if (filters.onlyAvailable && !p.available) {
        return false;
      }
      if (filters.onlyVerified && !p.verified) {
        return false;
      }
      if (q.length > 0) {
        const hay = [
          p.name,
          p.categoryName,
          p.location,
          p.description,
          ...p.services.map((s) => s.name),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    switch (filters.sortBy) {
      case 'distance':
        results = [...results].sort((a, b) => a.distance - b.distance);
        break;
      case 'rating':
        results = [...results].sort((a, b) => b.rating - a.rating);
        break;
      case 'price_low':
        results = [...results].sort((a, b) => a.startingPrice - b.startingPrice);
        break;
      case 'price_high':
        results = [...results].sort((a, b) => b.startingPrice - a.startingPrice);
        break;
      case 'popular':
      default:
        results = [...results].sort((a, b) => b.completedJobs - a.completedJobs);
        break;
    }

    return results;
  }

  async getProvidersByCategory(
    slug: string,
    filters?: ProviderSearchFilters
  ): Promise<ServiceProvider[]> {
    return this.searchProviders({ ...filters, category: slug });
  }

  async addServiceToProvider(
    providerId: string,
    service: Omit<ProviderServiceItem, 'id'>
  ): Promise<ServiceProvider[]> {
    const providers = await this.getAllProviders();
    const newService: ProviderServiceItem = { ...service, id: generateId('srv') };
    const updated = providers.map((p) => {
      if (p.id !== providerId) return p;
      const services = [...p.services, newService];
      const minPrice = Math.min(...services.map((s) => s.price));
      return { ...p, services, startingPrice: minPrice };
    });
    await this.saveProviders(updated);
    return updated;
  }

  async updateProviderService(
    providerId: string,
    service: ProviderServiceItem
  ): Promise<ServiceProvider[]> {
    const providers = await this.getAllProviders();
    const updated = providers.map((p) => {
      if (p.id !== providerId) return p;
      const services = p.services.map((s) => (s.id === service.id ? service : s));
      const minPrice = services.length > 0 ? Math.min(...services.map((s) => s.price)) : p.startingPrice;
      return { ...p, services, startingPrice: minPrice };
    });
    await this.saveProviders(updated);
    return updated;
  }

  async deleteProviderService(providerId: string, serviceId: string): Promise<ServiceProvider[]> {
    const providers = await this.getAllProviders();
    const updated = providers.map((p) => {
      if (p.id !== providerId) return p;
      const services = p.services.filter((s) => s.id !== serviceId);
      const minPrice = services.length > 0 ? Math.min(...services.map((s) => s.price)) : 0;
      return { ...p, services, startingPrice: minPrice };
    });
    await this.saveProviders(updated);
    return updated;
  }

  async setProviderAvailability(
    providerId: string,
    available: boolean
  ): Promise<ServiceProvider[]> {
    const providers = await this.getAllProviders();
    const updated = providers.map((p) => (p.id === providerId ? { ...p, available } : p));
    await this.saveProviders(updated);
    return updated;
  }
}

export const providerService: IProviderService = new MockProviderService();
