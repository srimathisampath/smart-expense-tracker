import React, { useMemo, useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { formatCurrency, isSameMonth, daysUntil, getCategoryIcon, getCategoryColor } from '../utils/formatters.js';
import { Plus, Trash2 } from 'lucide-react';

export default function BudgetsGoalsView({ onEditGoal }) {
  const { expenses, budgets, setBudget, goals, deleteGoal, allCategories } = useExpenses();
  const [editingBudget, setEditingBudget] = useState(null);
  const [draftLimit, setDraftLimit] = useState('');

  const spentByCategory = useMemo(() => {
    const totals = {};
    expenses.filter((e) => isSameMonth(e.date)).forEach((e) => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
    return totals;
  }, [expenses]);

  // Ensure every category (including custom ones) has a budget entry to render
  const displayBudgets = useMemo(() => {
    return allCategories.map((cat) => {
      const existing = budgets.find((b) => b.category === cat);
      return existing || { category: cat, limit: 500 };
    });
  }, [allCategories, budgets]);

  function saveBudget(category) {
    const limit = Number(draftLimit);
    if (limit > 0) {
      setBudget({ category, limit });
    }
    setEditingBudget(null);
    setDraftLimit('');
  }

  return (
    <div className="view-container">
      <h3 style={{ marginBottom: 14 }}>Monthly Budgets</h3>
      <div className="card-grid">
        {displayBudgets.map((b) => {
          const spent = spentByCategory[b.category] || 0;
          const pct = Math.min(100, Math.round((spent / b.limit) * 100));
          const over = spent > b.limit;
          const Icon = getCategoryIcon(b.category);
          const color = getCategoryColor(b.category);
          return (
            <div className="card" key={b.category}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Icon size={16} color={color} /> {b.category}
                </span>
                {editingBudget === b.category ? (
                  <div style={{ display: 'flex', gap: 4 }}>
                    <input
                      type="number"
                      autoFocus
                      value={draftLimit}
                      onChange={(e) => setDraftLimit(e.target.value)}
                      style={{ width: 80, padding: 4, borderRadius: 6, border: '1px solid var(--border)' }}
                    />
                    <button className="btn-secondary" onClick={() => saveBudget(b.category)}>Save</button>
                  </div>
                ) : (
                  <button
                    className="btn-icon"
                    onClick={() => {
                      setEditingBudget(b.category);
                      setDraftLimit(String(b.limit));
                    }}
                  >
                    Edit
                  </button>
                )}
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${pct}%`,
                    background: over ? 'var(--danger)' : 'var(--success)'
                  }}
                />
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>
                {formatCurrency(spent)} of {formatCurrency(b.limit)}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '28px 0 14px' }}>
        <h3>Savings Goals</h3>
        <button className="btn-primary" onClick={() => onEditGoal(null)}>
          <Plus size={16} /> New Goal
        </button>
      </div>

      <div className="card-grid">
        {goals.map((g) => {
          const pct = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
          const daysLeft = daysUntil(g.deadline);
          return (
            <div className="card" key={g.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontWeight: 600 }}>{g.title}</span>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button className="btn-icon" onClick={() => onEditGoal(g)}>Edit</button>
                  <button className="btn-icon" onClick={() => deleteGoal(g.id)}>
                    <Trash2 size={15} color="var(--danger)" />
                  </button>
                </div>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pct}%`, background: 'var(--accent)' }} />
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>
                {formatCurrency(g.currentAmount)} of {formatCurrency(g.targetAmount)} · {pct}%
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}