import type { PropsWithChildren } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
}

export function Modal({
  open,
  title,
  onClose,
  children,
}: PropsWithChildren<ModalProps>) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="Close modal backdrop"
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-[3px]"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-line bg-panel p-4 shadow-2xl shadow-black/50 animate-[fadeIn_0.2s_ease] sm:rounded-2xl sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3 sm:mb-5 sm:gap-4">
          <h2 className="min-w-0 font-display text-lg font-semibold text-ink sm:text-xl">{title}</h2>
          <Button variant="ghost" className="!p-2 shrink-0" onClick={onClose} aria-label="Close">
            <X className="h-4 w-4" />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}
