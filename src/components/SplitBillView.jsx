import React, { useState } from 'react';
import { formatCurrency } from '../utils/formatters.js';
import { Plus, Trash2 } from 'lucide-react';

export default function SplitBillView() {
  const [billAmount, setBillAmount] = useState('');
  const [people, setPeople] = useState([{ name: 'You', share: '' }, { name: 'Friend 1', share: '' }]);
  const [splitType, setSplitType] = useState('equal');

  function addPerson() {
    setPeople([...people, { name: `Friend ${people.length}`, share: '' }]);
  }

  function removePerson(index) {
    setPeople(people.filter((_, i) => i !== index));
  }

  function updatePerson(index, field, value) {
    setPeople(people.map((p, i) => (i === index ? { ...p, [field]: value } : p)));
  }

  const total = Number(billAmount) || 0;
  const equalShare = people.length > 0 ? total / people.length : 0;
  const customTotal = people.reduce((sum, p) => sum + (Number(p.share) || 0), 0);

  return (
    <div className="view-container">
      <div className="card" style={{ maxWidth: 560 }}>
        <div className="form-group">
          <label>Total Bill Amount</label>
          <input
            type="number"
            placeholder="e.g. 1200"
            value={billAmount}
            onChange={(e) => setBillAmount(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Split Type</label>
          <select value={splitType} onChange={(e) => setSplitType(e.target.value)}>
            <option value="equal">Split Equally</option>
            <option value="custom">Custom Shares</option>
          </select>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '16px 0 8px' }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>People</span>
          <button className="btn-secondary" onClick={addPerson}>
            <Plus size={14} /> Add Person
          </button>
        </div>

        {people.map((p, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 10, alignItems: 'center' }}>
            <input
              style={{ flex: 1, padding: 8, borderRadius: 8, border: '1px solid var(--border)' }}
              value={p.name}
              onChange={(e) => updatePerson(i, 'name', e.target.value)}
            />
            {splitType === 'custom' && (
              <input
                type="number"
                placeholder="Amount"
                style={{ width: 100, padding: 8, borderRadius: 8, border: '1px solid var(--border)' }}
                value={p.share}
                onChange={(e) => updatePerson(i, 'share', e.target.value)}
              />
            )}
            {splitType === 'equal' && (
              <span style={{ width: 100, textAlign: 'right', fontWeight: 600 }}>
                {formatCurrency(equalShare)}
              </span>
            )}
            <button className="btn-icon" onClick={() => removePerson(i)}>
              <Trash2 size={15} color="var(--danger)" />
            </button>
          </div>
        ))}

        <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
            <span>Total Bill</span>
            <span>{formatCurrency(total)}</span>
          </div>
          {splitType === 'custom' && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: 6,
                fontSize: 13,
                color: customTotal === total ? 'var(--success)' : 'var(--danger)'
              }}
            >
              <span>Shares Total</span>
              <span>
                {formatCurrency(customTotal)}
                {customTotal !== total ? ` (${formatCurrency(total - customTotal)} unassigned)` : ' ✓ matches'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}