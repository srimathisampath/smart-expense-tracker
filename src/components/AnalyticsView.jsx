import React, { useMemo } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { getCategoryBreakdown, getMonthlyTrend } from '../utils/insightsEngine.js';
import { getCategoryColor, formatCurrency } from '../utils/formatters.js';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';

export default function AnalyticsView() {
  const { expenses } = useExpenses();

  const breakdown = useMemo(() => getCategoryBreakdown(expenses), [expenses]);
  const trend = useMemo(() => getMonthlyTrend(expenses, 6), [expenses]);

  return (
    <div className="view-container">
      <div className="card-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="card">
          <h3 style={{ marginBottom: 14 }}>Spending by Category</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={breakdown} dataKey="amount" nameKey="category" innerRadius={55} outerRadius={90}>
                {breakdown.map((entry) => (
                  <Cell key={entry.category} fill={getCategoryColor(entry.category)} />
                ))}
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
              {breakdown.map((entry) => (
                <Cell key={entry.category} fill={getCategoryColor(entry.category)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}