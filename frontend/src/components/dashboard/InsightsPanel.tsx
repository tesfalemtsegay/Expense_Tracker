import type { CategoryBreakdown, SummaryMetrics } from '../../types';
import { formatCurrency } from '../../lib/utils';
import { Lightbulb, TrendingDown, TrendingUp } from 'lucide-react';

interface Props {
  summary: SummaryMetrics | undefined;
}

function topExpense(breakdown: CategoryBreakdown[] = []) {
  return [...breakdown]
    .filter((item) => item.type === 'EXPENSE')
    .sort((a, b) => b.total - a.total)[0];
}

export function InsightsPanel({ summary }: Props) {
  const income = summary?.totalIncome ?? 0;
  const expenses = summary?.totalExpenses ?? 0;
  const top = topExpense(summary?.categoryBreakdown);
  const burnShare =
    income > 0 ? Math.round((expenses / income) * 100) : expenses > 0 ? 100 : 0;

  const tips = [
    {
      icon: TrendingUp,
      title: 'Cash position',
      body:
        summary == null
          ? 'Loading insights…'
          : summary.balance >= 0
            ? `You are ${formatCurrency(summary.balance)} ahead this period.`
            : `Spending exceeds income by ${formatCurrency(Math.abs(summary.balance))}.`,
      tone: summary && summary.balance >= 0 ? 'text-emerald-300' : 'text-rose-300',
    },
    {
      icon: TrendingDown,
      title: 'Burn vs income',
      body:
        income === 0 && expenses === 0
          ? 'Add income and expenses to measure burn rate.'
          : `Expenses use about ${burnShare}% of income.`,
      tone: burnShare > 80 ? 'text-amber-300' : 'text-sky-300',
    },
    {
      icon: Lightbulb,
      title: 'Focus category',
      body: top
        ? `${top.categoryName} leads spending at ${formatCurrency(top.total)} (${top.count} txn${top.count === 1 ? '' : 's'}).`
        : 'No expense categories yet — create one and log a purchase.',
      tone: 'text-teal-300',
    },
  ];

  return (
    <section className="panel p-4 sm:p-5">
      <div className="panel-header">
        <h2 className="panel-title">Key Insights</h2>
        <p className="panel-subtitle">Quick signals from this period’s activity</p>
      </div>
      <ul className="space-y-3">
        {tips.map(({ icon: Icon, title, body, tone }) => (
          <li
            key={title}
            className="flex gap-3 rounded-xl border border-line bg-panel-2/80 p-3.5"
          >
            <span className={`mt-0.5 shrink-0 rounded-lg bg-surface-2 p-2 ${tone}`}>
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">{title}</p>
              <p className="mt-0.5 break-words text-sm text-ink-soft">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
