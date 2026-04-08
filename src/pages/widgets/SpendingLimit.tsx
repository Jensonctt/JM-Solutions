import { useData } from '../../context/DataContext';

export default function SpendingLimit() {
  const { user } = useData();
  
  // Mock current spending
  const limit = user?.monthlySpendingLimit || 3000;
  const spent = 2150; 
  const percentage = Math.min((spent / limit) * 100, 100);
  
  let progressColor = 'var(--jm-dark-blue)';
  if (percentage > 90) progressColor = 'var(--danger)';
  else if (percentage > 75) progressColor = 'var(--warning)';

  return (
    <div className="widget-card" style={{ padding: '24px' }}>
      <h3 className="widget-title" style={{ marginBottom: '20px' }}>Monthly Spending Limit</h3>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Spent this month</div>
        <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Limit</div>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '16px' }}>
        <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-primary)' }}>${spent}</div>
        <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-secondary)' }}>${limit}</div>
      </div>
      
      <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-page)', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{ 
          width: `${percentage}%`, 
          height: '100%', 
          backgroundColor: progressColor,
          borderRadius: '4px',
          transition: 'width 0.5s ease-out'
        }}></div>
      </div>
      
      <div style={{ marginTop: '12px', textAlign: 'center', fontSize: '12px', color: 'var(--text-secondary)' }}>
        {100 - percentage < 10 ? 'Warning: Nearing limit!' : `${(100 - percentage).toFixed(0)}% remaining this month`}
      </div>
    </div>
  );
}
