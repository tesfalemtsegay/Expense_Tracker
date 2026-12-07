import { useState, type FormEvent } from 'react';
import { Plus, Tags } from 'lucide-react';
import { useCategories, useCreateCategory } from '../hooks/useFinance';
import { getErrorMessage } from '../lib/utils';
import type { TransactionType } from '../types';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';

export function CategoriesPage() {
  const { data: categories = [], isLoading } = useCategories();
  const createCategory = useCreateCategory();
  const [name, setName] = useState('');
  const [type, setType] = useState<TransactionType>('EXPENSE');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Name is required');
      return;
    }
    try {
      await createCategory.mutateAsync({ name: name.trim(), type });
      setName('');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create category'));
    }
  };

  return (
    <div className="min-w-0 space-y-6">
      <section className="panel p-4 sm:p-5">
        <div className="mb-4 flex items-center gap-3">
          <span className="shrink-0 rounded-xl bg-brand-600/20 p-2.5 text-teal-300 ring-1 ring-brand-500/30">
            <Tags className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h2 className="panel-title">Categories</h2>
            <p className="panel-subtitle">Organize income and expense buckets</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-3 sm:grid-cols-[1fr_160px_auto]"
        >
          <Input
            placeholder="Category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Select
            value={type}
            onChange={(e) => setType(e.target.value as TransactionType)}
          >
            <option value="EXPENSE">Expense</option>
            <option value="INCOME">Income</option>
          </Select>
          <Button type="submit" disabled={createCategory.isPending} className="w-full sm:w-auto">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </form>
        {error && (
          <p className="mt-3 rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-300 ring-1 ring-rose-400/30">
            {error}
          </p>
        )}
      </section>

      <section className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-surface-2 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Type</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td colSpan={2} className="px-5 py-10 text-center text-muted">
                    Loading categories…
                  </td>
                </tr>
              )}
              {!isLoading && categories.length === 0 && (
                <tr>
                  <td colSpan={2} className="px-5 py-10 text-center text-muted">
                    No categories yet
                  </td>
                </tr>
              )}
              {categories.map((category) => (
                <tr
                  key={category.id}
                  className="border-t border-line hover:bg-panel-2/80"
                >
                  <td className="px-5 py-3.5 font-medium text-ink">
                    {category.name}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={
                        category.type === 'INCOME'
                          ? 'rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/25'
                          : 'rounded-full bg-rose-400/15 px-2.5 py-1 text-xs font-medium text-rose-300 ring-1 ring-rose-400/25'
                      }
                    >
                      {category.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
