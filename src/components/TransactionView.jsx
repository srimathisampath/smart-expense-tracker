import React, { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext';
import { formatCurrency, formatDate, CATEGORY_ICONS } from '../utils/formatters';

export const TransactionsView = () => {
  const { transactions, deleteTransaction } = useExpenses();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');

  const filteredTxs = transactions.filter(t => {
    const matchesSearch = (t.title && t.title.toLowerCase().includes(search.toLowerCase())) ||
                          (t.notes && t.notes.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = categoryFilter === 'ALL' || t.category === categoryFilter;
    const matchesType = typeFilter === 'ALL' || t.type === typeFilter;
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="view-section active">
      <div className="glass-card">
        {/* Filters */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <input
            type="text"
            className="form-input"
            placeholder="🔍 Search transactions by note or title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: 2, minWidth: '200px' }}
          />

          <select
            className="form-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{ flex: 1, minWidth: '140px' }}
          >
            <option value="ALL">All Categories</option>
            <option value="Food">Food & Dining</option>
            <option value="Rent">Rent & Hostel</option>
            <option value="Books">Books & Printing</option>
            <option value="Transport">Transport</option>
            <option value="Subscriptions">Subscriptions</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Shopping">Shopping</option>
            <option value="Allowance">Allowance & Income</option>
            <option value="Miscellaneous">Miscellaneous</option>
          </select>

          <select
            className="form-select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            style={{ flex: 1, minWidth: '120px' }}
          >
            <option value="ALL">All Types</option>
            <option value="expense">Expenses Only</option>
            <option value="income">Income Only</option>
          </select>
        </div>

        {/* List */}
        <div className="tx-list">
          {filteredTxs.length === 0 ? (
            <div className="text-muted" style={{ textAlign: 'center', padding: '2rem' }}>No matching transactions found.</div>
          ) : (
            filteredTxs.map(t => (
              <div key={t.id} className="tx-item">
                <div className="tx-icon-box">{CATEGORY_ICONS[t.category] || '💡'}</div>
                <div className="tx-info">
                  <div className="tx-title">{t.title}</div>
                  <div className="tx-meta">
                    <span>{t.category}</span> • <span>{t.paymentMethod || 'UPI'}</span> • <span>{formatDate(t.date)}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', items: 'center', gap: '1rem' }}>
                  <div className={`tx-amount ${t.type === 'income' ? 'text-success' : 'text-danger'}`}>
                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </div>
                  <button onClick={() => deleteTransaction(t.id)} className="btn btn-secondary btn-sm" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}>✕</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
