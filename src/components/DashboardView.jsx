import React, { useMemo } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { formatCurrency, formatDate, isSameMonth, getCategoryColor } from '../utils/formatters.js';
import { TrendingUp, Wallet, PiggyBank, AlertTriangle } from 'lucide-react';

export default function DashboardView() {
  const { expenses, budgets } = useExpenses();

  const monthExpenses = useMemo(() => expenses.filter((e) => isSameMonth(e.date)), [expenses]);
  const totalSpent = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const remaining = totalBudget - totalSpent;

  const topCategory = useMemo(() => {
    const totals = {};
    monthExpenses.forEach((e) => (totals[e.category] = (totals[e.category] || 0) + e.amount));
    const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    return sorted[0] || ['—', 0];
  }, [monthExpenses]);

  const overBudgetCount = budgets.filter((b) => {
    const spent = monthExpenses
      .filter((e) => e.category === b.category)
      .reduce((s, e) => s + e.amount, 0);
    return spent > b.limit;
  }).length;

  const recent = [...expenses]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  const summaryCards = [
    { label: 'Spent this month', value: formatCurrency(totalSpent), icon: Wallet, color: '#4f6df5' },
    { label: 'Budget remaining', value: formatCurrency(remaining), icon: PiggyBank, color: '#22b07d' },
    { label: 'Top category', value: `${topCategory[0]} (${formatCurrency(topCategory[1])})`, icon: TrendingUp, color: '#f5a524' },
    { label: 'Over budget', value: `${overBudgetCount} categories`, icon: AlertTriangle, color: '#ef4444' }
  ];

  return (
    <div className="view-container">
      <div className="card-grid">
        {summaryCards.map((c) => (
          <div className="card" key={c.label}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  background: `${c.color}22`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <c.icon size={18} color={c.color} />
              </div>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{c.label}</span>
            </div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{c.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 14 }}>Recent Transactions</h3>
        <table className="tx-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((e) => (
              <tr key={e.id}>
                <td>{e.description}</td>
                <td>
                  <span
                    className="pill"
                    style={{ background: `${getCategoryColor(e.category)}22`, color: getCategoryColor(e.category) }}
                  >
                    {e.category}
                  </span>
                </td>
                <td>{formatDate(e.date)}</td>
                <td>{formatCurrency(e.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}