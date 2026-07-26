import React, { useState } from 'react';
import { Mic, Send } from 'lucide-react';
import { formatCurrency, isSameMonth } from '../utils/formatters.js';
import { useSpeechRecognition } from '../utils/useSpeechRecognition.js';

export default function ChatAssistant({ expenses }) {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Ask me e.g. "how much on transport" or "top category".' }
  ]);
  const [input, setInput] = useState('');

  const monthExpenses = expenses.filter((e) => isSameMonth(e.date));

  const { listening, supported, start } = useSpeechRecognition({
    onResult: (text) => setInput(text)
  });

  function answer(query) {
    const q = query.toLowerCase();
    const categories = [...new Set(monthExpenses.map((e) => e.category))];
    const matched = categories.find((c) => q.includes(c.toLowerCase()));

    if (matched) {
      const total = monthExpenses.filter((e) => e.category === matched).reduce((s, e) => s + e.amount, 0);
      return total > 0
        ? `You've spent ${formatCurrency(total)} on ${matched} this month.`
        : `No expenses under ${matched} yet.`;
    }
    if (q.includes('total') || q.includes('month')) {
      const total = monthExpenses.reduce((s, e) => s + e.amount, 0);
      return `Your total spend this month is ${formatCurrency(total)} across ${monthExpenses.length} transactions.`;
    }
    if (q.includes('top') || q.includes('most') || q.includes('highest')) {
      const totals = {};
      monthExpenses.forEach((e) => (totals[e.category] = (totals[e.category] || 0) + e.amount));
      const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
      return sorted.length ? `Your top category is ${sorted[0][0]} at ${formatCurrency(sorted[0][1])}.` : 'No data yet.';
    }
    if (q.includes('last') || q.includes('recent')) {
      const sorted = [...monthExpenses].sort((a, b) => new Date(b.date) - new Date(a.date));
      const last = sorted[0];
      return last ? `Most recent: ${formatCurrency(last.amount)} on ${last.description} (${last.category}).` : 'No transactions yet.';
    }
    return 'I can tell you category totals, monthly total, top category, or your most recent expense.';
  }

  function send() {
    if (!input.trim()) return;
    const userText = input;
    setMessages((prev) => [...prev, { role: 'user', text: userText }, { role: 'bot', text: answer(userText) }]);
    setInput('');
  }

  return (
    <div>
      <div className="chat-window">
        {messages.map((m, i) => (
          <div key={i} className={`chat-bubble ${m.role === 'user' ? 'chat-bubble-user' : ''}`}>
            {m.text}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          style={{ flex: 1, padding: '9px 12px', borderRadius: 8, border: '1px solid var(--border)' }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder={listening ? 'Listening…' : 'Type or use the mic…'}
        />
        {supported && (
          <button className={`mic-btn-small ${listening ? 'mic-btn-active' : ''}`} onClick={start} disabled={listening} type="button">
            <Mic size={16} className={listening ? 'pulse' : ''} />
          </button>
        )}
        <button className="btn-primary" onClick={send} style={{ padding: '0 14px' }}>
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}