import { api } from '../lib/api';
import type {
  Category,
  CreateCategoryInput,
  CreateTransactionInput,
  SummaryMetrics,
  Transaction,
  TransactionType,
} from '../types';

export interface TransactionFilters {
  search?: string;
  type?: TransactionType | '';
  categoryId?: string;
  startDate?: string;
  endDate?: string;
}

export const categoriesApi = {
  async list() {
    const { data } = await api.get<Category[]>('/categories');
    return data;
  },

  async create(input: CreateCategoryInput) {
    const { data } = await api.post<Category>('/categories', input);
    return data;
  },

  async remove(id: string) {
    const { data } = await api.delete<Category>(`/categories/${id}`);
    return data;
  },
};

export const transactionsApi = {
  async list(filters: TransactionFilters = {}) {
    const params = Object.fromEntries(
      Object.entries(filters).filter(([, value]) => value !== undefined && value !== ''),
    );
    const { data } = await api.get<Transaction[]>('/transactions', { params });
    return data;
  },

  async create(input: CreateTransactionInput) {
    const { data } = await api.post<Transaction>('/transactions', input);
    return data;
  },

  async remove(id: string) {
    const { data } = await api.delete<{ id: string }>(`/transactions/${id}`);
    return data;
  },

  async summary(params?: {
    startDate?: string;
    endDate?: string;
    type?: TransactionType | '';
  }) {
    const cleanParams = Object.fromEntries(
      Object.entries(params ?? {}).filter(
        ([, value]) => value !== undefined && value !== '',
      ),
    );
    const { data } = await api.get<SummaryMetrics>('/transactions/summary/metrics', {
      params: cleanParams,
    });
    return data;
  },
};
