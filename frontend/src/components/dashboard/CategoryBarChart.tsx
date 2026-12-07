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
import type { CategoryBreakdown, TransactionType } from '../../types';
import { formatCurrency } from '../../lib/utils';
import { CHART_COLORS, chartTooltipStyle, tickStyle } from './chartTheme';

interface Props {
  data: CategoryBreakdown[];
  focusType?: TransactionType | '';
}

export function CategoryBarChart({ data, focusType = 'EXPENSE' }: Props) {
  const type = focusType || 'EXPENSE';
  const chartData = data
    .filter((item) => item.type === type)
    .map((item) => ({
      name:
        item.categoryName.length > 12
          ? `${item.categoryName.slice(0, 11)}…`
          : item.categoryName,
      fullName: item.categoryName,
      total: item.total,
      count: item.count,
    }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 8);

  return (
    <section className="panel min-w-0 overflow-hidden p-4 sm:p-5">
      <div className="panel-header">
        <h2 className="panel-title">
          Top {type === 'INCOME' ? 'Income' : 'Spending'} Categories
        </h2>
        <p className="panel-subtitle">
          Ranked by total for the selected period
        </p>
      </div>
      <div className="h-60 min-w-0 sm:h-72">
        {chartData.length === 0 ? (
          <div className="chart-empty">No {type.toLowerCase()} data for this period</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#243044" vertical={false} />
              <XAxis
                dataKey="name"
                tick={tickStyle}
                axisLine={false}
                tickLine={false}
                interval={0}
              />
              <YAxis
                width={44}
                tick={tickStyle}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                contentStyle={chartTooltipStyle}
                formatter={(value, _name, item) => [
                  formatCurrency(Number(value ?? 0)),
                  item?.payload?.fullName ?? 'Total',
                ]}
                labelFormatter={() => 'Category total'}
              />
              <Bar dataKey="total" name="Total" radius={[10, 10, 4, 4]} maxBarSize={48}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={entry.fullName}
                    fill={CHART_COLORS[index % CHART_COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
