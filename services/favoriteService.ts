import { STORAGE_KEYS } from '../constants/config';
import { storageService } from '../storage/storageService';

export interface IFavoriteService {
  getFavoriteIds(): Promise<string[]>;
  toggleFavorite(providerId: string): Promise<string[]>;
  saveFavoriteIds(ids: string[]): Promise<void>;
}

const DEFAULT_FAVORITES = ['prov-001', 'prov-008', 'prov-014'];

class MockFavoriteService implements IFavoriteService {
  async getFavoriteIds(): Promise<string[]> {
    return storageService.getItem<string[]>(STORAGE_KEYS.FAVORITES, DEFAULT_FAVORITES);
  }

  async saveFavoriteIds(ids: string[]): Promise<void> {
    await storageService.setItem(STORAGE_KEYS.FAVORITES, ids);
  }

  async toggleFavorite(providerId: string): Promise<string[]> {
    const current = await this.getFavoriteIds();
    const exists = current.includes(providerId);
    const updated = exists
      ? current.filter((id) => id !== providerId)
      : [providerId, ...current];
    await this.saveFavoriteIds(updated);
    return updated;
  }
}

export const favoriteService: IFavoriteService = new MockFavoriteService();
