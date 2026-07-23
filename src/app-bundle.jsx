// app-bundle.jsx — standalone bundle combining provider + app for quick previews.
// Prefer main.jsx + App.jsx for the full modular project; use this only
// if you need a single-file drop-in version.
import React from 'react';
import { ExpenseProvider } from './context/ExpenseContext.jsx';
import App from './App.jsx';

export default function AppBundle() {
  return (
    <ExpenseProvider>
      <App />
    </ExpenseProvider>
  );
}