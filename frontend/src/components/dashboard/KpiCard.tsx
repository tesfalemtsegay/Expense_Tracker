import type { LucideIcon } from 'lucide-react';
import { cn, formatCurrency } from '../../lib/utils';

interface KpiCardProps {
  title: string;
  value: number;
  subtitle?: string;
  icon: LucideIcon;
  tone?: 'neutral' | 'positive' | 'negative' | 'brand';
}

const tones = {
  brand: {
    card: 'from-teal-500/25 via-panel to-panel border-teal-400/30',
    icon: 'bg-teal-400/15 text-teal-300 ring-1 ring-teal-400/30',
    value: 'text-teal-100',
  },
  positive: {
    card: 'from-emerald-500/20 via-panel to-panel border-emerald-400/25',
    icon: 'bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30',
    value: 'text-emerald-200',
  },
  negative: {
    card: 'from-rose-500/20 via-panel to-panel border-rose-400/25',
    icon: 'bg-rose-400/15 text-rose-300 ring-1 ring-rose-400/30',
    value: 'text-rose-200',
  },
  neutral: {
    card: 'from-sky-500/20 via-panel to-panel border-sky-400/25',
    icon: 'bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30',
    value: 'text-sky-100',
  },
};

export function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = 'neutral',
}: KpiCardProps) {
  const style = tones[tone];

  return (
    <article
      className={cn(
        'min-w-0 rounded-2xl border bg-gradient-to-br p-4 shadow-lg shadow-black/25 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-5',
        'animate-[riseIn_0.45s_ease]',
        style.card,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-ink-soft">{title}</p>
          <p
            className={cn(
              'mt-2 break-words font-display text-xl font-semibold tracking-tight sm:text-2xl',
              style.value,
            )}
          >
            {formatCurrency(value)}
          </p>
          {subtitle && <p className="mt-1 truncate text-xs text-muted">{subtitle}</p>}
        </div>
        <span className={cn('shrink-0 rounded-xl p-2.5', style.icon)}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </article>
  );
}
