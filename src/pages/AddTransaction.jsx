import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import useTransactions from '../hooks/useTransactions';
import { CATEGORIES } from '../context/FinanceContext';
import { format } from 'date-fns';
import './AddTransaction.css';

// ─── Validation Schema ──────────────────────────
const schema = yup.object().shape({
  title: yup.string().required('Title is required').min(2, 'At least 2 characters'),
  amount: yup
    .number()
    .typeError('Amount must be a number')
    .required('Amount is required')
    .positive('Must be positive'),
  category: yup.string().required('Select a category'),
  type: yup.string().oneOf(['income', 'expense']).required('Select type'),
  date: yup.string().required('Date is required'),
  notes: yup.string(),
  recurring: yup.boolean(),
});

// ─── Form Field Sub-component ────────────────────
const FormField = ({ label, error, children, htmlFor }) => (
  <div className="form-field">
    <label className="form-field__label" htmlFor={htmlFor}>{label}</label>
    {children}
    {error && <span className="form-field__error">{error}</span>}
  </div>
);

const AddTransaction = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addTransaction, updateTransaction } = useTransactions();

  const editTransaction = location.state?.editTransaction || null;
  const isEdit = Boolean(editTransaction);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      amount: '',
      category: '',
      type: 'expense',
      date: format(new Date(), 'yyyy-MM-dd'),
      notes: '',
      recurring: false,
    },
  });

  // Pre-fill form for edit mode
  useEffect(() => {
    if (editTransaction) {
      reset({
        title: editTransaction.title,
        amount: editTransaction.amount,
        category: editTransaction.category,
        type: editTransaction.type,
        date: editTransaction.date,
        notes: editTransaction.notes || '',
        recurring: editTransaction.recurring || false,
      });
    }
  }, [editTransaction, reset]);

  const onSubmit = (data) => {
    if (isEdit) {
      updateTransaction({ ...editTransaction, ...data });
    } else {
      addTransaction(data);
    }
    navigate('/transactions');
  };

  return (
    <div className="add-transaction-page" id="add-transaction-page">
      <div className="page-header">
        <h1 className="page-header__title">
          {isEdit ? 'Edit Transaction' : 'Add Transaction'}
        </h1>
        <p className="page-header__subtitle">
          {isEdit ? 'Update the transaction details' : 'Record a new income or expense'}
        </p>
      </div>

      <form className="transaction-form" onSubmit={handleSubmit(onSubmit)} id="transaction-form">
        {/* ─── Type Toggle ───────────────────── */}
        <div className="type-toggle">
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <>
                <button
                  type="button"
                  className={`type-toggle__btn ${field.value === 'expense' ? 'type-toggle__btn--active type-toggle__btn--expense' : ''}`}
                  onClick={() => field.onChange('expense')}
                >
                  ↓ Expense
                </button>
                <button
                  type="button"
                  className={`type-toggle__btn ${field.value === 'income' ? 'type-toggle__btn--active type-toggle__btn--income' : ''}`}
                  onClick={() => field.onChange('income')}
                >
                  ↑ Income
                </button>
              </>
            )}
          />
        </div>

        <div className="form-grid">
          {/* ─── Title ──────────────────────── */}
          <FormField label="Title" error={errors.title?.message} htmlFor="field-title">
            <input
              {...register('title')}
              className="form-input"
              id="field-title"
              placeholder="e.g. Grocery shopping"
              autoFocus
            />
          </FormField>

          {/* ─── Amount ─────────────────────── */}
          <FormField label="Amount (₹)" error={errors.amount?.message} htmlFor="field-amount">
            <input
              {...register('amount')}
              className="form-input"
              id="field-amount"
              type="number"
              step="0.01"
              placeholder="0.00"
            />
          </FormField>

          {/* ─── Category ───────────────────── */}
          <FormField label="Category" error={errors.category?.message} htmlFor="field-category">
            <select {...register('category')} className="form-input" id="field-category">
              <option value="">Select category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </FormField>

          {/* ─── Date ───────────────────────── */}
          <FormField label="Date" error={errors.date?.message} htmlFor="field-date">
            <input
              {...register('date')}
              className="form-input"
              id="field-date"
              type="date"
            />
          </FormField>
        </div>

        {/* ─── Notes ──────────────────────────── */}
        <FormField label="Notes (optional)" error={errors.notes?.message} htmlFor="field-notes">
          <textarea
            {...register('notes')}
            className="form-input form-input--textarea"
            id="field-notes"
            rows={3}
            placeholder="Add any additional notes..."
          />
        </FormField>

        {/* ─── Recurring ──────────────────────── */}
        <div className="form-field form-field--checkbox">
          <label className="checkbox-label" htmlFor="field-recurring">
            <input
              {...register('recurring')}
              type="checkbox"
              id="field-recurring"
              className="checkbox-input"
            />
            <span className="checkbox-custom"></span>
            <span>This is a recurring transaction</span>
          </label>
        </div>

        {/* ─── Submit ─────────────────────────── */}
        <div className="form-actions">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => navigate('/transactions')}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn--primary"
            disabled={isSubmitting}
            id="submit-transaction"
          >
            {isSubmitting ? 'Saving...' : isEdit ? 'Update Transaction' : 'Add Transaction'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTransaction;
