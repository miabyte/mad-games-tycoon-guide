import type { PrioritySetting } from '../types/genre';
import { getPriorityBarPercent } from '../utils/genreHelpers';

interface PrioritySettingsCardProps {
  priorities: readonly PrioritySetting[];
}

export function PrioritySettingsCard({
  priorities,
}: PrioritySettingsCardProps) {
  return (
    <section
      aria-labelledby="priority-settings-heading"
      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800/90 dark:bg-[#131926]"
    >
      <div className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800/80">
          <h3
            id="priority-settings-heading"
            className="text-sm font-semibold text-slate-900 dark:text-slate-50"
          >
            Priority Settings
          </h3>
          <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
            0–50% · Total 100%
          </span>
        </div>

        <div className="mt-3.5 flex flex-1 flex-col justify-between gap-3 lg:py-1">
          {priorities.map((priority) => {
            const barWidth = getPriorityBarPercent(priority.value);
            return (
              <div key={priority.name} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-[13px]">
                    {priority.name}
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-slate-900 dark:text-slate-50 sm:text-[13px]">
                    {priority.value}%
                  </span>
                </div>

                <div
                  role="meter"
                  aria-label={`${priority.name} priority: ${priority.value}%`}
                  aria-valuemin={0}
                  aria-valuemax={50}
                  aria-valuenow={priority.value}
                  className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-slate-300/70 dark:bg-slate-700/80"
                  />
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-200 dark:bg-indigo-500"
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-3 flex items-center justify-between font-mono text-[10px] tabular-nums text-slate-400 dark:text-slate-500"
      >
        <span>0%</span>
        <span>25%</span>
        <span>50%</span>
      </div>
    </section>
  );
}
