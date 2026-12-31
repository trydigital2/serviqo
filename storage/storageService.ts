import AsyncStorage from '@react-native-async-storage/async-storage';

export interface IStorageService {
  getItem<T>(key: string, fallback: T): Promise<T>;
  setItem<T>(key: string, value: T): Promise<void>;
  removeItem(key: string): Promise<void>;
  clearKeys(keys: string[]): Promise<void>;
}

class AsyncStorageService implements IStorageService {
  async getItem<T>(key: string, fallback: T): Promise<T> {
    try {
      const raw = await AsyncStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw) as T;
    } catch (error) {
      console.warn(`[storageService] Failed to read key "${key}"`, error);
      return fallback;
    }
  }

  async setItem<T>(key: string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`[storageService] Failed to write key "${key}"`, error);
    }
  }

  async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.warn(`[storageService] Failed to remove key "${key}"`, error);
    }
  }

  async clearKeys(keys: string[]): Promise<void> {
    try {
      await AsyncStorage.multiRemove(keys);
    } catch (error) {
      console.warn('[storageService] Failed to clear keys', error);
    }
  }
}

export const storageService: IStorageService = new AsyncStorageService();
