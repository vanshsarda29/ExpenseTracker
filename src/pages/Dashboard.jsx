import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import useTransactions from '../hooks/useTransactions';
import useBudget from '../hooks/useBudget';
import { formatCurrency } from '../utils/currencyFormatter';
import BudgetCard from '../components/BudgetCard';
import { CategoryPieChart, SpendingLineChart } from '../components/Charts';
import TransactionCard from '../components/TransactionCard';
import { format, parseISO } from 'date-fns';
import './Dashboard.css';

// ─── Metric Card Sub-component ───────────────────
const MetricCard = ({ icon, label, value, variant = 'default' }) => (
  <div className={`metric-card metric-card--${variant}`}>
    <span className="metric-card__icon">{icon}</span>
    <div className="metric-card__info">
      <p className="metric-card__label">{label}</p>
      <h2 className="metric-card__value">{value}</h2>
    </div>
  </div>
);

// ─── Section Header Sub-component ────────────────
const SectionHeader = ({ title, linkTo, linkText }) => (
  <div className="section-header">
    <h2 className="section-header__title">{title}</h2>
    {linkTo && (
      <Link to={linkTo} className="section-header__link">
        {linkText || 'View All'} →
      </Link>
    )}
  </div>
);

const Dashboard = () => {
  const {
    transactions, totalIncome, totalExpenses, netBalance,
    monthlyIncome, monthlyExpenses, topCategory, categoryBreakdown,
    deleteTransaction,
  } = useTransactions();

  const { monthlyBudget, remaining, percentageUsed, status } = useBudget();

  // Pie chart data
  const pieData = useMemo(() =>
    Object.entries(categoryBreakdown).map(([name, value]) => ({ name, value })),
    [categoryBreakdown]
  );

  // Monthly trend data for line chart
  const trendData = useMemo(() => {
    const months = {};
    transactions.forEach((t) => {
      try {
        const monthKey = format(parseISO(t.date), 'MMM yyyy');
        if (!months[monthKey]) months[monthKey] = { month: monthKey, income: 0, expenses: 0 };
        if (t.type === 'income') months[monthKey].income += Number(t.amount);
        else months[monthKey].expenses += Number(t.amount);
      } catch { /* skip invalid dates */ }
    });
    return Object.values(months).reverse().slice(0, 6).reverse();
  }, [transactions]);

  // Recent transactions (last 5)
  const recentTransactions = useMemo(() =>
    [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5),
    [transactions]
  );

  return (
    <div className="dashboard" id="dashboard-page">
      <div className="page-header">
        <h1 className="page-header__title">Dashboard</h1>
        <p className="page-header__subtitle">Your financial overview at a glance</p>
      </div>

      {/* ─── Metric Cards ──────────────────────── */}
      <div className="metrics-grid">
        <MetricCard icon="💰" label="Total Income" value={formatCurrency(totalIncome)} variant="success" />
        <MetricCard icon="💸" label="Total Expenses" value={formatCurrency(totalExpenses)} variant="danger" />
        <MetricCard icon="📊" label="Net Balance" value={formatCurrency(netBalance)} variant={netBalance >= 0 ? 'success' : 'danger'} />
        <MetricCard icon="🏷️" label="Top Category" value={topCategory} variant="accent" />
      </div>

      {/* ─── Budget Overview ───────────────────── */}
      <BudgetCard
        monthlyBudget={monthlyBudget}
        totalExpenses={monthlyExpenses}
        remaining={remaining}
        percentageUsed={percentageUsed}
        status={status}
      />

      {/* ─── Charts Row ────────────────────────── */}
      <div className="charts-grid">
        <CategoryPieChart data={pieData} />
        <SpendingLineChart data={trendData} />
      </div>

      {/* ─── Recent Transactions ───────────────── */}
      <SectionHeader title="Recent Transactions" linkTo="/transactions" linkText="View All" />
      <div className="transactions-list">
        {recentTransactions.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state__text">No transactions yet</p>
            <Link to="/transactions/new" className="btn btn--primary">Add Your First Transaction</Link>
          </div>
        ) : (
          recentTransactions.map((t) => (
            <TransactionCard key={t.id} transaction={t} onDelete={deleteTransaction} />
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
