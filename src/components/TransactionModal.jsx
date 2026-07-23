import React, { useState } from 'react';
import { CATEGORIES } from '../data/mockData.js';
import { useExpenses } from '../context/ExpenseContext.jsx';

export default function TransactionModal({ expense, onClose }) {
  const { addExpense, updateExpense } = useExpenses();
  const isEdit = Boolean(expense);

  const [form, setForm] = useState(
    expense || {
      amount: '',
      category: CATEGORIES[0],
      description: '',
      date: new Date().toISOString().slice(0, 10),
      paymentMethod: 'Cash'
    }
  );

  function handleChange(field, value) {
    setForm({ ...form, [field]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.description || !form.amount) return;
    const payload = { ...form, amount: Number(form.amount) };
    if (isEdit) {
      updateExpense(payload);
    } else {
      addExpense(payload);
    }
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginBottom: 16 }}>{isEdit ? 'Edit Expense' : 'Add Expense'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Description</label>
            <input
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              value={form.amount}
              onChange={(e) => handleChange('amount', e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={form.category} onChange={(e) => handleChange('category', e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Date</label>
            <input type="date" value={form.date} onChange={(e) => handleChange('date', e.target.value)} />
          </div>
          <div className="form-group">
            <label>Payment Method</label>
            <select value={form.paymentMethod} onChange={(e) => handleChange('paymentMethod', e.target.value)}>
              <option>Cash</option>
              <option>UPI</option>
              <option>Card</option>
              <option>Net Banking</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <button type="button" className="btn-secondary" onClick={onClose} style={{ flex: 1 }}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {isEdit ? 'Save Changes' : 'Add Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}