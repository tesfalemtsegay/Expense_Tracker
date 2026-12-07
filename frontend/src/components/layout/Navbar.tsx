import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, Menu, Plus, User } from 'lucide-react';
import { useUiStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { authApi } from '../../api/auth';
import { Button } from '../ui/Button';

export function Navbar() {
  const navigate = useNavigate();
  const { toggleSidebar, setAddTransactionOpen } = useUiStore();
  const { user, logout } = useAuthStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    authApi.logout();
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-2 border-b border-line bg-surface-2/80 px-3 backdrop-blur sm:h-16 sm:px-4 md:px-6">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Button variant="ghost" className="!p-2 shrink-0" onClick={toggleSidebar} aria-label="Toggle sidebar">
          <Menu className="h-5 w-5" />
        </Button>
        <div className="min-w-0">
          <h1 className="truncate font-display text-base font-semibold text-ink sm:text-lg md:text-xl">
            Overview
          </h1>
          <p className="hidden text-xs text-muted sm:block">
            Your finances at a glance
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <Button onClick={() => setAddTransactionOpen(true)} className="hidden sm:inline-flex">
          <Plus className="h-4 w-4" />
          Add Transaction
        </Button>
        <Button
          onClick={() => setAddTransactionOpen(true)}
          className="!p-2.5 sm:hidden"
          aria-label="Add transaction"
        >
          <Plus className="h-4 w-4" />
        </Button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex items-center gap-2 rounded-xl border border-line bg-panel px-2.5 py-1.5 text-sm transition hover:border-brand-500/40 hover:bg-panel-2"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600/20 text-teal-300 ring-1 ring-brand-500/30">
              <User className="h-4 w-4" />
            </span>
            <span className="hidden max-w-[140px] truncate font-medium text-ink-soft md:inline">
              {user?.email ?? 'Account'}
            </span>
            <ChevronDown className="h-4 w-4 text-muted" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-line bg-panel py-1 shadow-xl shadow-black/40">
              <div className="border-b border-line px-3 py-2">
                <p className="text-xs text-muted">Signed in as</p>
                <p className="truncate text-sm font-medium text-ink">{user?.email}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-rose-300 hover:bg-rose-500/10"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
