/**
 * Format a number as INR currency
 * @param {number} amount
 * @returns {string}
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Parse a currency string back to number
 * @param {string} str
 * @returns {number}
 */
export const parseCurrency = (str) => {
  return Number(str.replace(/[^0-9.-]+/g, ''));
};
