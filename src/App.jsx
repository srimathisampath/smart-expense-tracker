import React, { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import DashboardView from './components/DashboardView.jsx';
import TransactionsView from './components/TransactionsView.jsx';
import BudgetsGoalsView from './components/BudgetsGoalsView.jsx';
import AnalyticsView from './components/AnalyticsView.jsx';
import SmartInsightsView from './components/SmartInsightsView.jsx';
import SplitBillView from './components/SplitBillView.jsx';
import TransactionModal from './components/TransactionModal.jsx';
import GoalModal from './components/GoalModal.jsx';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [txModal, setTxModal] = useState({ open: false, expense: null });
  const [goalModal, setGoalModal] = useState({ open: false, goal: null });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function renderView() {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'transactions':
        return (
          <TransactionsView
            onEdit={(expense) => setTxModal({ open: true, expense })}
          />
        );
      case 'budgets':
        return (
          <BudgetsGoalsView
            onEditGoal={(goal) => setGoalModal({ open: true, goal })}
          />
        );
      case 'analytics':
        return <AnalyticsView />;
      case 'insights':
        return <SmartInsightsView />;
      case 'splitbill':
        return <SplitBillView />;
      default:
        return <DashboardView />;
    }
  }

  function handleNavigate(view) {
    setActiveView(view);
    setSidebarOpen(false);
  }

  return (
    <div className="app-layout">
      <button
        className="mobile-toggle"
        onClick={() => setSidebarOpen((s) => !s)}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      <div className={`sidebar-wrap ${sidebarOpen ? 'sidebar-wrap-open' : ''}`}>
        <Sidebar activeView={activeView} onNavigate={handleNavigate} />
      </div>

      <div className="main-content">
        <Header
          activeView={activeView}
          onAddExpense={() => setTxModal({ open: true, expense: null })}
        />
        {renderView()}
      </div>

      {txModal.open && (
        <TransactionModal
          expense={txModal.expense}
          onClose={() => setTxModal({ open: false, expense: null })}
        />
      )}
      {goalModal.open && (
        <GoalModal
          goal={goalModal.goal}
          onClose={() => setGoalModal({ open: false, goal: null })}
        />
      )}
    </div>
  );
}