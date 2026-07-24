import React, { useState, useMemo } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { formatCurrency, formatDate, getCategoryColor, getCategoryIcon } from '../utils/formatters.js';
import { Pencil, Trash2, Search } from 'lucide-react';

export default function TransactionsView({ onEdit }) {
  const { expenses, deleteExpense, allCategories } = useExpenses();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date-desc');

  const filtered = useMemo(() => {
    let list = expenses.filter((e) => {
      const matchesSearch = e.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || e.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });

    switch (sortBy) {
      case 'date-desc':
        list = list.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'date-asc':
        list = list.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case 'amount-desc':
        list = list.sort((a, b) => b.amount - a.amount);
        break;
      case 'amount-asc':
        list = list.sort((a, b) => a.amount - b.amount);
        break;
    }
    return list;
  }, [expenses, search, categoryFilter, sortBy]);

  return (
    <div className="view-container">
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-secondary)' }}
            />
            <input
              placeholder="Search description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 12px 9px 32px',
                borderRadius: 8,
                border: '1px solid var(--border)'
              }}
            />
          </div>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="All">All Categories</option>
            {allCategories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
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
            <tr>
              <th>Description</th>
              <th>Category</th>
              <th>Date</th>
              <th>Payment</th>
              <th>Amount</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((e) => {
              const Icon = getCategoryIcon(e.category);
              const color = getCategoryColor(e.category);
              return (
                <tr key={e.id}>
                  <td>{e.description}</td>
                  <td>
                    <span
                      className="pill"
                      style={{
                        background: `${color}22`,
                        color,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4
                      }}
                    >
                      <Icon size={12} /> {e.category}
                    </span>
                  </td>
                  <td>{formatDate(e.date)}</td>
                  <td>{e.paymentMethod}</td>
                  <td>{formatCurrency(e.amount)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon" onClick={() => onEdit(e)}>
                        <Pencil size={15} />
                      </button>
                      <button className="btn-icon" onClick={() => deleteExpense(e.id)}>
                        <Trash2 size={15} color="var(--danger)" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 24 }}>
                  No transactions match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}