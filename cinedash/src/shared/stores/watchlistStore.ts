import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WatchlistItem } from '../types';

interface WatchlistStore {
  items: Map<number, WatchlistItem>;
  addMovie: (movieId: number) => void;
  removeMovie: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
  getWatchlistMovies: () => WatchlistItem[];
  updateMovieNotes: (movieId: number, notes: string) => void;
  updateMovieRating: (movieId: number, rating: number) => void;
}

export const useWatchlistStore = create<WatchlistStore>()(
  persist(
    (set, get) => ({
      items: new Map(),
      addMovie: (movieId: number) => {
        const { items } = get();
        const newItems = new Map(items);
        newItems.set(movieId, {
          movieId,
          addedAt: Date.now(),
        });
        set({ items: newItems });
      },
      removeMovie: (movieId: number) => {
        const { items } = get();
        const newItems = new Map(items);
        newItems.delete(movieId);
        set({ items: newItems });
      },
      isInWatchlist: (movieId: number) => {
        return get().items.has(movieId);
      },
      getWatchlistMovies: () => {
        return Array.from(get().items.values());
      },
      updateMovieNotes: (movieId: number, notes: string) => {
        const { items } = get();
        const item = items.get(movieId);
        if (item) {
          const newItems = new Map(items);
          newItems.set(movieId, { ...item, notes });
          set({ items: newItems });
        }
      },
      updateMovieRating: (movieId: number, rating: number) => {
        const { items } = get();
        const item = items.get(movieId);
        if (item) {
          const newItems = new Map(items);
          newItems.set(movieId, { ...item, rating });
          set({ items: newItems });
        }
      },
    }),
    {
      name: 'watchlist-store',
      storage: {
        getItem: (name) => {
          const item = localStorage.getItem(name);
          if (!item) return null;
          const data = JSON.parse(item);
          return {
            ...data,
            state: {
              ...data.state,
              items: new Map(data.state.items || []),
            },
          };
        },
        setItem: (name, value) => {
          const data = {
            ...value,
            state: {
              ...value.state,
              items: Array.from(value.state.items.entries()),
            },
          };
          localStorage.setItem(name, JSON.stringify(data));
        },
        removeItem: (name) => {
          localStorage.removeItem(name);
        },
      },
    }
  )
);
