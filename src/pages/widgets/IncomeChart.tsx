import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function IncomeChart() {
  // const { transactions } = useData(); // transactions is not used, so useData() is not needed for this component
  const [period, setPeriod] = useState('6months');

  // Hardcoded for MVP appearance as requested in prompt allowing mock data to display nicely
  const data = [
    { name: 'Jul', fixed: 4000, variable: 800 },
    { name: 'Aug', fixed: 4000, variable: 1200 },
    { name: 'Sep', fixed: 4000, variable: 600 },
    { name: 'Oct', fixed: 4200, variable: 1500 },
    { name: 'Nov', fixed: 4200, variable: 900 },
    { name: 'Dec', fixed: 4200, variable: 2100 },
  ];

  return (
    <div className="widget-card">
      <div className="widget-header">
        <h3 className="widget-title">Total Income</h3>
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
          <option value="3months">Last 3 months</option>
          <option value="6months">Last 6 months</option>
          <option value="year">This year</option>
        </select>
      </div>

      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorFixed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-fixed)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="var(--chart-fixed)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorVariable" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-variable)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="var(--chart-variable)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
            <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} />
            <YAxis stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px' }}
              itemStyle={{ color: 'var(--text-primary)' }}
            />
            <Legend verticalAlign="top" height={36}/>
            <Area type="monotone" dataKey="fixed" name="Fixed Income" stroke="var(--chart-fixed)" fillOpacity={1} fill="url(#colorFixed)" />
            <Area type="monotone" dataKey="variable" name="Variable Income" stroke="var(--chart-variable)" fillOpacity={1} fill="url(#colorVariable)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
