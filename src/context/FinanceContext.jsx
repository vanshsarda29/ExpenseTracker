import { createContext, useReducer, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

const FinanceContext = createContext(null);

// ─── Constants ───────────────────────────────────────────────
const STORAGE_KEYS = {
  TRANSACTIONS: 'finance_transactions',
  BUDGET: 'finance_monthly_budget',
};

const CATEGORIES = [
  'Food & Dining',
  'Transport',
  'Entertainment',
  'Bills & Utilities',
  'Shopping',
  'Health',
  'Education',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
];

// ─── Helpers ─────────────────────────────────────────────────
const loadFromStorage = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
};

// ─── Reducer ─────────────────────────────────────────────────
const ACTION_TYPES = {
  ADD_TRANSACTION: 'ADD_TRANSACTION',
  DELETE_TRANSACTION: 'DELETE_TRANSACTION',
  UPDATE_TRANSACTION: 'UPDATE_TRANSACTION',
  SET_BUDGET: 'SET_BUDGET',
};

const financeReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.ADD_TRANSACTION:
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    case ACTION_TYPES.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case ACTION_TYPES.UPDATE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };
    case ACTION_TYPES.SET_BUDGET:
      return {
        ...state,
        monthlyBudget: action.payload,
      };
    default:
      return state;
  }
};

// ─── Provider ────────────────────────────────────────────────
const FinanceProvider = ({ children }) => {
  const initialState = {
    transactions: loadFromStorage(STORAGE_KEYS.TRANSACTIONS, []),
    monthlyBudget: loadFromStorage(STORAGE_KEYS.BUDGET, 50000),
  };

  const [state, dispatch] = useReducer(financeReducer, initialState);

  // Persist to localStorage on every state change
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TRANSACTIONS, state.transactions);
  }, [state.transactions]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.BUDGET, state.monthlyBudget);
  }, [state.monthlyBudget]);

  const addTransaction = useCallback((transaction) => {
    const newTransaction = {
      ...transaction,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: ACTION_TYPES.ADD_TRANSACTION, payload: newTransaction });
    return newTransaction;
  }, []);

  const deleteTransaction = useCallback((id) => {
    dispatch({ type: ACTION_TYPES.DELETE_TRANSACTION, payload: id });
  }, []);

  const updateTransaction = useCallback((updatedTransaction) => {
    dispatch({
      type: ACTION_TYPES.UPDATE_TRANSACTION,
      payload: updatedTransaction,
    });
  }, []);

  const setBudget = useCallback((amount) => {
    dispatch({ type: ACTION_TYPES.SET_BUDGET, payload: Number(amount) });
  }, []);

  const value = {
    transactions: state.transactions,
    monthlyBudget: state.monthlyBudget,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    setBudget,
    categories: CATEGORIES,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};

export { FinanceContext, FinanceProvider, CATEGORIES };
export default FinanceContext;
