import { useMemo, useState, type FormEvent } from 'react';
import { useUiStore } from '../../store/uiStore';
import { useCategories, useCreateTransaction } from '../../hooks/useFinance';
import { getErrorMessage } from '../../lib/utils';
import type { TransactionType } from '../../types';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';

export function AddTransactionModal() {
  const { addTransactionOpen, setAddTransactionOpen } = useUiStore();
  const { data: categories = [] } = useCategories();
  const createTransaction = useCreateTransaction();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [type, setType] = useState<TransactionType>('EXPENSE');
  const [categoryId, setCategoryId] = useState('');
  const [error, setError] = useState('');

  const filteredCategories = useMemo(
    () => categories.filter((category) => category.type === type),
    [categories, type],
  );

  const reset = () => {
    setTitle('');
    setAmount('');
    setDate(new Date().toISOString().slice(0, 10));
    setType('EXPENSE');
    setCategoryId('');
    setError('');
  };

  const handleClose = () => {
    setAddTransactionOpen(false);
    reset();
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');

    if (!title.trim() || !amount || !categoryId) {
      setError('Please fill in all required fields.');
      return;
    }

    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Amount must be a positive number.');
      return;
    }

    try {
      await createTransaction.mutateAsync({
        title: title.trim(),
        amount: parsedAmount,
        date: new Date(date).toISOString(),
        type,
        categoryId,
      });
      handleClose();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create transaction'));
    }
  };

  return (
    <Modal open={addTransactionOpen} title="Add Transaction" onClose={handleClose}>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          label="Title"
          placeholder="e.g. Grocery run"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Amount"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
          <Input
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Type"
            value={type}
            onChange={(e) => {
              setType(e.target.value as TransactionType);
              setCategoryId('');
            }}
          >
            <option value="EXPENSE">Expense</option>
            <option value="INCOME">Income</option>
          </Select>
          <Select
            label="Category"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            required
          >
            <option value="">Select category</option>
            {filteredCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </div>

        {error && (
          <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-300 ring-1 ring-rose-400/30">
            {error}
          </p>
        )}

        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={handleClose} className="w-full sm:w-auto">
            Cancel
          </Button>
          <Button type="submit" disabled={createTransaction.isPending} className="w-full sm:w-auto">
            {createTransaction.isPending ? 'Saving…' : 'Save Transaction'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
