import { useState, useEffect } from 'react';
import { MovieFilters } from '@/entities/movie';
import { Input } from '@/shared/ui/Input';
import { useDebouncedValue } from '@/shared/hooks/useDebounce';
import { SlidersHorizontal, X } from 'lucide-react';

export interface MovieFiltersProps {
  genres: Array<{ id: number; name: string }>;
  onFiltersChange: (filters: MovieFilters) => void;
}

export const MovieFilterBar = ({ genres, onFiltersChange }: MovieFiltersProps) => {
  const currentYear = new Date().getFullYear();

  const [searchInput, setSearchInput] = useState('');
  const [genreIds, setGenreIds] = useState<number[]>([]);
  const [year, setYear] = useState(1900);
  const [minRating, setMinRating] = useState(0);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const debouncedSearch = useDebouncedValue(searchInput, 400);

  useEffect(() => {
    onFiltersChange({
      searchQuery: debouncedSearch,
      genreIds,
      yearRange: { start: year, end: currentYear },
      minRating,
    });
  }, [debouncedSearch, genreIds, year, minRating]);

  const handleGenreToggle = (genreId: number) => {
    setGenreIds(prev =>
      prev.includes(genreId) ? prev.filter(id => id !== genreId) : [...prev, genreId]
    );
  };

  const handleReset = () => {
    setSearchInput('');
    setGenreIds([]);
    setYear(1900);
    setMinRating(0);
  };

  const hasActiveFilters = genreIds.length > 0 || year !== 1900 || minRating > 0;

  return (
    <div className="space-y-4 p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
      {/* Search + toggle row */}
      <div className="flex gap-3">
        <div className="flex-1">
          <Input
            type="text"
            placeholder="Buscar por título..."
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
          />
        </div>
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`flex items-center gap-2 px-4 rounded-lg text-sm font-medium border transition-all duration-150 ${
            showAdvanced || hasActiveFilters
              ? 'bg-violet-600 text-white border-violet-600 shadow-glow-sm'
              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <SlidersHorizontal size={15} />
          <span className="hidden sm:inline">Filtros</span>
          {hasActiveFilters && (
            <span className="w-4 h-4 rounded-full bg-white text-violet-600 text-xs font-bold flex items-center justify-center">
              {genreIds.length + (year !== 1900 ? 1 : 0) + (minRating > 0 ? 1 : 0)}
            </span>
          )}
        </button>
      </div>

      {showAdvanced && (
        <div className="space-y-5 pt-4 border-t border-slate-100 dark:border-slate-800 animate-fade-in">
          {/* Genre pills */}
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
              Gêneros
            </p>
            <div className="flex flex-wrap gap-2">
              {genres.map(genre => (
                <button
                  key={genre.id}
                  type="button"
                  onClick={() => handleGenreToggle(genre.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-150 ${
                    genreIds.includes(genre.id)
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {genre.name}
                </button>
              ))}
            </div>
          </div>

          {/* Year range */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                A partir do ano
              </p>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                {year === 1900 ? 'Todos' : year}
              </span>
            </div>
            <input
              type="range"
              min="1900"
              max={currentYear}
              value={year}
              onChange={e => setYear(parseInt(e.target.value))}
              className="w-full accent-violet-600"
            />
          </div>

          {/* Min rating */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Nota mínima
              </p>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                {minRating > 0 ? `★ ${minRating.toFixed(1)}` : 'Todas'}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.5"
              value={minRating}
              onChange={e => setMinRating(parseFloat(e.target.value))}
              className="w-full accent-violet-600"
            />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-500 transition-colors"
            >
              <X size={13} /> Limpar filtros
            </button>
          )}
        </div>
      )}
    </div>
  );
};
