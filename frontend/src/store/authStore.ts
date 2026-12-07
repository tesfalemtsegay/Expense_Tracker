import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';
import { clearToken, getToken } from '../lib/api';

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  setUser: (user: User | null) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: getToken(),
      setAuth: (user, token) => set({ user, token }),
      setUser: (user) => set({ user }),
      logout: () => {
        clearToken();
        set({ user: null, token: null });
      },
      isAuthenticated: () => Boolean(get().token || getToken()),
    }),
    {
      name: 'expenses-auth',
      partialize: (state) => ({ user: state.user, token: state.token }),
    },
  ),
);
