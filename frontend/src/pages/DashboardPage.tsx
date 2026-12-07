import {
  ArrowDownRight,
  ArrowUpRight,
  PiggyBank,
  Wallet,
} from 'lucide-react';
import { useSummary } from '../hooks/useFinance';
import { useUiStore } from '../store/uiStore';
import { getPeriodLabel } from '../lib/utils';
import { KpiCard } from '../components/dashboard/KpiCard';
import { DateFilterBar } from '../components/dashboard/DateFilterBar';
import { SpendingTrendChart } from '../components/dashboard/SpendingTrendChart';
import { CategoryPieChart } from '../components/dashboard/CategoryPieChart';
import { CategoryBarChart } from '../components/dashboard/CategoryBarChart';
import { IncomeExpenseBarChart } from '../components/dashboard/IncomeExpenseBarChart';
import { InsightsPanel } from '../components/dashboard/InsightsPanel';
import { TransactionsTable } from '../components/transactions/TransactionsTable';

export function DashboardPage() {
  const dateRange = useUiStore((state) => state.dateRange);
  const datePreset = useUiStore((state) => state.datePreset);
  const typeFilter = useUiStore((state) => state.typeFilter);
  const period = getPeriodLabel(datePreset);

  const { data: summary, isLoading } = useSummary({
    startDate: dateRange.startDate,
    endDate: dateRange.endDate,
    type: typeFilter,
  });

  const incomeLabel =
    typeFilter === 'EXPENSE' ? 'Income (hidden)' : `Income · ${period}`;
  const expenseLabel =
    typeFilter === 'INCOME' ? 'Expenses (hidden)' : `Expenses · ${period}`;

  return (
    <div className="min-w-0 space-y-6">
      <DateFilterBar />

      <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Total Balance"
          value={summary?.balance ?? 0}
          subtitle={isLoading ? 'Loading…' : period}
          icon={Wallet}
          tone="brand"
        />
        <KpiCard
          title={incomeLabel}
          value={summary?.totalIncome ?? 0}
          subtitle={period}
          icon={ArrowUpRight}
          tone="positive"
        />
        <KpiCard
          title={expenseLabel}
          value={summary?.totalExpenses ?? 0}
          subtitle={period}
          icon={ArrowDownRight}
          tone="negative"
        />
        <KpiCard
          title="Net Savings"
          value={summary?.netSavings ?? 0}
          subtitle={period}
          icon={PiggyBank}
          tone="neutral"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <SpendingTrendChart data={summary?.spendingTrend ?? []} />
        </div>
        <div className="xl:col-span-2">
          <InsightsPanel summary={summary} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <CategoryPieChart
          data={summary?.categoryBreakdown ?? []}
          focusType={typeFilter || 'EXPENSE'}
        />
        <CategoryBarChart
          data={summary?.categoryBreakdown ?? []}
          focusType={typeFilter || 'EXPENSE'}
        />
        <IncomeExpenseBarChart summary={summary} />
      </div>

      <TransactionsTable limit={8} />
    </div>
  );
}
