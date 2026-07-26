import React, { useMemo } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { generateInsights } from '../utils/insightsEngine.js';
import { AlertTriangle, TrendingUp, Info, CheckCircle2, Sparkles } from 'lucide-react';
import ChatAssistant from './ChatAssistant.jsx';

const ICONS = {
  warning: { icon: AlertTriangle, color: '#ef4444' },
  caution: { icon: AlertTriangle, color: '#f5a524' },
  trend: { icon: TrendingUp, color: '#8b5cf6' },
  info: { icon: Info, color: '#4f6df5' },
  success: { icon: CheckCircle2, color: '#22b07d' }
};

export default function SmartInsightsView() {
  const { expenses, budgets } = useExpenses();
  const insights = useMemo(() => generateInsights(expenses, budgets), [expenses, budgets]);

  return (
    <div className="view-container">
      <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
        Personalized suggestions based on your recent spending patterns.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        {insights.map((insight, i) => {
          const { icon: Icon, color } = ICONS[insight.type] || ICONS.info;
          return (
            <div className="card" key={i} style={{ display: 'flex', gap: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={18} color={color} />
              </div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{insight.title}</div>
                <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{insight.message}</div>
              </div>
            </div>
          );
        })}
        {insights.length === 0 && (
          <div className="card" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            Not enough data yet to generate insights. Keep tracking your expenses!
          </div>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 14 }}><Sparkles size={15} style={{ marginRight: 6, verticalAlign: -2 }} />Ask Wise</h3>
        <ChatAssistant expenses={expenses} />
      </div>
    </div>
  );
}