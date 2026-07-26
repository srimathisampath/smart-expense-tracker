import React, { useState } from 'react';
import { CheckCircle2, Loader2, Mic, Camera, Type, Sparkles, X } from 'lucide-react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { autoCategory, extractAmount } from '../utils/categoryEngine.js';
import { useSpeechRecognition } from '../utils/useSpeechRecognition.js';
import { scanReceipt } from '../utils/receiptScanner.js';
import { getCategoryColor } from '../utils/formatters.js';

export default function TransactionModal({ expense, onClose }) {
  const { addExpense, updateExpense, allCategories, addCategory } = useExpenses();
  const isEdit = Boolean(expense);
  const [mode, setMode] = useState('text');

  const [form, setForm] = useState(
    expense || {
      amount: '',
      category: allCategories[0],
      description: '',
      date: new Date().toISOString().slice(0, 10),
      paymentMethod: 'Cash'
    }
  );
  const [addingNew, setAddingNew] = useState(false);
  const [newCategory, setNewCategory] = useState('');

  function handleChange(field, value) {
    setForm({ ...form, [field]: value });
  }

  // Whenever the description changes via voice/OCR/typing, suggest a category automatically
  function handleDescriptionChange(text) {
    setForm((f) => ({ ...f, description: text, category: text ? autoCategory(text) : f.category }));
  }

  function confirmNewCategory() {
    const name = newCategory.trim();
    if (!name) return;
    addCategory(name);
    handleChange('category', name);
    setAddingNew(false);
    setNewCategory('');
  }

  function submit() {
    if (!form.description.trim() || !form.amount) return;
    const payload = { ...form, amount: Number(form.amount) };
    if (isEdit) updateExpense(payload);
    else addExpense(payload);
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3>{isEdit ? 'Edit Expense' : 'Add Expense'}</h3>
          <button className="btn-icon" onClick={onClose}><X size={18} /></button>
        </div>

        {!isEdit && (
          <div className="mode-tabs">
            {[
              { id: 'text', label: 'Type', icon: Type },
              { id: 'voice', label: 'Speak', icon: Mic },
              { id: 'ocr', label: 'Scan receipt', icon: Camera }
            ].map((m) => (
              <button
                key={m.id}
                className={`mode-tab ${mode === m.id ? 'mode-tab-active' : ''}`}
                onClick={() => setMode(m.id)}
              >
                <m.icon size={14} /> {m.label}
              </button>
            ))}
          </div>
        )}

        {(isEdit || mode === 'text') && (
          <div className="form-group">
            <label>Description</label>
            <input value={form.description} onChange={(e) => handleDescriptionChange(e.target.value)} />
          </div>
        )}

        {!isEdit && mode === 'voice' && (
          <VoiceTab description={form.description} onDescription={handleDescriptionChange} onAmount={(a) => handleChange('amount', a)} />
        )}

        {!isEdit && mode === 'ocr' && (
          <ReceiptTab onDescription={handleDescriptionChange} onAmount={(a) => handleChange('amount', a)} />
        )}

        <div className="form-group">
          <label>Amount (₹)</label>
          <input type="number" value={form.amount} onChange={(e) => handleChange('amount', e.target.value)} />
        </div>

        <div className="form-group">
          <label>Category</label>
          {!addingNew ? (
            <select value={form.category} onChange={(e) => (e.target.value === '__new__' ? setAddingNew(true) : handleChange('category', e.target.value))}>
              {allCategories.map((c) => <option key={c} value={c}>{c}</option>)}
              <option value="__new__">+ Add new category…</option>
            </select>
          ) : (
            <div style={{ display: 'flex', gap: 8 }}>
              <input autoFocus placeholder="e.g. Pet Care" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} style={{ flex: 1 }} />
              <button type="button" className="btn-secondary" onClick={confirmNewCategory}>Add</button>
            </div>
          )}
          {form.description && (
            <div className="preview-row">
              <Sparkles size={13} /> Auto-categorized as
              <span className="pill" style={{ background: `${getCategoryColor(form.category)}22`, color: getCategoryColor(form.category) }}>
                {form.category}
              </span>
            </div>
          )}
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
          <button className="btn-secondary" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
          <button className="btn-primary" onClick={submit} style={{ flex: 1, justifyContent: 'center' }}>
            <CheckCircle2 size={15} /> {isEdit ? 'Save Changes' : 'Add Expense'}
          </button>
        </div>
      </div>
    </div>
  );
}

function VoiceTab({ description, onDescription, onAmount }) {
  const { listening, supported, error, start } = useSpeechRecognition({
    onResult: (text) => {
      onDescription(text.replace(/\d+(\.\d{1,2})?/, '').trim() || text);
      const amt = extractAmount(text);
      if (amt) onAmount(String(amt));
    }
  });

  if (!supported) {
    return (
      <div style={{ fontSize: 13, color: 'var(--text-secondary)', margin: '10px 0' }}>
        Voice input needs Chrome/Edge over https. It will work once this app is deployed live.
      </div>
    );
  }

  return (
    <div style={{ textAlign: 'center', margin: '10px 0 16px' }}>
      <button
        className={`mic-btn-big ${listening ? 'mic-btn-active' : ''}`}
        onClick={start}
        disabled={listening}
        type="button"
      >
        <Mic size={24} className={listening ? 'pulse' : ''} />
      </button>
      <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 8 }}>
        {listening ? 'Listening…' : 'Tap and say something like "200 for lunch"'}
      </p>
      {error && <p style={{ fontSize: 12, color: 'var(--danger)', marginTop: 4 }}>{error}</p>}
    </div>
  );
}

function ReceiptTab({ onDescription, onAmount }) {
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImage(URL.createObjectURL(file));
    setStatus('scanning');
    setErrorMsg('');
    try {
      const { description, amount } = await scanReceipt(file);
      onDescription(description);
      if (amount) onAmount(String(amount));
      setStatus('done');
    } catch (err) {
      setErrorMsg(err.message || 'Unknown OCR error.');
      setStatus('error');
    }
  }

  return (
    <div style={{ margin: '10px 0 16px' }}>
      <label className="upload-box">
        <Camera size={20} />
        <span>{image ? 'Choose a different photo' : 'Upload receipt photo'}</span>
        <input type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
      </label>
      {image && (
        <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
          <img src={image} alt="receipt" style={{ width: 80, borderRadius: 8, border: '1px solid var(--border)' }} />
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
            {status === 'scanning' && (<><Loader2 size={15} className="spin" /> Reading receipt…</>)}
            {status === 'done' && 'Details filled in below — check and edit if needed.'}
            {status === 'error' && <span style={{ color: 'var(--danger)' }}>{errorMsg}</span>}
          </div>
        </div>
      )}
    </div>
  );
}