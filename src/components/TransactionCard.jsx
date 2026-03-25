import { formatCurrency } from '../utils/currencyFormatter';
import { format, parseISO } from 'date-fns';
import './TransactionCard.css';

const TypeBadge = ({ type }) => (
  <span className={`badge badge--${type}`}>
    {type === 'income' ? '↑ Income' : '↓ Expense'}
  </span>
);

const CategoryTag = ({ category }) => (
  <span className="category-tag">{category}</span>
);

const TransactionCard = ({ transaction, onDelete, onEdit }) => {
  const { id, title, amount, category, type, date, notes, recurring } = transaction;

  const formattedDate = (() => {
    try {
      return format(parseISO(date), 'dd MMM yyyy');
    } catch {
      return date;
    }
  })();

  return (
    <div className={`transaction-card transaction-card--${type}`} id={`transaction-${id}`}>
      <div className="transaction-card__left">
        <div className="transaction-card__icon">
          {type === 'income' ? '💵' : '🛒'}
        </div>
        <div className="transaction-card__info">
          <h3 className="transaction-card__title">
            {title}
            {recurring && <span className="recurring-badge" title="Recurring">🔄</span>}
          </h3>
          <div className="transaction-card__meta">
            <CategoryTag category={category} />
            <span className="transaction-card__date">{formattedDate}</span>
          </div>
          {notes && <p className="transaction-card__notes">{notes}</p>}
        </div>
      </div>

      <div className="transaction-card__right">
        <p className={`transaction-card__amount transaction-card__amount--${type}`}>
          {type === 'income' ? '+' : '-'}{formatCurrency(amount)}
        </p>
        <TypeBadge type={type} />
        <div className="transaction-card__actions">
          <button
            className="btn-icon btn-icon--edit"
            onClick={() => onEdit?.(transaction)}
            title="Edit"
            aria-label="Edit transaction"
          >
            ✏️
          </button>
          <button
            className="btn-icon btn-icon--delete"
            onClick={() => onDelete?.(id)}
            title="Delete"
            aria-label="Delete transaction"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionCard;
