import React from 'react';
import { Plus } from 'lucide-react';

const VIEW_TITLES = {
  dashboard: 'Dashboard',
  transactions: 'Transactions',
  budgets: 'Budgets & Goals',
  analytics: 'Analytics',
  insights: 'Smart Insights',
  splitbill: 'Split Bill'
};

export default function Header({ activeView, onAddExpense }) {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '18px 32px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-card)'
      }}
    >
      <div>
        <h1 style={{ fontSize: 20, fontWeight: 700 }}>{VIEW_TITLES[activeView]}</h1>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          Track. Understand. Save smarter.
        </p>
      </div>
      <button className="btn-primary" onClick={onAddExpense}>
        <Plus size={16} /> Add Expense
      </button>
    </header>
  );
}