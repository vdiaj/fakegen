// LocalStorage utilities for persisting generated data

const STORAGE_KEYS = {
  ADDRESSES: 'faker_addresses',
  PERSONS: 'faker_persons',
  FINANCES: 'faker_finances',
  INTERNETS: 'faker_internets',
  COMMERCES: 'faker_commerces',
  VEHICLES: 'faker_vehicles',
  COMPANIES: 'faker_companies',
  LOREMS: 'faker_lorems',
  LAST_LOCALE: 'faker_last_locale',
  LAST_SEED: 'faker_last_seed',
  LAST_TAB: 'faker_last_tab',
};

export const saveToStorage = (key: string, data: any[]) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

export const loadFromStorage = <T,>(key: string): T[] => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return [];
  }
};

export const clearStorage = (key: string) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
  }
};

export const savePreference = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.error('Failed to save preference:', error);
  }
};

export const loadPreference = (key: string, defaultValue: string = ''): string => {
  try {
    return localStorage.getItem(key) || defaultValue;
  } catch (error) {
    console.error('Failed to load preference:', error);
    return defaultValue;
  }
};

export { STORAGE_KEYS };
