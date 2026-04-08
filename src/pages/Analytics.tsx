import { useState } from 'react';
import { useData } from '../context/DataContext';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function Analytics() {
  const { transactions } = useData();
  const [trendPeriod, setTrendPeriod] = useState('monthly');

  // Hardcoded MVP trend data
  const trendData = [
    { name: 'Jan', spending: 2400 },
    { name: 'Feb', spending: 1398 },
    { name: 'Mar', spending: 3400 },
    { name: 'Apr', spending: 2100 },
    { name: 'May', spending: 2900 },
    { name: 'Jun', spending: 1800 },
  ];

  // Hardcoded MVP category data
  const categoryData = [
    { name: 'Housing', amount: 1500, fill: 'var(--jm-navy)' },
    { name: 'Food', amount: 800, fill: 'var(--jm-dark-blue)' },
    { name: 'Transport', amount: 400, fill: 'var(--jm-light-blue)' },
    { name: 'Entertainment', amount: 300, fill: 'var(--success)' },
    { name: 'Utilities', amount: 200, fill: 'var(--warning)' },
  ];
  
  const getTopExpenses = () => {
    return [...transactions]
      .filter(t => t.type === 'expense')
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h1 style={{ marginBottom: '8px' }}>Analytics</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Deep dive into your spending habits.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        
        {/* Spending Trends */}
        <div className="widget-card" style={{ gridColumn: '1 / -1' }}>
          <div className="widget-header">
            <h3 className="widget-title">Spending Trends</h3>
            <select 
              value={trendPeriod} 
              onChange={(e) => setTrendPeriod(e.target.value)}
              style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
            >
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
          <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer>
              <LineChart data={trendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} />
                <YAxis stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="spending" name="Total Spending" stroke="var(--jm-dark-blue)" strokeWidth={3} dot={{r: 4, fill: 'var(--jm-dark-blue)'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="widget-card">
          <div className="widget-header">
            <h3 className="widget-title">Category Breakdown</h3>
          </div>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={categoryData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border)" />
                <XAxis type="number" stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} />
                <YAxis dataKey="name" type="category" stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} />
                <Tooltip cursor={{fill: 'var(--bg-page)'}} contentStyle={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px' }} />
                <Bar dataKey="amount" name="Amount Spent" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Expenses */}
        <div className="widget-card">
          <div className="widget-header">
            <h3 className="widget-title">Top Individual Expenses</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {getTopExpenses().map((tx, index) => (
              <div key={tx.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: index < 4 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ 
                    width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(239, 68, 68, 0.1)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--danger)', fontWeight: 600, fontSize: '12px'
                  }}>
                    #{index + 1}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{tx.recipientName}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{tx.category} • {new Date(tx.date).toLocaleDateString()}</div>
                  </div>
                </div>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                  ${tx.amount.toLocaleString()}
                </div>
              </div>
            ))}
            {getTopExpenses().length === 0 && (
              <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '20px' }}>No expenses recorded yet.</div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
