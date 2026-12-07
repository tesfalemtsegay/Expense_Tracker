import type { InputHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id || props.name;
  return (
    <label className="block space-y-1.5">
      {label && (
        <span className="text-sm font-medium text-ink-soft">{label}</span>
      )}
      <input
        id={inputId}
        className={cn(
          'w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-white/80 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25 caret-white',
          'max-w-full min-w-0',
          '[&:-webkit-autofill]:[-webkit-text-fill-color:white] [&:-webkit-autofill]:[transition:background-color_9999s_ease-in-out_0s]',
          error && 'border-rose-400 focus:border-rose-400 focus:ring-rose-500/20',
          className,
        )}
        {...props}
      />
      {error && <span className="text-xs text-rose-300">{error}</span>}
    </label>
  );
}
