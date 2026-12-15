import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { GenreSelector } from './components/GenreSelector';
import { Header } from './components/Header';
import { OverviewBar } from './components/OverviewBar';
import { PerfectSettingsCard } from './components/PerfectSettingsCard';
import { PerfectTopicsAccordion } from './components/PerfectTopicsAccordion';
import { PrioritySettingsCard } from './components/PrioritySettingsCard';
import { SupportingGenresCard } from './components/SupportingGenresCard';
import { GENRES } from './data/genres';
import { findGenreById } from './utils/genreHelpers';

export default function App() {
  const [selectedGenreId, setSelectedGenreId] = useState<string>(GENRES[0].id);
  const [isDark, setIsDark] = useState<boolean>(true);
  const [isTopicsOpen, setIsTopicsOpen] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const activeGenre = findGenreById(GENRES, selectedGenreId);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-150 dark:bg-[#0B0F17] dark:text-slate-100">
      <Header isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-3 px-3.5 pt-3 pb-2 sm:gap-3.5 sm:px-6 sm:pt-4">
        <GenreSelector
          genres={GENRES}
          selectedGenreId={activeGenre.id}
          onSelectGenre={setSelectedGenreId}
        />

        <OverviewBar genre={activeGenre} />

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-stretch lg:gap-3.5">
          <div className="lg:col-span-7">
            <PerfectSettingsCard settings={activeGenre.perfectSettings} />
          </div>
          <div className="flex flex-col lg:col-span-5">
            <div className="flex-1 [&>section]:h-full">
              <PrioritySettingsCard priorities={activeGenre.priorities} />
            </div>
          </div>
        </div>

        <SupportingGenresCard
          supportingGenres={activeGenre.supportingGenres}
          allGenres={GENRES}
          onSelectGenre={setSelectedGenreId}
        />

        <PerfectTopicsAccordion
          topics={activeGenre.perfectTopics}
          isOpen={isTopicsOpen}
          onToggle={() => setIsTopicsOpen((prev) => !prev)}
        />
      </main>

      <Footer />
    </div>
  );
}
