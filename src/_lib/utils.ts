import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import Fuse from 'fuse.js'
import { Surah } from './types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatAyatNumber(ayat: number): string {
  return ayat.toString().padStart(3, '0');
}

export function createSurahSearch(surahs: Surah[]) {
  return new Fuse(surahs, {
    keys: ['nama', 'namaLatin', 'arti'],
    threshold: 0.3,
    includeScore: true
  });
}

export function formatSurahInfo(surah: Surah): string {
  return `${surah.namaLatin} (${surah.nama}) - ${surah.jumlahAyat} ayat`;
}

export function getStorageItem<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}
