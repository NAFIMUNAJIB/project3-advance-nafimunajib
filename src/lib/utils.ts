import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import Fuse from 'fuse.js'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatAyatNumber(ayat: number): string {
  return ayat.toString().padStart(3, '0');
}

export function createSurahSearch(surahs: { nama: string; namaLatin: string; arti: string }[]) {
  return new Fuse(surahs, {
    keys: ['nama', 'namaLatin', 'arti'],
    threshold: 0.3,
    includeScore: true
  });
}

export function formatSurahInfo(surah: { namaLatin: string; nama: string; jumlahAyat: number }): string {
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

export function formatSurahDescription(description: string): string {
  if (!description) return '';
  
  return description
    // Replace <br> tags with line breaks
    .replace(/<br\s*\/?>/gi, '\n')
    // Replace <i> tags with emphasis markers
    .replace(/<i>(.*?)<\/i>/gi, '*$1*')
    // Replace <b> tags with bold markers  
    .replace(/<b>(.*?)<\/b>/gi, '**$1**')
    // Remove any other HTML tags
    .replace(/<[^>]*>/g, '')
    // Clean up multiple spaces
    .replace(/\s+/g, ' ')
    // Clean up multiple line breaks
    .replace(/\n\s*\n/g, '\n\n')
    // Trim whitespace
    .trim();
}

export function cleanHtmlTags(text: string): string {
  if (!text) return '';
  
  return text
    // Replace <br> tags with line breaks
    .replace(/<br\s*\/?>/gi, '\n')
    // Replace <i> tags with emphasis markers
    .replace(/<i>(.*?)<\/i>/gi, '*$1*')
    // Replace <b> tags with bold markers  
    .replace(/<b>(.*?)<\/b>/gi, '**$1**')
    // Remove any other HTML tags
    .replace(/<[^>]*>/g, '')
    // Clean up multiple spaces
    .replace(/\s+/g, ' ')
    // Clean up multiple line breaks
    .replace(/\n\s*\n/g, '\n\n')
    // Trim whitespace
    .trim();
}
