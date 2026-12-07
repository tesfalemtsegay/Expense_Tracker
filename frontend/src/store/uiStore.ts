import { create } from 'zustand';
import type { TransactionType } from '../types';
import {
  getMonthRange,
  resolveDateRange,
  toDateInputValue,
  type DatePreset,
} from '../lib/utils';

interface DateRangeState {
  startDate?: string;
  endDate?: string;
}

interface UiState {
  sidebarOpen: boolean;
  addTransactionOpen: boolean;
  search: string;
  typeFilter: TransactionType | '';
  categoryFilter: string;
  datePreset: DatePreset;
  customStartDate: string;
  customEndDate: string;
  dateRange: DateRangeState;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setAddTransactionOpen: (open: boolean) => void;
  setSearch: (search: string) => void;
  setTypeFilter: (type: TransactionType | '') => void;
  setCategoryFilter: (categoryId: string) => void;
  setDatePreset: (preset: DatePreset) => void;
  setCustomDateRange: (start: string, end: string) => void;
  resetFilters: () => void;
}

const today = toDateInputValue(new Date());
const monthStart = toDateInputValue(getMonthRange().startDate);
const monthRange = getMonthRange();

export const useUiStore = create<UiState>((set) => ({
  // Closed by default so mobile does not open the drawer on first paint.
  // Desktop (lg+) always shows the sidebar via CSS (`lg:translate-x-0`).
  sidebarOpen: false,
  addTransactionOpen: false,
  search: '',
  typeFilter: '',
  categoryFilter: '',
  datePreset: 'monthly',
  customStartDate: monthStart,
  customEndDate: today,
  dateRange: monthRange,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setAddTransactionOpen: (open) => set({ addTransactionOpen: open }),
  setSearch: (search) => set({ search }),
  setTypeFilter: (typeFilter) => set({ typeFilter }),
  setCategoryFilter: (categoryFilter) => set({ categoryFilter }),
  setDatePreset: (datePreset) =>
    set((state) => ({
      datePreset,
      dateRange: resolveDateRange(
        datePreset,
        state.customStartDate,
        state.customEndDate,
      ),
    })),
  setCustomDateRange: (customStartDate, customEndDate) =>
    set({
      datePreset: 'custom',
      customStartDate,
      customEndDate,
      dateRange: resolveDateRange('custom', customStartDate, customEndDate),
    }),
  resetFilters: () =>
    set({
      search: '',
      typeFilter: '',
      categoryFilter: '',
      datePreset: 'monthly',
      customStartDate: monthStart,
      customEndDate: today,
      dateRange: getMonthRange(),
    }),
}));
