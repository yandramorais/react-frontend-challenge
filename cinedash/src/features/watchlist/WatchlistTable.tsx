import { useMemo, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  SortingState,
} from '@tanstack/react-table';
import { Trash2, Star, ArrowUpDown, ArrowUp, ArrowDown, BookMarked } from 'lucide-react';
import { useWatchlistStore } from './store';
import { useGenres } from '@/shared/hooks/useMovies';
import { Movie } from '@/entities/movie';
import { formatDate } from '@/shared/lib/utils';

export const WatchlistTable = () => {
  const navigate = useNavigate();
  const { movies, removeMovie } = useWatchlistStore();
  const { data: genres = [] } = useGenres();
  const [sorting, setSorting] = useState<SortingState>([]);

  const genreMap = useMemo(
    () => new Map(genres.map(g => [g.id, g.name])),
    [genres]
  );

  const getGenreNames = (genreIds: number[]) =>
    genreIds
      .slice(0, 2)
      .map(id => genreMap.get(id))
      .filter(Boolean)
      .join(', ') || '—';

  const columnHelper = createColumnHelper<Movie>();

  const columns = useMemo(
    () => [
      columnHelper.accessor('title', {
        header: 'Título',
        cell: info => (
          <span
            className="font-semibold text-slate-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400 cursor-pointer transition-colors"
            onClick={() => navigate({ to: `/movie/${info.row.original.id}` })}
          >
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor('genreIds', {
        header: 'Gênero',
        enableSorting: false,
        cell: info => (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {getGenreNames(info.getValue())}
          </span>
        ),
      }),
      columnHelper.accessor('releaseDate', {
        header: 'Lançamento',
        cell: info => (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {info.getValue() ? formatDate(info.getValue()) : '—'}
          </span>
        ),
      }),
      columnHelper.accessor('voteAverage', {
        header: 'Nota',
        cell: info => (
          <div className="flex items-center gap-1">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {info.getValue().toFixed(1)}
            </span>
          </div>
        ),
      }),
      columnHelper.display({
        id: 'actions',
        header: '',
        cell: info => (
          <button
            onClick={e => {
              e.stopPropagation();
              removeMovie(info.row.original.id);
            }}
            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
            title="Remover"
          >
            <Trash2 size={14} />
          </button>
        ),
      }),
    ],
    [genreMap]
  );

  const table = useReactTable({
    data: movies,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-dashed">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
          <BookMarked size={22} className="text-slate-400" />
        </div>
        <p className="text-slate-600 dark:text-slate-400 font-semibold mb-1">Sua lista está vazia</p>
        <p className="text-slate-400 dark:text-slate-600 text-sm text-center max-w-xs">
          Adicione filmes clicando no botão "+" nos cards do dashboard.
        </p>
      </div>
    );
  }

  const avgRating = (movies.reduce((s, m) => s + m.voteAverage, 0) / movies.length).toFixed(1);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700">
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider"
                >
                  {header.isPlaceholder ? null : (
                    <button
                      className={`flex items-center gap-1 transition-colors ${
                        header.column.getCanSort()
                          ? 'cursor-pointer hover:text-violet-600 dark:hover:text-violet-400'
                          : 'cursor-default'
                      }`}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getCanSort() && (
                        <>
                          {header.column.getIsSorted() === 'asc'  && <ArrowUp size={12} />}
                          {header.column.getIsSorted() === 'desc' && <ArrowDown size={12} />}
                          {!header.column.getIsSorted()           && <ArrowUpDown size={12} className="opacity-30" />}
                        </>
                      )}
                    </button>
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {table.getRowModel().rows.map(row => (
            <tr
              key={row.id}
              className="bg-white dark:bg-slate-900 hover:bg-violet-50/50 dark:hover:bg-slate-800/40 transition-colors"
            >
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="px-4 py-3">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot className="bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-700">
          <tr>
            <td colSpan={5} className="px-4 py-3 text-xs text-slate-400 dark:text-slate-500">
              <span className="font-semibold text-slate-700 dark:text-slate-300">{movies.length}</span> filme(s)
              {' · '}
              nota média{' '}
              <span className="font-semibold text-amber-500">★ {avgRating}</span>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};
