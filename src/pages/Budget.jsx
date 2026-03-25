import { useState } from 'react';
import useBudget from '../hooks/useBudget';
import BudgetCard from '../components/BudgetCard';
import { formatCurrency } from '../utils/currencyFormatter';
import { CategoryPieChart } from '../components/Charts';
import './Budget.css';

// ─── Category Row Sub-component ──────────────────
const CategoryRow = ({ name, amount, total }) => {
  const pct = total > 0 ? ((amount / total) * 100).toFixed(1) : 0;
  return (
    <div className="category-row">
      <div className="category-row__info">
        <span className="category-row__name">{name}</span>
        <span className="category-row__amount">{formatCurrency(amount)}</span>
      </div>
      <div className="category-row__bar">
        <div className="category-row__fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="category-row__pct">{pct}%</span>
    </div>
  );
};

const Budget = () => {
  const {
    monthlyBudget, setBudget, totalExpenses,
    remaining, percentageUsed, status, categoryBreakdown,
  } = useBudget();

  const [budgetInput, setBudgetInput] = useState(monthlyBudget);
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveBudget = () => {
    const value = Number(budgetInput);
    if (value > 0) {
      setBudget(value);
      setIsEditing(false);
    }
  };

  // Pie data
  const pieData = Object.entries(categoryBreakdown).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="budget-page" id="budget-page">
      <div className="page-header">
        <h1 className="page-header__title">Budget</h1>
        <p className="page-header__subtitle">Set and track your monthly spending limit</p>
      </div>

      {/* ─── Set Budget ──────────────────────── */}
      <div className="budget-setter">
        <h3 className="budget-setter__label">Monthly Budget</h3>
        {isEditing ? (
          <div className="budget-setter__edit">
            <input
              type="number"
              className="form-input budget-setter__input"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              min="0"
              step="1000"
              id="budget-input"
              autoFocus
            />
            <button className="btn btn--primary" onClick={handleSaveBudget} id="save-budget">
              Save
            </button>
            <button className="btn btn--secondary" onClick={() => { setIsEditing(false); setBudgetInput(monthlyBudget); }}>
              Cancel
            </button>
          </div>
        ) : (
          <div className="budget-setter__view">
            <span className="budget-setter__amount">{formatCurrency(monthlyBudget)}</span>
            <button className="btn btn--secondary" onClick={() => setIsEditing(true)} id="edit-budget">
              ✏️ Edit
            </button>
          </div>
        )}
      </div>

      {/* ─── Budget Card ─────────────────────── */}
      <BudgetCard
        monthlyBudget={monthlyBudget}
        totalExpenses={totalExpenses}
        remaining={remaining}
        percentageUsed={percentageUsed}
        status={status}
      />

      {/* ─── Category Breakdown ──────────────── */}
      <div className="budget-categories">
        <div className="budget-categories__list">
          <h3 className="budget-categories__title">Category Breakdown</h3>
          {Object.keys(categoryBreakdown).length === 0 ? (
            <p className="empty-text">No expenses this month</p>
          ) : (
            Object.entries(categoryBreakdown)
              .sort((a, b) => b[1] - a[1])
              .map(([name, amount]) => (
                <CategoryRow key={name} name={name} amount={amount} total={totalExpenses} />
              ))
          )}
        </div>
        <CategoryPieChart data={pieData} title="This Month's Spending" />
      </div>
    </div>
  );
};

export default Budget;
