import { ChevronDown } from 'lucide-react';

interface PerfectTopicsAccordionProps {
  topics: readonly string[];
  isOpen: boolean;
  onToggle: () => void;
}

export function PerfectTopicsAccordion({
  topics,
  isOpen,
  onToggle,
}: PerfectTopicsAccordionProps) {
  return (
    <section
      aria-label="Perfect topics"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800/90 dark:bg-[#131926]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="perfect-topics-panel"
        className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-500 dark:hover:bg-slate-800/40"
      >
        <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
          Perfect Topics{' '}
          <span className="font-mono font-semibold tabular-nums text-slate-500 dark:text-slate-400">
            ({topics.length})
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-400 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          id="perfect-topics-panel"
          className="border-t border-slate-100 px-4 py-3.5 dark:border-slate-800/80"
        >
          <ul className="flex flex-wrap gap-1.5" role="list">
            {topics.map((topic) => (
              <li
                key={topic}
                className="rounded-md border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
              >
                {topic}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
