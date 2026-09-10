import { get, set, clear } from 'idb-keyval';

// 24 hours in ms
export const TTL_24H = 24 * 60 * 60 * 1000;
// 48 hours in ms
export const TTL_48H = 48 * 60 * 60 * 1000;

export const CACHE_KEYS = {
  COIN_DATA: 'fandom_coinData',
  SCORE_DATA: 'fandom_scoreData',
  DISABLED_CREW_PERKS: 'ssc_disabled_crew_perks',
  COMBO_REGISTRY: 'combo_registry',
  USE_CACHE: 'ssc_use_cache',
  ACTIVE_FONT: 'ssc_active_font',
  CUSTOM_FONTS: 'ssc_custom_fonts',
  CUSTOM_GOOGLE_FONTS: 'ssc_custom_google_fonts',
} as const;

interface CacheItem<T> {
  data: T;
  timestamp: number;
}

export const clearIDBCache = clear;

export function isCacheEnabled(): boolean {
  try {
    return localStorage.getItem(CACHE_KEYS.USE_CACHE) !== 'false';
  } catch (e) {
    return true;
  }
}

// 1. Session Storage Wrapper (No TTL, lasts for the tab session)
export function getSessionCache<T>(key: string): T | null {
  if (!isCacheEnabled()) return null;
  try {
    const item = sessionStorage.getItem(key);
    if (!item) return null;
    return JSON.parse(item) as T;
  } catch (e) {
    console.warn(`Error reading sessionStorage for ${key}:`, e);
    return null;
  }
}

export function setSessionCache<T>(key: string, data: T): void {
  if (!isCacheEnabled()) return;
  try {
    sessionStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn(`Error setting sessionStorage for ${key}:`, e);
  }
}

export function clearAllSessionCache(): void {
  try {
    sessionStorage.removeItem(CACHE_KEYS.COIN_DATA);
    sessionStorage.removeItem(CACHE_KEYS.SCORE_DATA);
    sessionStorage.removeItem(CACHE_KEYS.DISABLED_CREW_PERKS);
  } catch (e) {
    console.warn('Error clearing session cache:', e);
  }
}

// 2. Local Storage Wrapper with TTL
export function getLocalCache<T>(key: string, ttl: number): T | null {
  if (!isCacheEnabled()) return null;
  try {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) return null;
    const item: CacheItem<T> = JSON.parse(itemStr);
    const now = new Date().getTime();
    if (now - item.timestamp > ttl) {
      localStorage.removeItem(key); // Expired
      return null;
    }
    return item.data;
  } catch (e) {
    console.warn(`Error reading localStorage for ${key}:`, e);
    return null;
  }
}

export function setLocalCache<T>(key: string, data: T): void {
  if (!isCacheEnabled()) return;
  try {
    const item: CacheItem<T> = {
      data,
      timestamp: new Date().getTime(),
    };
    localStorage.setItem(key, JSON.stringify(item));
  } catch (e) {
    console.warn(`Error setting localStorage for ${key}:`, e);
  }
}

// Sweep all expired local storage items to prevent orphaned records from leaking storage
export function sweepExpiredLocalCache(ttl: number = TTL_24H): number {
  let clearedCount = 0;
  const now = new Date().getTime();
  try {
    const keysToCheck: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith('combo_') || key.startsWith('ssc_'))) {
        keysToCheck.push(key);
      }
    }

    for (const key of keysToCheck) {
      try {
        const itemStr = localStorage.getItem(key);
        if (itemStr) {
          const item = JSON.parse(itemStr);
          if (item && typeof item.timestamp === 'number' && now - item.timestamp > ttl) {
            localStorage.removeItem(key);
            clearedCount++;
          }
        }
      } catch {
        // Not a JSON CacheItem, skip
      }
    }
  } catch (e) {
    console.warn('Error sweeping expired local cache:', e);
  }
  return clearedCount;
}

// 3. IndexedDB Wrapper with TTL (Async)
export async function getIDBCache<T>(key: string, ttl: number): Promise<T | null> {
  if (!isCacheEnabled()) return null;
  try {
    const item = await get<CacheItem<T>>(key);
    if (!item) return null;
    const now = new Date().getTime();
    if (now - item.timestamp > ttl) {
      // Technically should delete, but we'll overwrite it soon anyway
      return null;
    }
    return item.data;
  } catch (e) {
    console.warn(`Error reading IndexedDB for ${key}:`, e);
    return null;
  }
}

export async function setIDBCache<T>(key: string, data: T): Promise<void> {
  if (!isCacheEnabled()) return;
  try {
    const item: CacheItem<T> = {
      data,
      timestamp: new Date().getTime(),
    };
    await set(key, item);
  } catch (e) {
    console.warn(`Error setting IndexedDB for ${key}:`, e);
  }
}
