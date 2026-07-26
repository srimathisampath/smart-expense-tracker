import React from 'react';
import {
  LayoutDashboard,
  Receipt,
  Target,
  BarChart3,
  Sparkles,
  Users,
  Wallet
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: Receipt },
  { id: 'budgets', label: 'Budgets & Goals', icon: Target },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'insights', label: 'Smart Insights', icon: Sparkles },
  { id: 'splitbill', label: 'Split Bill', icon: Users }
];

export default function Sidebar({ activeView, onNavigate }) {
  return (
    <aside
      style={{
        width: 230,
        height: '100%',
        background: 'var(--bg-sidebar)',
        color: 'var(--text-light)',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 14px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 8px 24px' }}>
        <Wallet size={22} />
        <span style={{ fontWeight: 700, fontSize: 16 }}>ExpenseWise</span>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeView === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 500,
                color: active ? '#fff' : 'rgba(255,255,255,0.65)',
                background: active ? 'rgba(79,109,245,0.9)' : 'transparent',
                textAlign: 'left'
              }}
            >
              <Icon size={18} />
              {label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}