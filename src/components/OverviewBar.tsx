import type { GenreData } from '../types/genre';

interface OverviewBarProps {
  genre: GenreData;
}

export function OverviewBar({ genre }: OverviewBarProps) {
  return (
    <section
      aria-label="Genre overview"
      className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
    >
      <div className="flex min-w-0 items-center gap-2">
        <h2 className="truncate text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
          {genre.name}
        </h2>
        {genre.starter && (
          <span className="shrink-0 rounded bg-amber-500/12 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
            Starter
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:flex sm:shrink-0 sm:items-stretch sm:gap-2.5">
        <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 dark:border-slate-800/90 dark:bg-[#131926] sm:min-w-[148px]">
          <p className="text-[11px] font-medium leading-tight text-slate-500 dark:text-slate-400">
            Release Date
          </p>
          <p className="mt-0.5 truncate font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {genre.releaseDate}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 dark:border-slate-800/90 dark:bg-[#131926] sm:min-w-[180px]">
          <p className="text-[11px] font-medium leading-tight text-slate-500 dark:text-slate-400">
            Target Market
          </p>
          <p className="mt-0.5 truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
            {genre.targetMarket}
          </p>
        </div>
      </div>
    </section>
  );
}
