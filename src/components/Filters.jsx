import { useState } from 'react';
import { CATEGORIES } from '../context/FinanceContext';
import './Filters.css';

const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Newest First' },
  { value: 'date-asc', label: 'Oldest First' },
  { value: 'amount-desc', label: 'Highest Amount' },
  { value: 'amount-asc', label: 'Lowest Amount' },
  { value: 'category-asc', label: 'Category A-Z' },
  { value: 'category-desc', label: 'Category Z-A' },
];

const SelectField = ({ label, value, onChange, options, id }) => (
  <div className="filter-field">
    <label className="filter-field__label" htmlFor={id}>{label}</label>
    <select
      className="filter-field__select"
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  </div>
);

const DateField = ({ label, value, onChange, id }) => (
  <div className="filter-field">
    <label className="filter-field__label" htmlFor={id}>{label}</label>
    <input
      type="date"
      className="filter-field__input"
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

const Filters = ({ filters, onFilterChange, sortBy, onSortChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    ...CATEGORIES.map((c) => ({ value: c, label: c })),
  ];

  const typeOptions = [
    { value: '', label: 'All Types' },
    { value: 'income', label: 'Income' },
    { value: 'expense', label: 'Expense' },
  ];

  const handleReset = () => {
    onFilterChange({ category: '', type: '', dateFrom: '', dateTo: '' });
    onSortChange('date-desc');
  };

  const hasActiveFilters = filters.category || filters.type || filters.dateFrom || filters.dateTo;

  return (
    <div className="filters" id="filters">
      <div className="filters__header">
        <button
          className={`filters__toggle ${isOpen ? 'filters__toggle--active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          id="filter-toggle"
        >
          🔽 Filters
          {hasActiveFilters && <span className="filters__badge">Active</span>}
        </button>

        <div className="filters__sort">
          <SelectField
            label=""
            value={sortBy}
            onChange={onSortChange}
            options={SORT_OPTIONS}
            id="sort-select"
          />
        </div>
      </div>

      {isOpen && (
        <div className="filters__panel">
          <SelectField
            label="Category"
            value={filters.category}
            onChange={(v) => onFilterChange({ ...filters, category: v })}
            options={categoryOptions}
            id="filter-category"
          />

          <SelectField
            label="Type"
            value={filters.type}
            onChange={(v) => onFilterChange({ ...filters, type: v })}
            options={typeOptions}
            id="filter-type"
          />

          <DateField
            label="From"
            value={filters.dateFrom}
            onChange={(v) => onFilterChange({ ...filters, dateFrom: v })}
            id="filter-date-from"
          />

          <DateField
            label="To"
            value={filters.dateTo}
            onChange={(v) => onFilterChange({ ...filters, dateTo: v })}
            id="filter-date-to"
          />

          {hasActiveFilters && (
            <button className="filters__reset" onClick={handleReset}>
              ✕ Reset
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Filters;
