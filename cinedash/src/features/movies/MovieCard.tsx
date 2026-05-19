import { Movie } from '@/entities/movie';
import { useWatchlistStore } from '@/features/watchlist/store';
import { getImageUrl, formatDate, truncateText } from '@/shared/lib/utils';
import { toast } from '@/shared/stores/toastStore';
import { useNavigate } from '@tanstack/react-router';
import { Plus, X, Star } from 'lucide-react';

export interface MovieCardProps {
  movie: Movie;
  variant?: 'grid' | 'list';
}

export const MovieCard = ({ movie, variant = 'grid' }: MovieCardProps) => {
  const navigate = useNavigate();
  const { addMovie, removeMovie, isInWatchlist } = useWatchlistStore();
  const inWatchlist = isInWatchlist(movie.id);

  const handleAddToWatchlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inWatchlist) {
      removeMovie(movie.id);
      toast.info(`"${movie.title}" removido da lista`);
    } else {
      addMovie(movie);
      toast.success(`"${movie.title}" adicionado à lista`);
    }
  };

  const handleViewDetails = () => navigate({ to: `/movie/${movie.id}` });

  if (variant === 'list') {
    return (
      <div className="flex gap-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 hover:border-violet-500/40 hover:shadow-md transition-all duration-200">
        <div className="flex-shrink-0 w-20">
          <img
            src={getImageUrl(movie.posterPath, 'sm')}
            alt={movie.title}
            className="w-full h-28 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
            onClick={handleViewDetails}
          />
        </div>

        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <h3
              className="font-bold text-slate-900 dark:text-white cursor-pointer hover:text-violet-600 dark:hover:text-violet-400 transition-colors line-clamp-1"
              onClick={handleViewDetails}
            >
              {movie.title}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">{formatDate(movie.releaseDate)}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-2">
              {truncateText(movie.overview, 150)}
            </p>
          </div>

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1">
              <Star size={13} className="text-amber-400 fill-amber-400" />
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {movie.voteAverage.toFixed(1)}
              </span>
            </div>

            <button
              onClick={handleAddToWatchlist}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                inWatchlist
                  ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20'
                  : 'bg-violet-600 text-white hover:bg-violet-700'
              }`}
            >
              {inWatchlist ? <><X size={12} /> Remover</> : <><Plus size={12} /> Adicionar</>}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="cursor-pointer group relative overflow-hidden rounded-xl bg-slate-900 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/10"
      onClick={handleViewDetails}
    >
      {/* Poster */}
      <div className="relative overflow-hidden aspect-[2/3]">
        <img
          src={getImageUrl(movie.posterPath)}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Gradient overlay — always present, intensifies on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-50 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Watchlist button — appears on hover */}
        <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-1 group-hover:translate-y-0">
          <button
            onClick={handleAddToWatchlist}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-colors ${
              inWatchlist
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-violet-600 hover:bg-violet-700 text-white'
            }`}
          >
            {inWatchlist ? <X size={14} /> : <Plus size={14} />}
          </button>
        </div>

        {/* Info overlay — slides up on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex items-center gap-1 mb-1">
            <Star size={11} className="text-amber-400 fill-amber-400" />
            <span className="text-xs font-bold text-amber-400">{movie.voteAverage.toFixed(1)}</span>
            <span className="text-xs text-slate-400 ml-auto">{movie.releaseDate?.slice(0, 4)}</span>
          </div>
          <h3 className="text-sm font-bold text-white line-clamp-2 leading-snug">{movie.title}</h3>
        </div>
      </div>
    </div>
  );
};
