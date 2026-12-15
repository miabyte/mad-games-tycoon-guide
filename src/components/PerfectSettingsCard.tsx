import type { PerfectSetting } from '../types/genre';
import { getSliderPercent, splitSettingPoles } from '../utils/genreHelpers';

interface PerfectSettingsCardProps {
  settings: readonly PerfectSetting[];
}

const TICKS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

export function PerfectSettingsCard({ settings }: PerfectSettingsCardProps) {
  return (
    <section
      aria-labelledby="perfect-settings-heading"
      className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800/90 dark:bg-[#131926]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800/80">
        <h3
          id="perfect-settings-heading"
          className="text-sm font-semibold text-slate-900 dark:text-slate-50"
        >
          Perfect Settings
        </h3>
        <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
          0–10 Slider · Old -5 to +5
        </span>
      </div>

      <div className="mt-3 space-y-3">
        {settings.map((setting) => {
          const percent = getSliderPercent(setting.value);
          const [leftPole, rightPole] = splitSettingPoles(setting.name);

          return (
            <div key={setting.name} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 truncate text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-[13px]">
                  <span
                    className={
                      setting.value < 5
                        ? 'font-semibold text-slate-950 dark:text-white'
                        : ''
                    }
                  >
                    {leftPole}
                  </span>
                  {rightPole && (
                    <>
                      <span className="mx-1 text-slate-400 dark:text-slate-500">
                        &amp;
                      </span>
                      <span
                        className={
                          setting.value > 5
                            ? 'font-semibold text-slate-950 dark:text-white'
                            : ''
                        }
                      >
                        {rightPole}
                      </span>
                    </>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <span
                    title={`Old marking system: ${setting.old}`}
                    className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-medium tabular-nums text-slate-600 dark:bg-slate-800/90 dark:text-slate-300"
                  >
                    {setting.old}
                  </span>
                  <span className="min-w-[2.25rem] text-right font-mono text-xs font-bold tabular-nums text-indigo-600 dark:text-indigo-400 sm:text-[13px]">
                    {setting.value}/10
                  </span>
                </div>
              </div>

              <div
                className="relative px-1.5 py-1"
                role="meter"
                aria-label={`${setting.name}: ${setting.value} out of 10 (old system ${setting.old})`}
                aria-valuemin={0}
                aria-valuemax={10}
                aria-valuenow={setting.value}
              >
                <div className="relative h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-indigo-500/80 transition-all duration-200 dark:bg-indigo-500/85"
                    style={{ width: `${percent}%` }}
                  />

                  <div className="pointer-events-none absolute inset-0 flex items-center justify-between">
                    {TICKS.map((tick) => (
                      <span
                        key={tick}
                        className={`block w-px ${
                          tick === 5
                            ? 'h-3 bg-slate-400/90 dark:bg-slate-500'
                            : tick === 0 || tick === 10
                              ? 'h-2 bg-transparent'
                              : 'h-1.5 bg-slate-300/80 dark:bg-slate-600/80'
                        }`}
                      />
                    ))}
                  </div>

                  <span
                    className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-indigo-600 shadow-xs transition-all duration-200 dark:border-[#131926] dark:bg-indigo-400"
                    style={{ left: `${percent}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="mt-2 flex items-center justify-between px-1.5 font-mono text-[10px] tabular-nums text-slate-400 dark:text-slate-500"
      >
        <span>0 (-5)</span>
        <span>5 (0)</span>
        <span>10 (+5)</span>
      </div>
    </section>
  );
}
