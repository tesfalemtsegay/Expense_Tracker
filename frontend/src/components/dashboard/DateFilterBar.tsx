import { CalendarRange } from 'lucide-react';
import { useUiStore } from '../../store/uiStore';
import { cn, formatDate, getPeriodLabel, type DatePreset } from '../../lib/utils';
import { Input } from '../ui/Input';
import type { TransactionType } from '../../types';

const presets: { id: DatePreset; label: string }[] = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'custom', label: 'Custom' },
  { id: 'all', label: 'All time' },
];

const typeOptions: { id: TransactionType | ''; label: string }[] = [
  { id: '', label: 'All' },
  { id: 'INCOME', label: 'Income' },
  { id: 'EXPENSE', label: 'Expenses' },
];

export function DateFilterBar() {
  const {
    datePreset,
    customStartDate,
    customEndDate,
    dateRange,
    typeFilter,
    setDatePreset,
    setCustomDateRange,
    setTypeFilter,
  } = useUiStore();

  const rangeLabel =
    datePreset === 'all'
      ? 'Showing all transactions'
      : dateRange.startDate && dateRange.endDate
        ? `${formatDate(dateRange.startDate)} – ${formatDate(dateRange.endDate)}`
        : getPeriodLabel(datePreset);

  return (
    <section className="panel p-3 sm:p-4 md:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span className="shrink-0 rounded-xl bg-brand-600/20 p-2.5 text-teal-300 ring-1 ring-brand-500/30">
            <CalendarRange className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-base font-semibold text-ink md:text-lg">
              Period & type filter
            </h2>
            <p className="break-words text-sm text-muted">{rangeLabel}</p>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setDatePreset(preset.id)}
                className={cn(
                  'rounded-lg px-2.5 py-1.5 text-xs font-medium transition ring-1 sm:px-3 sm:text-sm',
                  datePreset === preset.id
                    ? 'bg-brand-600/25 text-teal-200 ring-brand-500/50'
                    : 'bg-panel-2 text-ink-soft ring-line hover:bg-surface-2 hover:text-ink',
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {typeOptions.map((option) => (
              <button
                key={option.label}
                type="button"
                onClick={() => setTypeFilter(option.id)}
                className={cn(
                  'rounded-lg px-2.5 py-1.5 text-xs font-medium transition ring-1 sm:px-3 sm:text-sm',
                  typeFilter === option.id
                    ? option.id === 'INCOME'
                      ? 'bg-emerald-500/20 text-emerald-200 ring-emerald-400/40'
                      : option.id === 'EXPENSE'
                        ? 'bg-rose-500/20 text-rose-200 ring-rose-400/40'
                        : 'bg-sky-500/20 text-sky-200 ring-sky-400/40'
                    : 'bg-panel-2 text-ink-soft ring-line hover:bg-surface-2 hover:text-ink',
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {datePreset === 'custom' && (
        <div className="mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-2 md:max-w-xl">
          <Input
            label="From"
            type="date"
            value={customStartDate}
            max={customEndDate}
            onChange={(e) => setCustomDateRange(e.target.value, customEndDate)}
          />
          <Input
            label="To"
            type="date"
            value={customEndDate}
            min={customStartDate}
            onChange={(e) => setCustomDateRange(customStartDate, e.target.value)}
          />
        </div>
      )}
    </section>
  );
}
