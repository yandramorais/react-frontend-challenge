import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Movie } from '@/entities/movie';

interface WatchlistStore {
  movies: Movie[];
  addMovie: (movie: Movie) => void;
  removeMovie: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
  getWatchlist: () => Movie[];
  getSortedWatchlist: (sortBy: 'title' | 'genre' | 'rating' | 'date') => Movie[];
}

export const useWatchlistStore = create<WatchlistStore>()(
  persist(
    (set, get) => ({
      movies: [],

      addMovie: (movie: Movie) => {
        set((state) => {
          if (!state.movies.some(m => m.id === movie.id)) {
            return { movies: [...state.movies, movie] };
          }
          return state;
        });
      },

      removeMovie: (movieId: number) => {
        set((state) => ({
          movies: state.movies.filter(m => m.id !== movieId),
        }));
      },

      isInWatchlist: (movieId: number) => {
        return get().movies.some(m => m.id === movieId);
      },

      getWatchlist: () => {
        return get().movies;
      },

      getSortedWatchlist: (sortBy: 'title' | 'genre' | 'rating' | 'date') => {
        const movies = [...get().movies];

        switch (sortBy) {
          case 'title':
            return movies.sort((a, b) => a.title.localeCompare(b.title));
          case 'rating':
            return movies.sort((a, b) => b.voteAverage - a.voteAverage);
          case 'date':
            return movies.sort((a, b) =>
              new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
            );
          case 'genre':
            return movies;
          default:
            return movies;
        }
      },
    }),
    {
      name: 'watchlist-storage',
    }
  )
);
