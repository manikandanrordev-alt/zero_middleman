/**
 * utils/money.js — Indian Currency & Integer Paise Formatting Utility.
 *
 * Implements Section 3.3 non-negotiables:
 * - All monetary values stored and transmitted as integer paise.
 * - Presentation formatting done strictly at display edge using Intl.NumberFormat('en-IN').
 * - Zero floating-point drift.
 */

/**
 * Formats integer paise into a human-readable INR rupee string (e.g. 4000 paise -> "₹40.00").
 * @param {number} paise - Amount in integer paise.
 * @param {boolean} hideDecimalsIfWhole - Optional flag to display e.g. "₹40" instead of "₹40.00" if paise is a multiple of 100.
 * @returns {string} Formatted Indian Rupee string.
 */
export function formatPaise(paise, hideDecimalsIfWhole = false) {
  if (typeof paise !== 'number' || isNaN(paise)) return '₹0.00'

  const rupees = paise / 100
  const isWhole = paise % 100 === 0

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: hideDecimalsIfWhole && isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(rupees)
}

/**
 * Converts rupee decimal amount to integer paise safely without floating-point errors.
 * @param {number|string} rupees - Rupee amount.
 * @returns {number} Integer paise.
 */
export function rupeesToPaise(rupees) {
  const num = typeof rupees === 'string' ? parseFloat(rupees) : rupees
  if (isNaN(num)) return 0
  return Math.round(num * 100)
}
