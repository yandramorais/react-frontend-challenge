import { useQuery } from '@tanstack/react-query';
import { useParams, useNavigate } from '@tanstack/react-router';
import { TMDBApiService } from '@/shared/api/tmdb';
import { Button } from '@/shared/ui/Button';
import { Skeleton } from '@/shared/ui/Skeleton';
import { MovieDetailCard } from '@/features/movie-detail/MovieDetailCard';
import { toast } from '@/shared/stores/toastStore';
import { ChevronLeft } from 'lucide-react';

export const MovieDetailsPage = () => {
  const { id } = useParams({ from: '/movie/$id' });
  const navigate = useNavigate();
  const movieId = parseInt(id);

  const apiKey = import.meta.env.VITE_TMDB_API_KEY;
  const tmdbService = new TMDBApiService(apiKey);

  const { data: movie, isLoading, error } = useQuery({
    queryKey: ['movie', movieId],
    queryFn: () => tmdbService.getMovieDetails(movieId),
    enabled: !!apiKey,
  });

  const handleWatchlistChange = (added: boolean) => {
    if (!movie) return;
    if (added) {
      toast.success(`"${movie.title}" adicionado à lista`);
    } else {
      toast.info(`"${movie.title}" removido da lista`);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate({ to: '/dashboard' })}
        className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 -ml-1"
      >
        <ChevronLeft size={16} className="mr-1" /> Voltar
      </Button>

      {isLoading ? (
        <div className="space-y-6">
          <Skeleton className="h-80 w-full rounded-2xl" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
            <div className="space-y-3">
              <Skeleton className="h-12 w-full rounded-xl" />
              <Skeleton className="h-32 w-full rounded-xl" />
            </div>
          </div>
        </div>
      ) : error || !movie ? (
        <div className="text-center py-20">
          <p className="text-red-500 font-semibold text-lg">Erro ao carregar detalhes do filme.</p>
          <p className="text-slate-400 text-sm mt-1">Tente novamente mais tarde.</p>
        </div>
      ) : (
        <MovieDetailCard movie={movie} onWatchlistChange={handleWatchlistChange} />
      )}
    </div>
  );
};
