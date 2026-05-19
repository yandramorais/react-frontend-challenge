import { MovieDetails } from '@/entities/movie';
import { useWatchlistStore } from '@/features/watchlist/store';
import { getImageUrl } from '@/shared/lib/utils';
import { Heart, Plus, Play, Star, Clock, Globe, TrendingUp } from 'lucide-react';

interface MovieDetailCardProps {
  movie: MovieDetails;
  onWatchlistChange?: (added: boolean) => void;
}

export const MovieDetailCard = ({ movie, onWatchlistChange }: MovieDetailCardProps) => {
  const { isInWatchlist, addMovie, removeMovie } = useWatchlistStore();
  const inWatchlist = isInWatchlist(movie.id);

  const handleWatchlistClick = () => {
    if (inWatchlist) {
      removeMovie(movie.id);
      onWatchlistChange?.(false);
    } else {
      addMovie(movie);
      onWatchlistChange?.(true);
    }
  };

  const trailer = movie.videos?.results.find(
    v => v.type === 'Trailer' && v.site === 'YouTube'
  );

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Cinematic Hero */}
      <div className="relative rounded-2xl overflow-hidden h-72 sm:h-96 bg-slate-900">
        <img
          src={getImageUrl(movie.backdropPath, 'lg')}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        {/* gradient layers */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-6 flex gap-5 items-end">
          <img
            src={getImageUrl(movie.posterPath, 'sm')}
            alt={movie.title}
            className="hidden sm:block w-24 h-36 rounded-xl shadow-2xl object-cover flex-shrink-0 border-2 border-white/20"
          />
          <div className="flex-1 pb-1">
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">{movie.title}</h1>
            {movie.tagline && (
              <p className="text-slate-400 italic text-sm mt-1">"{movie.tagline}"</p>
            )}
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center gap-1">
                <Star size={15} className="text-amber-400 fill-amber-400" />
                <span className="font-bold text-white">{movie.voteAverage.toFixed(1)}</span>
                <span className="text-slate-400 text-xs">({movie.voteCount.toLocaleString()})</span>
              </div>
              {movie.runtime && (
                <div className="flex items-center gap-1 text-slate-400 text-xs">
                  <Clock size={12} />
                  <span>{movie.runtime} min</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-7">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wide text-xs text-slate-500 dark:text-slate-400">Sinopse</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{movie.overview}</p>
          </div>

          {/* Meta grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Lançamento', value: movie.releaseDate },
              { label: 'Status',     value: movie.status || '—' },
              { label: 'Duração',    value: movie.runtime ? `${movie.runtime} min` : '—' },
              { label: 'Orçamento',  value: movie.budget ? `$${(movie.budget / 1_000_000).toFixed(1)}M` : '—' },
            ].map(item => (
              <div key={item.label} className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{item.label}</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Genres */}
          {movie.genres && movie.genres.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">Gêneros</p>
              <div className="flex flex-wrap gap-2">
                {movie.genres.map(genre => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 rounded-full text-xs font-semibold"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Cast */}
          {movie.credits?.cast && movie.credits.cast.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">Elenco principal</p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {movie.credits.cast.slice(0, 6).map(cast => (
                  <div key={cast.id} className="text-center group">
                    {cast.profilePath ? (
                      <img
                        src={getImageUrl(cast.profilePath, 'sm')}
                        alt={cast.name}
                        className="w-full aspect-square object-cover object-top rounded-xl mb-2 ring-2 ring-transparent group-hover:ring-violet-500 transition-all"
                      />
                    ) : (
                      <div className="w-full aspect-square rounded-xl bg-slate-200 dark:bg-slate-700 mb-2 flex items-center justify-center text-slate-400 text-xl">
                        ?
                      </div>
                    )}
                    <p className="font-semibold text-slate-900 dark:text-white text-xs leading-tight">{cast.name}</p>
                    <p className="text-xs text-slate-400 truncate">{cast.character}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trailer embed */}
          {trailer && (
            <div>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">Trailer</p>
              <div className="aspect-video rounded-xl overflow-hidden bg-slate-900 shadow-lg">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  title={trailer.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Actions */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <button
              onClick={handleWatchlistClick}
              className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold transition-all text-sm ${
                inWatchlist
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-violet-600 hover:bg-violet-700 text-white shadow-glow-sm'
              }`}
            >
              {inWatchlist ? (
                <><Heart size={16} fill="currentColor" /> Remover da Lista</>
              ) : (
                <><Plus size={16} /> Adicionar à Lista</>
              )}
            </button>

            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-semibold transition-colors text-sm"
              >
                <Play size={16} fill="currentColor" /> Assistir Trailer
              </a>
            )}
          </div>

          {/* Stats */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <div className="text-center pb-4 border-b border-slate-100 dark:border-slate-800">
              <p className="text-4xl font-black text-amber-400">{movie.voteAverage.toFixed(1)}</p>
              <p className="text-xs text-slate-400 mt-1">Nota dos usuários</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <TrendingUp size={13} /> Popularidade
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">{movie.popularity.toFixed(0)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <Globe size={13} /> Idioma
                </span>
                <span className="font-semibold text-slate-900 dark:text-white uppercase">{movie.originalLanguage}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
