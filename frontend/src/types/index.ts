export type TransactionType = 'INCOME' | 'EXPENSE';

export interface User {
  id: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  type: TransactionType;
  categoryId: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  category?: Pick<Category, 'id' | 'name' | 'type'>;
}

export interface CategoryBreakdown {
  categoryId: string;
  categoryName: string;
  type: TransactionType;
  total: number;
  count: number;
}

export interface SpendingTrendPoint {
  date: string;
  income: number;
  expenses: number;
}

export interface SummaryMetrics {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  netSavings: number;
  categoryBreakdown: CategoryBreakdown[];
  spendingTrend: SpendingTrendPoint[];
}

export interface CreateTransactionInput {
  title: string;
  amount: number;
  date: string;
  type: TransactionType;
  categoryId: string;
}

export interface CreateCategoryInput {
  name: string;
  type: TransactionType;
}
