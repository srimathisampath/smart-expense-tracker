import { CATEGORY_COLORS } from '../data/mockData.js';

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export function formatMonthLabel(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
}

export function getCategoryColor(category) {
  return CATEGORY_COLORS[category] || '#6b7280';
}

export function isSameMonth(dateStr, referenceDate = new Date()) {
  const d = new Date(dateStr);
  return (
    d.getMonth() === referenceDate.getMonth() &&
    d.getFullYear() === referenceDate.getFullYear()
  );
}

export function daysUntil(dateStr) {
  const diff = new Date(dateStr) - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}