import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Preferences } from '@/_lib/types';

interface PreferencesState extends Preferences {
  setTheme: (theme: Preferences['theme']) => void;
  setFontSize: (fontSize: Preferences['fontSize']) => void;
  setArabicFont: (arabicFont: Preferences['arabicFont']) => void;
  resetPreferences: () => void;
}

const defaultPreferences: Preferences = {
  theme: 'system',
  fontSize: 'medium',
  arabicFont: 'uthmani'
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      ...defaultPreferences,
      
      setTheme: (theme) => set({ theme }),
      setFontSize: (fontSize) => set({ fontSize }),
      setArabicFont: (arabicFont) => set({ arabicFont }),
      resetPreferences: () => set(defaultPreferences)
    }),
    {
      name: 'quran-preferences'
    }
  )
);
