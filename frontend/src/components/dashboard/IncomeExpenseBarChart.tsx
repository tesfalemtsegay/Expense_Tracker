import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { SummaryMetrics } from '../../types';
import { formatCurrency } from '../../lib/utils';
import { chartTooltipStyle, tickStyle } from './chartTheme';

interface Props {
  summary: SummaryMetrics | undefined;
}

export function IncomeExpenseBarChart({ summary }: Props) {
  const income = summary?.totalIncome ?? 0;
  const expenses = summary?.totalExpenses ?? 0;
  const savings = summary?.netSavings ?? 0;

  const chartData = [
    { name: 'Income', amount: income, fill: '#34d399' },
    { name: 'Expenses', amount: expenses, fill: '#fb7185' },
    {
      name: 'Net',
      amount: Math.abs(savings),
      fill: savings >= 0 ? '#38bdf8' : '#fbbf24',
    },
  ];

  const savingsRate =
    income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;

  return (
    <section className="panel min-w-0 overflow-hidden p-4 sm:p-5">
      <div className="panel-header">
        <h2 className="panel-title">Income vs Expenses</h2>
        <p className="panel-subtitle break-words">
          Savings rate:{' '}
          <span className={savingsRate >= 20 ? 'text-emerald-300' : 'text-amber-300'}>
            {savingsRate}%
          </span>
          {savingsRate >= 20
            ? ' — healthy buffer'
            : income > 0
              ? ' — room to improve'
              : ' — add income to measure'}
        </p>
      </div>
      <div className="h-60 min-w-0 sm:h-72">
        {!summary || (income === 0 && expenses === 0) ? (
          <div className="chart-empty">Add transactions to see this insight</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barCategoryGap="28%" margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#243044" vertical={false} />
              <XAxis dataKey="name" tick={tickStyle} axisLine={false} tickLine={false} />
              <YAxis
                width={44}
                tick={tickStyle}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                formatter={(value) => formatCurrency(Number(value ?? 0))}
                contentStyle={chartTooltipStyle}
              />
              <Bar dataKey="amount" name="Amount" radius={[10, 10, 4, 4]} maxBarSize={72}>
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
