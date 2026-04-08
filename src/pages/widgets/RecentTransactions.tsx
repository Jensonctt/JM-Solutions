import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

export default function RecentTransactions() {
  const { transactions } = useData();
  const [filter, setFilter] = useState('all');

  // Get most recent 5 transactions
  const recentTxs = [...transactions].sort((a, b) => b.date - a.date).slice(0, 6);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <div className="widget-card" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="widget-header">
        <h3 className="widget-title">Recent Transactions</h3>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            style={{ 
              padding: '6px 12px', 
              borderRadius: '6px', 
              border: '1px solid var(--border)',
              backgroundColor: 'var(--bg-page)',
              color: 'var(--text-primary)'
            }}
          >
            <option value="week">This week</option>
            <option value="month">This month</option>
            <option value="all">All</option>
          </select>
          <Link to="/transactions" style={{ fontSize: '14px', fontWeight: 600 }}>See all</Link>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)', fontSize: '14px' }}>
              <th style={{ padding: '12px 0', fontWeight: 500 }}>Name</th>
              <th style={{ padding: '12px 0', fontWeight: 500 }}>Transaction ID</th>
              <th style={{ padding: '12px 0', fontWeight: 500 }}>Status</th>
              <th style={{ padding: '12px 0', fontWeight: 500 }}>Date</th>
              <th style={{ padding: '12px 0', fontWeight: 500, textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {recentTxs.map((tx) => (
              <tr key={tx.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ 
                    width: '36px', height: '36px', borderRadius: '50%', 
                    backgroundColor: 'var(--bg-page)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 600, color: 'var(--jm-dark-blue)',
                    border: '1px solid var(--border)'
                  }}>
                    {getInitials(tx.recipientName)}
                  </div>
                  <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{tx.recipientName}</span>
                </td>
                <td style={{ padding: '16px 0', color: 'var(--text-secondary)', fontSize: '14px' }}>#{tx.id}</td>
                <td style={{ padding: '16px 0' }}>
                  <span style={{
                    padding: '4px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 500,
                    backgroundColor: tx.status === 'completed' ? 'rgba(16, 185, 129, 0.1)' : 
                                   tx.status === 'pending' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: tx.status === 'completed' ? 'var(--success)' : 
                           tx.status === 'pending' ? 'var(--warning)' : 'var(--danger)',
                    textTransform: 'capitalize'
                  }}>
                    {tx.status}
                  </span>
                </td>
                <td style={{ padding: '16px 0', color: 'var(--text-secondary)', fontSize: '14px' }}>
                  {format(tx.date, 'MMM dd, yyyy, HH:mm')}
                </td>
                <td style={{ 
                  padding: '16px 0', textAlign: 'right', fontWeight: 600,
                  color: tx.type === 'income' ? 'var(--success)' : 'var(--text-primary)'
                }}>
                  {tx.type === 'income' ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
