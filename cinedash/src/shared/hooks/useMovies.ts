import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { tmdbAPI } from '@/shared/api/tmdb';

export const useTrendingMovies = (page: number = 1) => {
  return useQuery({
    queryKey: ['trending-movies', page],
    queryFn: () => tmdbAPI.getTrendingMovies(page),
    staleTime: 1000 * 60 * 5,
  });
};

export const usePopularMoviesInfinite = () => {
  return useInfiniteQuery({
    queryKey: ['popular-movies'],
    queryFn: ({ pageParam = 1 }) => tmdbAPI.getPopularMovies(pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : null,
    staleTime: 1000 * 60 * 5,
  });
};

export const useMovieDetails = (movieId: number) => {
  return useQuery({
    queryKey: ['movie-details', movieId],
    queryFn: () => tmdbAPI.getMovieDetails(movieId),
    enabled: !!movieId,
    staleTime: 1000 * 60 * 30,
  });
};

export const useGenres = () => {
  return useQuery({
    queryKey: ['genres'],
    queryFn: () => tmdbAPI.getGenres(),
    staleTime: 1000 * 60 * 60 * 24,
    select: (data) => data.genres,
  });
};

export const useDiscoverMovies = (
  filters?: {
    genreIds?: number[];
    minRating?: number;
    year?: number;
    sortBy?: string;
  },
  page: number = 1
) => {
  return useQuery({
    queryKey: ['discover-movies', filters, page],
    queryFn: () =>
      tmdbAPI.discoverMovies(
        page,
        filters?.genreIds,
        filters?.year,
        filters?.minRating,
        filters?.sortBy
      ),
    staleTime: 1000 * 60 * 5,
  });
};

export const useMoviesByGenre = (genreId: number, page: number = 1) => {
  return useQuery({
    queryKey: ['movies-by-genre', genreId, page],
    queryFn: () => tmdbAPI.getMoviesByGenre(genreId, page),
    enabled: !!genreId,
    staleTime: 1000 * 60 * 5,
  });
};

export const useSearchMovies = (query: string, page: number = 1) => {
  return useQuery({
    queryKey: ['search-movies', query, page],
    queryFn: () => tmdbAPI.searchMovies(query, page),
    enabled: !!query && query.length > 0,
    staleTime: 1000 * 60 * 5,
  });
};
