import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export default function BudgetChart() {
  const [period, setPeriod] = useState('thisMonth');

  // Hardcoded mockup data
  const data = [
    { name: 'Investment', value: 1200, color: '#2E3A8C' },
    { name: 'Travelling', value: 800, color: '#4A5FD9' },
    { name: 'Food & Grocery', value: 600, color: '#10B981' },
    { name: 'Entertainment', value: 300, color: '#F59E0B' },
    { name: 'Healthcare', value: 150, color: '#EF4444' }
  ];

  const totalBudget = 3500;
  const totalSpent = data.reduce((acc, item) => acc + item.value, 0);

  return (
    <div className="widget-card" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="widget-header">
        <h3 className="widget-title">Budget Allocation</h3>
        <select 
          value={period} 
          onChange={(e) => setPeriod(e.target.value)}
          style={{ 
            padding: '6px 12px', 
            borderRadius: '6px', 
            border: '1px solid var(--border)',
            backgroundColor: 'var(--bg-page)',
            color: 'var(--text-primary)'
          }}
        >
          <option value="thisMonth">This month</option>
          <option value="lastMonth">Last month</option>
          <option value="year">This year</option>
        </select>
      </div>

      <div style={{ flex: 1, position: 'relative', minHeight: '250px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => `$${value}`}
              contentStyle={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px' }}
            />
            <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }}/>
          </PieChart>
        </ResponsiveContainer>
        
        {/* Center Text */}
        <div style={{
          position: 'absolute',
          top: '45%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          pointerEvents: 'none'
        }}>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Spent</div>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>${totalSpent}</div>
          <div style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '4px' }}>of ${totalBudget}</div>
        </div>
      </div>
    </div>
  );
}
