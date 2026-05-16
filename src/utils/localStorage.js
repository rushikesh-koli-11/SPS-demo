import { STORAGE_KEYS } from './constants';

export const loadData = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
};

export const saveData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const bootstrapStorage = (seedMap) => {
  Object.entries(seedMap).forEach(([key, value]) => {
    if (!localStorage.getItem(key)) {
      saveData(key, value);
    }
  });
};

export const clearSession = () => {
  sessionStorage.removeItem(STORAGE_KEYS.adminSession);
};
