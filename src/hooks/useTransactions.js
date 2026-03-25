import { useContext, useMemo } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import {
  startOfMonth,
  endOfMonth,
  isWithinInterval,
  parseISO,
} from 'date-fns';

/**
 * Custom hook for transaction operations and computed values.
 * Wraps FinanceContext and adds derived data.
 */
const useTransactions = () => {
  const context = useContext(FinanceContext);

  if (!context) {
    throw new Error('useTransactions must be used within a FinanceProvider');
  }

  const {
    transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    categories,
  } = context;

  // ─── Computed values ─────────────────────────────────────
  const computed = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const totalExpenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const netBalance = totalIncome - totalExpenses;

    // Current month transactions
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const currentMonthTransactions = transactions.filter((t) => {
      try {
        const date = parseISO(t.date);
        return isWithinInterval(date, { start: monthStart, end: monthEnd });
      } catch {
        return false;
      }
    });

    const monthlyIncome = currentMonthTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const monthlyExpenses = currentMonthTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    // Category breakdown (expenses only)
    const categoryBreakdown = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
        return acc;
      }, {});

    // Top spending category
    const topCategory = Object.entries(categoryBreakdown).sort(
      (a, b) => b[1] - a[1]
    )[0];

    return {
      totalIncome,
      totalExpenses,
      netBalance,
      monthlyIncome,
      monthlyExpenses,
      currentMonthTransactions,
      categoryBreakdown,
      topCategory: topCategory ? topCategory[0] : 'N/A',
      topCategoryAmount: topCategory ? topCategory[1] : 0,
    };
  }, [transactions]);

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    categories,
    ...computed,
  };
};

export default useTransactions;
