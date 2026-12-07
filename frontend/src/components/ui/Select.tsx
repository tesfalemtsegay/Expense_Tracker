import type { SelectHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export function Select({ label, error, className, children, id, ...props }: SelectProps) {
  const selectId = id || props.name;
  return (
    <label className="block space-y-1.5">
      {label && (
        <span className="text-sm font-medium text-ink-soft">{label}</span>
      )}
      <select
        id={selectId}
        className={cn(
          'w-full min-w-0 max-w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25',
          error && 'border-rose-400',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-xs text-rose-300">{error}</span>}
    </label>
  );
}
