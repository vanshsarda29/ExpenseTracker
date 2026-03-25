import { useContext, useMemo } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import {
  startOfMonth,
  endOfMonth,
  isWithinInterval,
  parseISO,
} from 'date-fns';

/**
 * Custom hook for budget operations and computed values.
 */
const useBudget = () => {
  const context = useContext(FinanceContext);

  if (!context) {
    throw new Error('useBudget must be used within a FinanceProvider');
  }

  const { transactions, monthlyBudget, setBudget, categories } = context;

  const budgetData = useMemo(() => {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    // Current month expenses
    const monthlyExpenses = transactions
      .filter((t) => {
        if (t.type !== 'expense') return false;
        try {
          const date = parseISO(t.date);
          return isWithinInterval(date, { start: monthStart, end: monthEnd });
        } catch {
          return false;
        }
      });

    const totalExpenses = monthlyExpenses.reduce(
      (sum, t) => sum + Number(t.amount),
      0
    );

    const remaining = monthlyBudget - totalExpenses;
    const percentageUsed = monthlyBudget > 0
      ? Math.min((totalExpenses / monthlyBudget) * 100, 100)
      : 0;

    // Category-wise breakdown for current month
    const categoryBreakdown = monthlyExpenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});

    // Budget status
    let status = 'safe';
    if (percentageUsed >= 90) status = 'danger';
    else if (percentageUsed >= 70) status = 'warning';

    return {
      totalExpenses,
      remaining,
      percentageUsed: Math.round(percentageUsed * 100) / 100,
      categoryBreakdown,
      status,
      monthlyExpenses,
    };
  }, [transactions, monthlyBudget]);

  return {
    monthlyBudget,
    setBudget,
    categories,
    ...budgetData,
  };
};

export default useBudget;
