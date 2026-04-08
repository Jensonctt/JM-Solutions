import { useState } from 'react';
import { Download, FileText } from 'lucide-react';

export default function Reports() {
  const [reportType, setReportType] = useState('monthly');
  const [month, setMonth] = useState('2023-10');
  const [year, setYear] = useState('2023');

  // Generate Mock Summary
  const mockSummary = {
    income: 8400,
    expenses: 4250,
    savings: 4150,
    txCount: 42,
    topCategories: ['Housing', 'Food', 'Transport']
  };

  const handleExport = (format: 'pdf' | 'csv') => {
    alert(`Generating ${format.toUpperCase()} report for ${reportType === 'monthly' ? month : year}...`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ marginBottom: '8px' }}>Financial Reports</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Generate and export your financial summaries.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) 1fr', gap: '24px' }}>
        
        {/* Report Configuration */}
        <div className="widget-card" style={{ height: 'fit-content' }}>
          <h3 className="widget-title" style={{ marginBottom: '24px' }}>Report Settings</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => setReportType('monthly')}
                style={{ flex: 1, padding: '10px', borderRadius: '8px', border: reportType === 'monthly' ? '2px solid var(--jm-dark-blue)' : '1px solid var(--border)', backgroundColor: reportType === 'monthly' ? 'rgba(46, 58, 140, 0.05)' : 'var(--bg-page)', color: reportType === 'monthly' ? 'var(--jm-dark-blue)' : 'var(--text-secondary)', fontWeight: 600, cursor: 'pointer' }}
              >Monthly</button>
              <button 
                onClick={() => setReportType('yearly')}
                style={{ flex: 1, padding: '10px', borderRadius: '8px', border: reportType === 'yearly' ? '2px solid var(--jm-dark-blue)' : '1px solid var(--border)', backgroundColor: reportType === 'yearly' ? 'rgba(46, 58, 140, 0.05)' : 'var(--bg-page)', color: reportType === 'yearly' ? 'var(--jm-dark-blue)' : 'var(--text-secondary)', fontWeight: 600, cursor: 'pointer' }}
              >Yearly</button>
            </div>

            {reportType === 'monthly' ? (
              <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontWeight: 500 }}>
                Select Month
                <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }} />
              </label>
            ) : (
              <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontWeight: 500 }}>
                Select Year
                <select value={year} onChange={(e) => setYear(e.target.value)} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                </select>
              </label>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
              <button onClick={() => handleExport('pdf')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--jm-dark-blue)', color: 'white', fontWeight: 600, cursor: 'pointer' }}>
                <FileText size={18} /> Export as PDF
              </button>
              <button onClick={() => handleExport('csv')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-primary)', fontWeight: 600, cursor: 'pointer' }}>
                <Download size={18} /> Export to CSV
              </button>
            </div>
          </div>
        </div>

        {/* Report Preview */}
        <div className="widget-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
            <div>
              <h3 className="widget-title" style={{ marginBottom: '4px' }}>Summary Preview</h3>
              <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                {reportType === 'monthly' ? `For month of ${month}` : `For year ${year}`}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
            <div style={{ padding: '20px', backgroundColor: 'var(--bg-page)', borderRadius: '12px', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Total Income</div>
              <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--success)' }}>${mockSummary.income.toLocaleString()}</div>
            </div>
            <div style={{ padding: '20px', backgroundColor: 'var(--bg-page)', borderRadius: '12px', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Total Expenses</div>
              <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--danger)' }}>${mockSummary.expenses.toLocaleString()}</div>
            </div>
            <div style={{ padding: '20px', backgroundColor: 'var(--bg-page)', borderRadius: '12px', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Net Savings</div>
              <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--jm-dark-blue)' }}>${mockSummary.savings.toLocaleString()}</div>
            </div>
            <div style={{ padding: '20px', backgroundColor: 'var(--bg-page)', borderRadius: '12px', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Transactions</div>
              <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-primary)' }}>{mockSummary.txCount}</div>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px', color: 'var(--text-primary)' }}>Top Spending Categories</h4>
            {mockSummary.topCategories.map((cat, i) => (
              <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--jm-light-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 600 }}>{i+1}</div>
                <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{cat}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
