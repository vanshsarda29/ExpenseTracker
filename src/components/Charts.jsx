import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  BarChart, Bar,
} from 'recharts';
import './Charts.css';

// ─── Color Palette ───────────────────────────────
const COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e',
  '#f97316', '#eab308', '#22c55e', '#14b8a6',
  '#06b6d4', '#3b82f6', '#a855f7',
];

const CHART_COMMON = {
  stroke: 'rgba(255,255,255,0.06)',
  tick: { fill: '#94a3b8', fontSize: 12 },
};

// ─── Custom Tooltip ──────────────────────────────
const CustomTooltip = ({ active, payload, label, formatter }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      {label && <p className="chart-tooltip__label">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} className="chart-tooltip__value" style={{ color: p.color || p.fill }}>
          {p.name}: {formatter ? formatter(p.value) : `₹${p.value.toLocaleString('en-IN')}`}
        </p>
      ))}
    </div>
  );
};

// ─── Pie Chart ───────────────────────────────────
export const CategoryPieChart = ({ data, title = 'Spending by Category' }) => {
  if (!data || data.length === 0) {
    return <EmptyChart message="No expense data for pie chart" />;
  }

  return (
    <div className="chart-card" id="pie-chart">
      <h3 className="chart-card__title">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
            nameKey="name"
            animationBegin={0}
            animationDuration={800}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '0.78rem', color: '#94a3b8' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

// ─── Line Chart ──────────────────────────────────
export const SpendingLineChart = ({ data, title = 'Monthly Spending Trend' }) => {
  if (!data || data.length === 0) {
    return <EmptyChart message="No data for spending trend" />;
  }

  return (
    <div className="chart-card" id="line-chart">
      <h3 className="chart-card__title">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COMMON.stroke} />
          <XAxis dataKey="month" tick={CHART_COMMON.tick} />
          <YAxis tick={CHART_COMMON.tick} />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#f43f5e"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#f43f5e' }}
            activeDot={{ r: 6 }}
            name="Expenses"
          />
          <Line
            type="monotone"
            dataKey="income"
            stroke="#22c55e"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#22c55e' }}
            activeDot={{ r: 6 }}
            name="Income"
          />
          <Legend
            verticalAlign="top"
            iconType="line"
            wrapperStyle={{ fontSize: '0.78rem', color: '#94a3b8' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// ─── Bar Chart ───────────────────────────────────
export const IncomeExpenseBarChart = ({ data, title = 'Income vs Expense' }) => {
  if (!data || data.length === 0) {
    return <EmptyChart message="No data for comparison chart" />;
  }

  return (
    <div className="chart-card" id="bar-chart">
      <h3 className="chart-card__title">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COMMON.stroke} />
          <XAxis dataKey="month" tick={CHART_COMMON.tick} />
          <YAxis tick={CHART_COMMON.tick} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="income" fill="#22c55e" radius={[6, 6, 0, 0]} name="Income" />
          <Bar dataKey="expenses" fill="#f43f5e" radius={[6, 6, 0, 0]} name="Expenses" />
          <Legend
            verticalAlign="top"
            iconType="square"
            wrapperStyle={{ fontSize: '0.78rem', color: '#94a3b8' }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// ─── Empty State ──────────────────────────────────
const EmptyChart = ({ message }) => (
  <div className="chart-card chart-card--empty">
    <p className="chart-card__empty-text">📊 {message}</p>
  </div>
);

export default { CategoryPieChart, SpendingLineChart, IncomeExpenseBarChart };
