import React, { useMemo } from 'react';
import * as XLSX from 'xlsx';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { getCategoryBreakdown, getMonthlyTrend } from '../utils/insightsEngine.js';
import { getCategoryColor, formatCurrency, formatDate } from '../utils/formatters.js';
import { FileSpreadsheet, FileDown } from 'lucide-react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, BarChart, Bar
} from 'recharts';

export default function AnalyticsView() {
  const { expenses } = useExpenses();
  const breakdown = useMemo(() => getCategoryBreakdown(expenses), [expenses]);
  const trend = useMemo(() => getMonthlyTrend(expenses, 6), [expenses]);

  function exportExcel() {
    const rows = expenses.map((e) => ({
      Description: e.description,
      Category: e.category,
      Date: formatDate(e.date),
      Payment: e.paymentMethod,
      Amount: e.amount
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Transactions');
    XLSX.writeFile(wb, 'expensewise_report.xlsx');
  }

  function exportPDF() {
    window.print();
  }

  return (
    <div className="view-container">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #print-area, #print-area * { visibility: visible; }
          #print-area { position: absolute; top: 0; left: 0; width: 100%; padding: 20px; }
        }
      `}</style>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <button className="btn-primary" style={{ background: 'var(--success)' }} onClick={exportExcel}>
          <FileSpreadsheet size={15} /> Export Excel
        </button>
        <button className="btn-primary" style={{ background: 'var(--text-primary)' }} onClick={exportPDF}>
          <FileDown size={15} /> Export PDF
        </button>
      </div>

      <div className="card-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="card">
          <h3 style={{ marginBottom: 14 }}>Spending by Category</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={breakdown} dataKey="amount" nameKey="category" innerRadius={55} outerRadius={90}>
                {breakdown.map((entry) => <Cell key={entry.category} fill={getCategoryColor(entry.category)} />)}
              </Pie>
              <Tooltip formatter={(v) => formatCurrency(v)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 14 }}>6-Month Spending Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(v) => formatCurrency(v)} />
              <Line type="monotone" dataKey="total" stroke="#4f6df5" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 14 }}>Category Comparison</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={breakdown}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip formatter={(v) => formatCurrency(v)} />
            <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
              {breakdown.map((entry) => <Cell key={entry.category} fill={getCategoryColor(entry.category)} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div id="print-area" style={{ display: 'none' }}>
        <h2>ExpenseWise — Spend Report</h2>
        <p>Generated {new Date().toLocaleDateString()}</p>
        <table className="tx-table">
          <thead><tr><th>Description</th><th>Category</th><th>Date</th><th>Amount</th></tr></thead>
          <tbody>
            {expenses.map((e) => (
              <tr key={e.id}><td>{e.description}</td><td>{e.category}</td><td>{formatDate(e.date)}</td><td>{formatCurrency(e.amount)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}