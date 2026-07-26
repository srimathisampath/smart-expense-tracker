import React, { useState, useMemo } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { formatCurrency, formatDate, getCategoryColor } from '../utils/formatters.js';
import { Pencil, Trash2, Search, Mic, X } from 'lucide-react';
import { useSpeechRecognition } from '../utils/useSpeechRecognition.js';

export default function TransactionsView({ onEdit }) {
  const { expenses, deleteExpense, allCategories } = useExpenses();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date-desc');

  const { listening, supported, start } = useSpeechRecognition({
    onResult: (text) => setSearch(text)
  });

  const filtered = useMemo(() => {
    let list = expenses.filter((e) => {
      const matchesSearch = e.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || e.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
    switch (sortBy) {
      case 'date-desc': list = list.sort((a, b) => new Date(b.date) - new Date(a.date)); break;
      case 'date-asc': list = list.sort((a, b) => new Date(a.date) - new Date(b.date)); break;
      case 'amount-desc': list = list.sort((a, b) => b.amount - a.amount); break;
      case 'amount-asc': list = list.sort((a, b) => a.amount - b.amount); break;
    }
    return list;
  }, [expenses, search, categoryFilter, sortBy]);

  return (
    <div className="view-container">
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200, display: 'flex', gap: 8 }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={16} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-secondary)' }} />
              <input
                placeholder={listening ? 'Listening…' : 'Search description...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: '100%', padding: '9px 32px 9px 32px', borderRadius: 8, border: '1px solid var(--border)' }}
              />
              {search && (
                <button className="btn-icon" onClick={() => setSearch('')} style={{ position: 'absolute', right: 4, top: 4 }}>
                  <X size={14} />
                </button>
              )}
            </div>
            {supported && (
              <button className={`mic-btn-small ${listening ? 'mic-btn-active' : ''}`} onClick={start} disabled={listening} type="button">
                <Mic size={16} className={listening ? 'pulse' : ''} />
              </button>
            )}
          </div>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="All">All Categories</option>
            {allCategories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="amount-desc">Amount: High to Low</option>
            <option value="amount-asc">Amount: Low to High</option>
          </select>
        </div>
      </div>

      <div className="card">
        <table className="tx-table">
          <thead>
            <tr><th>Description</th><th>Category</th><th>Date</th><th>Payment</th><th>Amount</th><th></th></tr>
          </thead>
          <tbody>
            {filtered.map((e) => (
              <tr key={e.id}>
                <td>{e.description}</td>
                <td>
                  <span className="pill" style={{ background: `${getCategoryColor(e.category)}22`, color: getCategoryColor(e.category) }}>
                    {e.category}
                  </span>
                </td>
                <td>{formatDate(e.date)}</td>
                <td>{e.paymentMethod}</td>
                <td>{formatCurrency(e.amount)}</td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button className="btn-icon" onClick={() => onEdit(e)}><Pencil size={15} /></button>
                    <button className="btn-icon" onClick={() => deleteExpense(e.id)}><Trash2 size={15} color="var(--danger)" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 24 }}>No transactions match your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}