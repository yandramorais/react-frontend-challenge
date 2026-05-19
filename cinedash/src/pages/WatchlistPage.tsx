import { useWatchlistStore } from '@/features/watchlist/store';
import { WatchlistTable } from '@/features/watchlist/WatchlistTable';

export const WatchlistPage = () => {
  const { movies } = useWatchlistStore();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Minha Lista</h1>
        <p className="text-sm text-slate-500 dark:text-slate-500 mt-0.5">
          {movies.length > 0
            ? `${movies.length} filme${movies.length > 1 ? 's' : ''} na sua watchlist`
            : 'Nenhum filme adicionado ainda'}
        </p>
      </div>

      <WatchlistTable />
    </div>
  );
};
