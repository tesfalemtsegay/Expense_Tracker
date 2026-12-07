import { Search, Trash2 } from 'lucide-react';
import {
  useCategories,
  useDeleteTransaction,
  useTransactions,
} from '../../hooks/useFinance';
import { useUiStore } from '../../store/uiStore';
import { formatCurrency, formatDate } from '../../lib/utils';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';

interface Props {
  limit?: number;
  showFilters?: boolean;
}

export function TransactionsTable({ limit, showFilters = true }: Props) {
  const {
    search,
    typeFilter,
    categoryFilter,
    dateRange,
    setSearch,
    setTypeFilter,
    setCategoryFilter,
  } = useUiStore();

  const filters = {
    search,
    type: typeFilter,
    categoryId: categoryFilter,
    startDate: dateRange.startDate,
    endDate: dateRange.endDate,
  };

  const { data: categories = [] } = useCategories();
  const { data: transactions = [], isLoading } = useTransactions(filters);
  const deleteTransaction = useDeleteTransaction();

  const rows = typeof limit === 'number' ? transactions.slice(0, limit) : transactions;

  return (
    <section className="panel min-w-0 overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-line p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <h2 className="panel-title">
            {limit ? 'Recent Transactions' : 'All Transactions'}
          </h2>
          <p className="panel-subtitle">Search, filter, and manage your entries</p>
        </div>
        {showFilters && (
          <div className="grid w-full min-w-0 gap-2 sm:grid-cols-3 md:max-w-2xl">
            <div className="relative min-w-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input
                className="pl-9"
                placeholder="Search…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(e.target.value as '' | 'INCOME' | 'EXPENSE')
              }
            >
              <option value="">All types</option>
              <option value="INCOME">Income</option>
              <option value="EXPENSE">Expense</option>
            </Select>
            <Select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </Select>
          </div>
        )}
      </div>

      <div className="-mx-0 overflow-x-auto overscroll-x-contain">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="bg-surface-2 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-3 font-medium sm:px-5">Title</th>
              <th className="px-3 py-3 font-medium sm:px-5">Category</th>
              <th className="px-3 py-3 font-medium sm:px-5">Date</th>
              <th className="px-3 py-3 font-medium sm:px-5">Type</th>
              <th className="px-3 py-3 font-medium text-right sm:px-5">Amount</th>
              <th className="px-3 py-3 font-medium text-right sm:px-5">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={6} className="px-3 py-10 text-center text-muted sm:px-5">
                  Loading transactions…
                </td>
              </tr>
            )}
            {!isLoading && rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-10 text-center text-muted sm:px-5">
                  No transactions found
                </td>
              </tr>
            )}
            {rows.map((tx) => (
              <tr
                key={tx.id}
                className="border-t border-line transition hover:bg-panel-2/80"
              >
                <td className="max-w-[10rem] truncate px-3 py-3.5 font-medium text-ink sm:max-w-none sm:px-5">
                  {tx.title}
                </td>
                <td className="px-3 py-3.5 text-ink-soft sm:px-5">
                  {tx.category?.name ?? '—'}
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 text-ink-soft sm:px-5">
                  {formatDate(tx.date)}
                </td>
                <td className="px-3 py-3.5 sm:px-5">
                  <span
                    className={
                      tx.type === 'INCOME'
                        ? 'rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/25'
                        : 'rounded-full bg-rose-400/15 px-2.5 py-1 text-xs font-medium text-rose-300 ring-1 ring-rose-400/25'
                    }
                  >
                    {tx.type}
                  </span>
                </td>
                <td
                  className={`whitespace-nowrap px-3 py-3.5 text-right font-semibold sm:px-5 ${
                    tx.type === 'INCOME' ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {tx.type === 'INCOME' ? '+' : '-'}
                  {formatCurrency(tx.amount)}
                </td>
                <td className="px-3 py-3.5 text-right sm:px-5">
                  <Button
                    variant="ghost"
                    className="!p-2 text-rose-300 hover:bg-rose-500/10"
                    aria-label={`Delete ${tx.title}`}
                    disabled={deleteTransaction.isPending}
                    onClick={() => {
                      if (window.confirm(`Delete "${tx.title}"?`)) {
                        deleteTransaction.mutate(tx.id);
                      }
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
