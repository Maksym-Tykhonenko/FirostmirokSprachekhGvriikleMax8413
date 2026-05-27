import AsyncStorage from '@react-native-async-storage/async-storage';

export const lineStore = {
  async readJson<T>(key: string, fallback: T): Promise<T> {
    try {
      const raw = await AsyncStorage.getItem(key);
      if (raw == null) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  },
  async writeJson<T>(key: string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch {
      // swallow
    }
  },
  async readFlag(key: string): Promise<boolean> {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw === '1';
    } catch {
      return false;
    }
  },
  async writeFlag(key: string, value: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(key, value ? '1' : '0');
    } catch {
      // swallow
    }
  },
};
