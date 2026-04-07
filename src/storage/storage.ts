// Storage utilities
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Cow} from '../types';
import {MOCK_COWS} from '../data/mockData';

const COWS_KEY = '@cow_catalog_cows';
const FETCHED_COW_KEY = '@cow_catalog_fetched_cows';

export const StorageService = {
  async loadCows(): Promise<Cow[]> {
    try {
      const fetched = await AsyncStorage.getItem(FETCHED_COW_KEY);
      if (!fetched) {
        // First launch: seed with mock data
        await AsyncStorage.setItem(COWS_KEY, JSON.stringify(MOCK_COWS));
        await AsyncStorage.setItem(FETCHED_COW_KEY, 'true');
        return MOCK_COWS;
      }
      const raw = await AsyncStorage.getItem(COWS_KEY);
      return raw ? (JSON.parse(raw) as Cow[]) : [];
    } catch (e) {
      console.error('Failed to load cows:', e);
      return MOCK_COWS;
    }
  },

  async saveCows(cows: Cow[]): Promise<void> {
    try {
      await AsyncStorage.setItem(COWS_KEY, JSON.stringify(cows));
    } catch (e) {
      console.error('Failed to save cows:', e);
    }
  },

};
