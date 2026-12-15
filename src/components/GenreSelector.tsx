import type { GenreData } from '../types/genre';

interface GenreSelectorProps {
  genres: readonly GenreData[];
  selectedGenreId: string;
  onSelectGenre: (genreId: string) => void;
}

export function GenreSelector({
  genres,
  selectedGenreId,
  onSelectGenre,
}: GenreSelectorProps) {
  const splitIndex = Math.ceil(genres.length / 2);
  const mobileRowOne = genres.slice(0, splitIndex);
  const mobileRowTwo = genres.slice(splitIndex);

  const renderGenreButton = (genre: GenreData) => {
    const isSelected = genre.id === selectedGenreId;
    return (
      <button
        key={genre.id}
        type="button"
        aria-pressed={isSelected}
        onClick={() => onSelectGenre(genre.id)}
        className={`inline-flex min-h-[38px] w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 md:min-h-[34px] ${
          isSelected
            ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500 dark:text-white'
            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100/70 hover:text-slate-950 dark:border-slate-800 dark:bg-[#131926] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800/70 dark:hover:text-white'
        }`}
      >
        <span>{genre.name}</span>
        {genre.starter && (
          <span
            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
              isSelected
                ? 'bg-white/20 text-white'
                : 'bg-amber-500/12 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300'
            }`}
          >
            Starter
          </span>
        )}
      </button>
    );
  };

  return (
    <nav aria-label="Main genre selector" className="relative w-full">
      {/* Mobile: 2 compact content-hugging horizontally scrollable rows */}
      <div className="relative -mx-3.5 md:hidden">
        <div className="no-scrollbar flex flex-col gap-1.5 overflow-x-auto px-3.5 pb-0.5">
          <div className="flex w-max items-center gap-1.5 pr-6">
            {mobileRowOne.map(renderGenreButton)}
          </div>
          <div className="flex w-max items-center gap-1.5 pr-6">
            {mobileRowTwo.map(renderGenreButton)}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-slate-50 to-transparent dark:from-[#0B0F17]"
        />
      </div>

      {/* Desktop: All 16 genres visible in 2 compact wrapping rows */}
      <div className="hidden md:flex md:flex-wrap md:gap-1.5">
        {genres.map(renderGenreButton)}
      </div>
    </nav>
  );
}
