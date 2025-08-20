import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { LastRead } from '@/_lib/types';

interface LastReadState {
  lastRead: LastRead | null;
  setLastRead: (lastRead: Omit<LastRead, 'updatedAt'>) => void;
  clearLastRead: () => void;
}

export const useLastReadStore = create<LastReadState>()(
  persist(
    (set) => ({
      lastRead: null,
      
      setLastRead: (lastRead) => {
        set({
          lastRead: {
            ...lastRead,
            updatedAt: new Date(),
          }
        });
      },
      
      clearLastRead: () => set({ lastRead: null })
    }),
    {
      name: 'quran-last-read'
    }
  )
);
