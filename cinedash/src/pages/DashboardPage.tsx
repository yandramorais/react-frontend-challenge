import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { MovieFilters } from '@/entities/movie';
import { TMDBApiService } from '@/shared/api/tmdb';
import { MovieFilterBar } from '@/features/movies/MovieFilterBar';
import { MovieCard } from '@/features/movies/MovieCard';
import { Button } from '@/shared/ui/Button';
import { MovieCardSkeleton } from '@/shared/ui/Skeleton';
import { useAuthStore } from '@/features/auth/store';
import { LayoutGrid, List, ChevronLeft, ChevronRight } from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuthStore();
  const [filters, setFilters] = useState<MovieFilters>({
    searchQuery: '',
    genreIds: [],
    yearRange: { start: 1900, end: new Date().getFullYear() },
    minRating: 0,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const apiKey = import.meta.env.VITE_TMDB_API_KEY;
  const tmdbService = new TMDBApiService(apiKey);

  const { data: genresData } = useQuery({
    queryKey: ['genres'],
    queryFn: () => tmdbService.getGenres(),
    staleTime: 1000 * 60 * 60,
  });

  const { data: moviesData, isLoading, error } = useQuery({
    queryKey: [
      'movies',
      filters.searchQuery,
      filters.genreIds.join(','),
      filters.yearRange.start,
      filters.minRating,
      currentPage,
    ],
    queryFn: async () => {
      if (filters.searchQuery) {
        return await tmdbService.searchMovies(
          filters.searchQuery,
          currentPage,
          undefined,
          filters.minRating
        );
      }
      return await tmdbService.discoverMovies(
        currentPage,
        filters.genreIds.length > 0 ? filters.genreIds : undefined,
        filters.yearRange.start !== 1900 ? filters.yearRange.start : undefined,
        filters.minRating,
      );
    },
    enabled: !!apiKey,
  });

  const handleFiltersChange = (newFilters: MovieFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Acesso não autorizado</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Por favor, faça login para acessar o dashboard.</p>
        </div>
      </div>
    );
  }

  if (!apiKey) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="max-w-md text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-4">
            <span className="text-red-500 text-xl">⚠</span>
          </div>
          <h1 className="text-xl font-bold text-red-600 mb-3">Configuração necessária</h1>
          <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">A chave de API do TMDB não está configurada.</p>
          <ol className="text-left text-sm space-y-2 text-slate-600 dark:text-slate-400">
            <li className="flex gap-2"><span className="font-bold text-violet-500">1.</span> Crie um arquivo <code className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-xs">.env.local</code></li>
            <li className="flex gap-2"><span className="font-bold text-violet-500">2.</span> Copie o conteúdo de <code className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-xs">.env.example</code></li>
            <li className="flex gap-2"><span className="font-bold text-violet-500">3.</span> Adicione sua chave API do TMDB</li>
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Descoberta</h1>
          <p className="text-sm text-slate-500 dark:text-slate-500 mt-0.5">
            Olá, {user.email?.split('@')[0]}! Explore o catálogo.
          </p>
        </div>

        {/* View toggle */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-slate-700 shadow-sm text-violet-600' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
            title="Grade"
          >
            <LayoutGrid size={15} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white dark:bg-slate-700 shadow-sm text-violet-600' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
            title="Lista"
          >
            <List size={15} />
          </button>
        </div>
      </div>

      <MovieFilterBar
        genres={genresData?.genres || []}
        onFiltersChange={handleFiltersChange}
      />

      {isLoading ? (
        <div className={viewMode === 'grid'
          ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'
          : 'space-y-3'
        }>
          {Array.from({ length: viewMode === 'grid' ? 15 : 8 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-xl text-sm">
          Erro ao carregar filmes. Por favor, tente novamente.
        </div>
      ) : !moviesData || moviesData.results.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-slate-400 dark:text-slate-500 text-lg mb-1">Nenhum filme encontrado</p>
          <p className="text-slate-400 dark:text-slate-600 text-sm">Tente ajustar os filtros</p>
        </div>
      ) : (
        <>
          <div className={viewMode === 'grid'
            ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'
            : 'space-y-3'
          }>
            {moviesData.results.map(movie => (
              <MovieCard key={movie.id} movie={movie} variant={viewMode} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <Button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              variant="outline"
              size="sm"
            >
              <ChevronLeft size={15} className="mr-1" /> Anterior
            </Button>
            <span className="text-sm text-slate-500 dark:text-slate-400 tabular-nums">
              {currentPage} / {moviesData.totalPages}
            </span>
            <Button
              onClick={() => setCurrentPage(p => Math.min(moviesData.totalPages, p + 1))}
              disabled={currentPage === moviesData.totalPages}
              variant="outline"
              size="sm"
            >
              Próxima <ChevronRight size={15} className="ml-1" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
};
