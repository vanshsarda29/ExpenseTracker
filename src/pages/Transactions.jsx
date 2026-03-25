import { useState, useMemo, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useTransactions from '../hooks/useTransactions';
import TransactionCard from '../components/TransactionCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import { parseISO, isWithinInterval } from 'date-fns';
import './Transactions.css';

const Transactions = () => {
  const navigate = useNavigate();
  const { transactions, deleteTransaction } = useTransactions();

  // ─── Search State ──────────────────────────
  const [searchQuery, setSearchQuery] = useState('');

  // ─── Filter State ──────────────────────────
  const [filters, setFilters] = useState({
    category: '',
    type: '',
    dateFrom: '',
    dateTo: '',
  });

  // ─── Sort State ────────────────────────────
  const [sortBy, setSortBy] = useState('date-desc');

  const handleSearch = useCallback((query) => {
    setSearchQuery(query.toLowerCase());
  }, []);

  // ─── Filtered + Sorted Transactions ────────
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search
    if (searchQuery) {
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(searchQuery) ||
          (t.notes && t.notes.toLowerCase().includes(searchQuery))
      );
    }

    // Filter: category
    if (filters.category) {
      result = result.filter((t) => t.category === filters.category);
    }

    // Filter: type
    if (filters.type) {
      result = result.filter((t) => t.type === filters.type);
    }

    // Filter: date range
    if (filters.dateFrom || filters.dateTo) {
      result = result.filter((t) => {
        try {
          const date = parseISO(t.date);
          const from = filters.dateFrom ? parseISO(filters.dateFrom) : new Date(0);
          const to = filters.dateTo ? parseISO(filters.dateTo) : new Date(9999, 11, 31);
          return isWithinInterval(date, { start: from, end: to });
        } catch {
          return true;
        }
      });
    }

    // Sort
    const [sortField, sortDir] = sortBy.split('-');
    result.sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case 'date':
          comparison = new Date(a.date) - new Date(b.date);
          break;
        case 'amount':
          comparison = Number(a.amount) - Number(b.amount);
          break;
        case 'category':
          comparison = a.category.localeCompare(b.category);
          break;
        default:
          comparison = 0;
      }
      return sortDir === 'desc' ? -comparison : comparison;
    });

    return result;
  }, [transactions, searchQuery, filters, sortBy]);

  const handleEdit = useCallback((transaction) => {
    navigate('/transactions/new', { state: { editTransaction: transaction } });
  }, [navigate]);

  const handleDelete = useCallback((id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  }, [deleteTransaction]);

  return (
    <div className="transactions-page" id="transactions-page">
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Transactions</h1>
          <p className="page-header__subtitle">
            {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Link to="/transactions/new" className="btn btn--primary" id="add-transaction-btn">
          ➕ Add Transaction
        </Link>
      </div>

      {/* ─── Search + Filters ────────────────── */}
      <div className="transactions-page__controls">
        <SearchBar onSearch={handleSearch} />
        <Filters
          filters={filters}
          onFilterChange={setFilters}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      </div>

      {/* ─── Transaction List ────────────────── */}
      <div className="transactions-list">
        {filteredTransactions.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state__text">
              {transactions.length === 0
                ? 'No transactions yet. Start by adding one!'
                : 'No transactions match your search or filters.'
              }
            </p>
            {transactions.length === 0 && (
              <Link to="/transactions/new" className="btn btn--primary">
                Add Your First Transaction
              </Link>
            )}
          </div>
        ) : (
          filteredTransactions.map((t) => (
            <TransactionCard
              key={t.id}
              transaction={t}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Transactions;
