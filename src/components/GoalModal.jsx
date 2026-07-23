import React, { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';

export default function GoalModal({ goal, onClose }) {
  const { addGoal, updateGoal } = useExpenses();
  const isEdit = Boolean(goal);

  const [form, setForm] = useState(
    goal || {
      title: '',
      targetAmount: '',
      currentAmount: '',
      deadline: new Date().toISOString().slice(0, 10)
    }
  );

  function handleChange(field, value) {
    setForm({ ...form, [field]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.targetAmount) return;
    const payload = {
      ...form,
      targetAmount: Number(form.targetAmount),
      currentAmount: Number(form.currentAmount) || 0
    };
    if (isEdit) {
      updateGoal(payload);
    } else {
      addGoal(payload);
    }
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginBottom: 16 }}>{isEdit ? 'Edit Goal' : 'New Savings Goal'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Goal Title</label>
            <input value={form.title} onChange={(e) => handleChange('title', e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Target Amount (₹)</label>
            <input
              type="number"
              value={form.targetAmount}
              onChange={(e) => handleChange('targetAmount', e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Current Savings (₹)</label>
            <input
              type="number"
              value={form.currentAmount}
              onChange={(e) => handleChange('currentAmount', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Target Date</label>
            <input type="date" value={form.deadline} onChange={(e) => handleChange('deadline', e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <button type="button" className="btn-secondary" onClick={onClose} style={{ flex: 1 }}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {isEdit ? 'Save Changes' : 'Create Goal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}