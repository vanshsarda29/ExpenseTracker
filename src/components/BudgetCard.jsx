import { formatCurrency } from '../utils/currencyFormatter';
import './BudgetCard.css';

const ProgressBar = ({ percentage, status }) => (
  <div className="progress-bar">
    <div
      className={`progress-bar__fill progress-bar__fill--${status}`}
      style={{ width: `${Math.min(percentage, 100)}%` }}
    />
  </div>
);

const StatItem = ({ label, value, variant }) => (
  <div className="budget-stat">
    <span className="budget-stat__label">{label}</span>
    <span className={`budget-stat__value budget-stat__value--${variant || 'default'}`}>
      {value}
    </span>
  </div>
);

const BudgetCard = ({ monthlyBudget, totalExpenses, remaining, percentageUsed, status }) => {
  return (
    <div className={`budget-card budget-card--${status}`} id="budget-card">
      <div className="budget-card__header">
        <h3 className="budget-card__title">Monthly Budget</h3>
        <span className={`budget-status budget-status--${status}`}>
          {status === 'safe' ? '✅ On Track' : status === 'warning' ? '⚠️ Careful' : '🚨 Over Budget'}
        </span>
      </div>

      <div className="budget-card__amount">
        <span className="budget-card__spent">{formatCurrency(totalExpenses)}</span>
        <span className="budget-card__separator"> / </span>
        <span className="budget-card__total">{formatCurrency(monthlyBudget)}</span>
      </div>

      <ProgressBar percentage={percentageUsed} status={status} />

      <div className="budget-card__stats">
        <StatItem label="Spent" value={formatCurrency(totalExpenses)} variant="danger" />
        <StatItem label="Remaining" value={formatCurrency(Math.max(remaining, 0))} variant={remaining >= 0 ? 'success' : 'danger'} />
        <StatItem label="Used" value={`${percentageUsed.toFixed(1)}%`} variant={status} />
      </div>
    </div>
  );
};

export default BudgetCard;
