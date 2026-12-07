import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { CategoryBreakdown, TransactionType } from '../../types';
import { formatCurrency } from '../../lib/utils';
import { CHART_COLORS, chartTooltipStyle } from './chartTheme';

interface Props {
  data: CategoryBreakdown[];
  focusType?: TransactionType | '';
}

export function CategoryPieChart({ data, focusType = 'EXPENSE' }: Props) {
  const type = focusType || 'EXPENSE';
  const slices = data
    .filter((item) => item.type === type)
    .map((item) => ({
      name: item.categoryName,
      value: item.total,
    }))
    .sort((a, b) => b.value - a.value);

  const total = slices.reduce((sum, item) => sum + item.value, 0);
  const top = slices[0];
  const title = type === 'INCOME' ? 'Income Mix' : 'Expense Mix';

  return (
    <section className="panel min-w-0 overflow-hidden p-4 sm:p-5">
      <div className="panel-header">
        <h2 className="panel-title">{title}</h2>
        <p className="panel-subtitle break-words">
          {top
            ? `Largest share: ${top.name} (${total ? Math.round((top.value / total) * 100) : 0}%)`
            : `Distribution by ${type === 'INCOME' ? 'income' : 'expense'} category`}
        </p>
      </div>
      <div className="h-60 min-w-0 overflow-hidden sm:h-72">
        {slices.length === 0 ? (
          <div className="chart-empty">No {type.toLowerCase()} data for this period</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={slices}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                outerRadius="55%"
                innerRadius={0}
                paddingAngle={2}
                labelLine={false}
              >
                {slices.map((item, index) => (
                  <Cell
                    key={item.name}
                    fill={CHART_COLORS[index % CHART_COLORS.length]}
                    stroke="#151f30"
                    strokeWidth={2}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => formatCurrency(Number(value ?? 0))}
                contentStyle={chartTooltipStyle}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                wrapperStyle={{ color: '#94a3b8', fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
