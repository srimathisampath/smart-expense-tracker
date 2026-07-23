import React from 'react';
import { useExpenses } from '../context/ExpenseContext';
import { formatCurrency, formatDate, CATEGORY_ICONS } from '../utils/formatters';

export const BudgetsGoalsView = () => {
  const { budgets, updateBudget, savingsGoals, depositToGoal, deleteSavingsGoal, setIsGoalModalOpen, getFinancialSummary } = useExpenses();
  const summary = getFinancialSummary();

  const handleEditBudget = (cat, currentLimit) => {
    const val = prompt(`Set new monthly budget limit for ${cat} (₹):`, currentLimit);
    if (val !== null) {
      updateBudget(cat, val);
    }
  };

  const handleDeposit = (id) => {
    const val = prompt('Enter deposit amount towards goal (₹):', '500');
    if (val) {
      depositToGoal(id, val);
    }
  };

  return (
    <div className="view-section active">
      <div className="dashboard-grid">
        {/* Budgets Column */}
        <div className="glass-card">
          <h3>Category Monthly Limits</h3>
          <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>Set target budget caps to prevent overspending.</p>

          {Object.keys(budgets).map(cat => {
            const limit = budgets[cat] || 0;
            const spent = summary.categoryTotals[cat] || 0;
            const pct = limit > 0 ? Math.min(100, Math.round((spent / limit) * 100)) : 0;

            let statusClass = 'safe';
            if (pct > 100) statusClass = 'danger';
            else if (pct > 80) statusClass = 'warning';

            return (
              <div key={cat} className="budget-item">
                <div className="budget-header">
                  <div>
                    <span style={{ fontWeight: 600 }}>{CATEGORY_ICONS[cat] || '💡'} {cat}</span>
                    <span className="text-dim" style={{ fontSize: '0.8rem' }}> ({formatCurrency(spent)} spent)</span>
                  </div>
                  <span style={{ fontWeight: 700 }}>{formatCurrency(limit)}</span>
                </div>
                <div className="progress-track">
                  <div className={`progress-fill ${statusClass}`} style={{ width: `${pct}%` }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '4px' }}>
                  <span>Pacing: {pct}%</span>
                  <span style={{ cursor: 'pointer', textDecoration: 'underline' }} onClick={() => handleEditBudget(cat, limit)}>Edit Limit</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Savings Goals Column */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3>Savings Goals</h3>
            <button onClick={() => setIsGoalModalOpen(true)} className="btn btn-secondary btn-sm">➕ New Goal</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {savingsGoals.length === 0 ? (
              <div className="text-muted" style={{ textAlign: 'center', padding: '1.5rem' }}>No savings goals set yet!</div>
            ) : (
              savingsGoals.map(g => {
                const pct = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
                return (
                  <div key={g.id} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <h4 style={{ fontSize: '0.95rem' }}>🎯 {g.title}</h4>
                      <span className="text-success" style={{ fontWeight: 700 }}>{pct}%</span>
                    </div>
                    <div className="progress-track" style={{ marginBottom: '0.5rem' }}>
                      <div className="progress-fill safe" style={{ width: `${pct}%` }}></div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      <span>{formatCurrency(g.currentAmount)} of {formatCurrency(g.targetAmount)}</span>
                      <span>Target: {formatDate(g.deadline)}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                      <button onClick={() => handleDeposit(g.id)} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>➕ Deposit</button>
                      <button onClick={() => { if (confirm('Delete goal?')) deleteSavingsGoal(g.id); }} className="btn btn-secondary btn-sm" style={{ padding: '0.2rem 0.5rem' }}>🗑️</button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
