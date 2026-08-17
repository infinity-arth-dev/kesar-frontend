/**
 * Formats a number or numeric string into Indian Numbering System format with commas.
 * Example: 6000 -> "6,000", 100000 -> "1,00,000"
 */
export const formatAmount = (amount: number | string | null | undefined): string => {
  if (amount === null || amount === undefined || amount === '') return '0';
  const num = typeof amount === 'number' ? amount : parseFloat(String(amount).replace(/,/g, ''));
  if (isNaN(num)) return String(amount);
  return num.toLocaleString('en-IN');
};

/**
 * Formats an amount with the Indian Rupee symbol (₹) and Indian style commas.
 * Example: 6000 -> "₹6,000"
 */
export const formatPrice = (amount: number | string | null | undefined): string => {
  return `₹${formatAmount(amount)}`;
};
