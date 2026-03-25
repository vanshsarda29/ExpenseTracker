import { useMemo } from 'react';
import useTransactions from '../hooks/useTransactions';
import { formatCurrency } from '../utils/currencyFormatter';
import {
  CategoryPieChart,
  SpendingLineChart,
  IncomeExpenseBarChart,
} from '../components/Charts';
import { format, parseISO } from 'date-fns';
import './Analytics.css';

// ─── Stat Card Sub-component ─────────────────────
const StatCard = ({ icon, label, value, variant = 'default' }) => (
  <div className={`stat-card stat-card--${variant}`}>
    <span className="stat-card__icon">{icon}</span>
    <p className="stat-card__label">{label}</p>
    <h3 className="stat-card__value">{value}</h3>
  </div>
);

const Analytics = () => {
  const {
    transactions, totalIncome, totalExpenses, netBalance,
    topCategory, topCategoryAmount, categoryBreakdown,
  } = useTransactions();

  // Pie chart data
  const pieData = useMemo(() =>
    Object.entries(categoryBreakdown).map(([name, value]) => ({ name, value })),
    [categoryBreakdown]
  );

  // Monthly data for line and bar charts
  const monthlyData = useMemo(() => {
    const months = {};
    transactions.forEach((t) => {
      try {
        const monthKey = format(parseISO(t.date), 'MMM yyyy');
        const sortKey = format(parseISO(t.date), 'yyyy-MM');
        if (!months[sortKey]) {
          months[sortKey] = { month: monthKey, sortKey, income: 0, expenses: 0 };
        }
        if (t.type === 'income') months[sortKey].income += Number(t.amount);
        else months[sortKey].expenses += Number(t.amount);
      } catch { /* skip */ }
    });
    return Object.values(months).sort((a, b) => a.sortKey.localeCompare(b.sortKey)).slice(-12);
  }, [transactions]);

  // Avg monthly expense
  const avgMonthlyExpense = useMemo(() => {
    if (monthlyData.length === 0) return 0;
    const total = monthlyData.reduce((sum, m) => sum + m.expenses, 0);
    return total / monthlyData.length;
  }, [monthlyData]);

  return (
    <div className="analytics-page" id="analytics-page">
      <div className="page-header">
        <h1 className="page-header__title">Analytics</h1>
        <p className="page-header__subtitle">Deep insights into your financial patterns</p>
      </div>

      {/* ─── Summary Stats ───────────────────── */}
      <div className="analytics-stats">
        <StatCard icon="💰" label="Total Income" value={formatCurrency(totalIncome)} variant="success" />
        <StatCard icon="💸" label="Total Expenses" value={formatCurrency(totalExpenses)} variant="danger" />
        <StatCard icon="📊" label="Net Balance" value={formatCurrency(netBalance)} variant={netBalance >= 0 ? 'success' : 'danger'} />
        <StatCard icon="🏷️" label="Top Category" value={topCategory} variant="accent" />
        <StatCard icon="📉" label="Avg. Monthly Spend" value={formatCurrency(avgMonthlyExpense)} variant="warning" />
        <StatCard icon="🔢" label="Transactions" value={transactions.length} variant="default" />
      </div>

      {/* ─── Charts ──────────────────────────── */}
      <div className="analytics-charts">
        <CategoryPieChart data={pieData} title="Expense Distribution" />
        <IncomeExpenseBarChart data={monthlyData} title="Monthly Income vs Expense" />
      </div>

      <SpendingLineChart data={monthlyData} title="Income & Expense Trend" />
    </div>
  );
};

export default Analytics;
