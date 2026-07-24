import { CATEGORY_COLORS } from '../data/mockData.js';
import {
  Pizza, UtensilsCrossed, ShoppingBasket, Clapperboard, RefreshCw,
  Bus, GraduationCap, ShoppingBag, HeartPulse, Receipt,
  Gamepad2, Plane, Gift, MoreHorizontal
} from 'lucide-react';

export const CATEGORY_ICONS = {
  'Junk Food': Pizza,
  'Outside Food': UtensilsCrossed,
  'Groceries': ShoppingBasket,
  'Movies': Clapperboard,
  'Subscriptions': RefreshCw,
  'Transport': Bus,
  'Education': GraduationCap,
  'Shopping': ShoppingBag,
  'Health': HeartPulse,
  'Bills': Receipt,
  'Gaming': Gamepad2,
  'Travel': Plane,
  'Gifts': Gift,
  'Other': MoreHorizontal
};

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
  return CATEGORY_COLORS[category] || '#9ca3af';
}

export function getCategoryIcon(category) {
  return CATEGORY_ICONS[category] || MoreHorizontal;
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