import { isSameMonth } from './formatters.js';

// Groups this month's expenses by category and returns totals
function getCategoryTotals(expenses, referenceDate = new Date()) {
  const totals = {};
  expenses
    .filter((e) => isSameMonth(e.date, referenceDate))
    .forEach((e) => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
  return totals;
}

function getPreviousMonthDate() {
  const d = new Date();
  d.setMonth(d.getMonth() - 1);
  return d;
}

export function generateInsights(expenses, budgets) {
  const insights = [];
  const currentTotals = getCategoryTotals(expenses);
  const prevTotals = getCategoryTotals(expenses, getPreviousMonthDate());

  // 1. Budget overspend warnings
  budgets.forEach((b) => {
    const spent = currentTotals[b.category] || 0;
    if (spent > b.limit) {
      insights.push({
        type: 'warning',
        title: `Over budget on ${b.category}`,
        message: `You've spent ${Math.round(
          ((spent - b.limit) / b.limit) * 100
        )}% more than your ${b.category} budget this month.`
      });
    } else if (spent > b.limit * 0.85) {
      insights.push({
        type: 'caution',
        title: `${b.category} budget almost used up`,
        message: `You're close to your ${b.category} limit for this month. Slow down to stay on track.`
      });
    }
  });

  // 2. Month-over-month category increase
  Object.keys(currentTotals).forEach((cat) => {
    const prev = prevTotals[cat] || 0;
    const curr = currentTotals[cat];
    if (prev > 0 && curr > prev * 1.3) {
      const pct = Math.round(((curr - prev) / prev) * 100);
      insights.push({
        type: 'trend',
        title: `${cat} spending jumped ${pct}%`,
        message: `You spent noticeably more on ${cat} this month compared to last month.`
      });
    }
  });

  // 3. Top spending category suggestion
  const sorted = Object.entries(currentTotals).sort((a, b) => b[1] - a[1]);
  if (sorted.length > 0) {
    const [topCategory, topAmount] = sorted[0];
    insights.push({
      type: 'info',
      title: `${topCategory} is your biggest expense`,
      message: `You've spent the most on ${topCategory} this month. Consider setting a stricter budget if this is unplanned.`
    });
  }

  // 4. Positive reinforcement if under all budgets
  const allUnderBudget = budgets.every((b) => (currentTotals[b.category] || 0) <= b.limit);
  if (allUnderBudget && budgets.length > 0) {
    insights.push({
      type: 'success',
      title: 'Great budgeting this month!',
      message: 'You are within budget across every category. Keep it up.'
    });
  }

  return insights;
}

export function getMonthlyTrend(expenses, months = 6) {
  const result = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const total = expenses
      .filter((e) => isSameMonth(e.date, d))
      .reduce((sum, e) => sum + e.amount, 0);
    result.push({
      month: d.toLocaleDateString('en-IN', { month: 'short' }),
      total
    });
  }
  return result;
}

export function getCategoryBreakdown(expenses, referenceDate = new Date()) {
  const totals = getCategoryTotals(expenses, referenceDate);
  return Object.entries(totals).map(([category, amount]) => ({ category, amount }));
}