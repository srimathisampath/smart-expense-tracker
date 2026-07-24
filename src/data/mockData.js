export const CATEGORIES = [
  'Junk Food',
  'Outside Food',
  'Groceries',
  'Movies',
  'Subscriptions',
  'Transport',
  'Education',
  'Shopping',
  'Health',
  'Bills',
  'Gaming',
  'Travel',
  'Gifts',
  'Other'
];

export const CATEGORY_COLORS = {
  'Junk Food': '#ef4444',
  'Outside Food': '#f97316',
  'Groceries': '#22b07d',
  'Movies': '#8b5cf6',
  'Subscriptions': '#ec4899',
  'Transport': '#4f6df5',
  'Education': '#0ea5e9',
  'Shopping': '#f5a524',
  'Health': '#14b8a6',
  'Bills': '#6b7280',
  'Gaming': '#a855f7',
  'Travel': '#06b6d4',
  'Gifts': '#f43f5e',
  'Other': '#9ca3af'
};

const today = new Date();
function daysAgo(n) {
  const d = new Date(today);
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

export const initialExpenses = [
  { id: '1', amount: 150, category: 'Junk Food', description: 'Chips and cola', date: daysAgo(1), paymentMethod: 'Cash' },
  { id: '2', amount: 600, category: 'Transport', description: 'Bus pass top-up', date: daysAgo(2), paymentMethod: 'UPI' },
  { id: '3', amount: 1200, category: 'Education', description: 'Course material', date: daysAgo(3), paymentMethod: 'Card' },
  { id: '4', amount: 350, category: 'Movies', description: 'Movie night', date: daysAgo(4), paymentMethod: 'UPI' },
  { id: '5', amount: 899, category: 'Shopping', description: 'New headphones', date: daysAgo(6), paymentMethod: 'Card' },
  { id: '6', amount: 200, category: 'Outside Food', description: 'Restaurant with friends', date: daysAgo(7), paymentMethod: 'Cash' },
  { id: '7', amount: 500, category: 'Bills', description: 'Mobile recharge', date: daysAgo(8), paymentMethod: 'UPI' },
  { id: '8', amount: 450, category: 'Health', description: 'Pharmacy', date: daysAgo(10), paymentMethod: 'Cash' },
  { id: '9', amount: 300, category: 'Outside Food', description: 'Weekend dinner', date: daysAgo(12), paymentMethod: 'UPI' },
  { id: '10', amount: 700, category: 'Transport', description: 'Cab rides', date: daysAgo(15), paymentMethod: 'UPI' },
  { id: '11', amount: 199, category: 'Subscriptions', description: 'Streaming service', date: daysAgo(5), paymentMethod: 'Card' },
  { id: '12', amount: 250, category: 'Gaming', description: 'In-game purchase', date: daysAgo(9), paymentMethod: 'UPI' }
];

export const initialBudgets = [
  { category: 'Junk Food', limit: 1000 },
  { category: 'Outside Food', limit: 2000 },
  { category: 'Groceries', limit: 2500 },
  { category: 'Movies', limit: 800 },
  { category: 'Subscriptions', limit: 1000 },
  { category: 'Transport', limit: 2000 },
  { category: 'Education', limit: 2500 },
  { category: 'Shopping', limit: 1500 },
  { category: 'Health', limit: 1000 },
  { category: 'Bills', limit: 1200 },
  { category: 'Gaming', limit: 800 },
  { category: 'Travel', limit: 1500 },
  { category: 'Gifts', limit: 500 },
  { category: 'Other', limit: 800 }
];

export const initialGoals = [
  {
    id: 'g1',
    title: 'New Laptop',
    targetAmount: 45000,
    currentAmount: 12000,
    deadline: '2026-12-31'
  },
  {
    id: 'g2',
    title: 'Emergency Fund',
    targetAmount: 10000,
    currentAmount: 6500,
    deadline: '2026-10-01'
  }
];