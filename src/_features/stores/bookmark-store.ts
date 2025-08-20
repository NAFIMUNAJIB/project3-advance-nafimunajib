import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Bookmark } from '@/_lib/types';

interface BookmarkState {
  bookmarks: Bookmark[];
  addBookmark: (bookmark: Omit<Bookmark, 'createdAt'>) => void;
  removeBookmark: (surahId: number, ayatId: number) => void;
  isBookmarked: (surahId: number, ayatId: number) => boolean;
  clearBookmarks: () => void;
}

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      
      addBookmark: (bookmark) => {
        const newBookmark: Bookmark = {
          ...bookmark,
          createdAt: new Date(),
        };
        
        set((state) => ({
          bookmarks: [...state.bookmarks.filter(
            b => !(b.surahId === bookmark.surahId && b.ayatId === bookmark.ayatId)
          ), newBookmark]
        }));
      },
      
      removeBookmark: (surahId, ayatId) => {
        set((state) => ({
          bookmarks: state.bookmarks.filter(
            b => !(b.surahId === surahId && b.ayatId === ayatId)
          )
        }));
      },
      
      isBookmarked: (surahId, ayatId) => {
        return get().bookmarks.some(
          b => b.surahId === surahId && b.ayatId === ayatId
        );
      },
      
      clearBookmarks: () => set({ bookmarks: [] })
    }),
    {
      name: 'quran-bookmarks'
    }
  )
);
