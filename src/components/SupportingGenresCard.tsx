import type { GenreData, SupportingGenre } from '../types/genre';
import { findGenreByName } from '../utils/genreHelpers';

interface SupportingGenresCardProps {
  supportingGenres: readonly SupportingGenre[];
  allGenres: readonly GenreData[];
  onSelectGenre: (genreId: string) => void;
}

export function SupportingGenresCard({
  supportingGenres,
  allGenres,
  onSelectGenre,
}: SupportingGenresCardProps) {
  return (
    <section
      aria-labelledby="supporting-genres-heading"
      className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800/90 dark:bg-[#131926]"
    >
      <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800/80">
        <h3
          id="supporting-genres-heading"
          className="text-sm font-semibold text-slate-900 dark:text-slate-50"
        >
          Supporting Genres &amp; Target Markets
        </h3>
        <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
          {supportingGenres.length}{' '}
          {supportingGenres.length === 1 ? 'match' : 'matches'}
        </span>
      </div>

      <div className="mt-1.5 grid grid-cols-1 gap-x-6 md:grid-cols-2">
        {supportingGenres.map((item, index) => {
          const targetGenre = findGenreByName(allGenres, item.genre);
          const total = supportingGenres.length;
          const isLastMobile = index === total - 1;
          const lastRowStartDesktop = total % 2 === 0 ? total - 2 : total - 1;
          const isLastRowDesktop = index >= lastRowStartDesktop;

          return (
            <div
              key={item.genre}
              className={`flex min-h-[36px] items-center justify-between gap-3 py-1.5 ${
                isLastMobile
                  ? 'border-b-0'
                  : 'border-b border-slate-100 dark:border-slate-800/70'
              } ${isLastRowDesktop ? 'md:border-b-0' : 'md:border-b'}`}
            >
              {targetGenre ? (
                <button
                  type="button"
                  onClick={() => onSelectGenre(targetGenre.id)}
                  aria-label={`Switch to ${item.genre} genre`}
                  className="truncate text-left text-xs font-semibold text-slate-900 transition-colors hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:text-slate-100 dark:hover:text-indigo-400 sm:text-[13px]"
                >
                  {item.genre}
                </button>
              ) : (
                <span className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100 sm:text-[13px]">
                  {item.genre}
                </span>
              )}
              <span className="shrink-0 text-right text-xs text-slate-500 dark:text-slate-400">
                {item.market}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
