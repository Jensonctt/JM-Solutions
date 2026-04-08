import { useState, useMemo } from 'react';
import { useData, Transaction } from '../context/DataContext';
import { Plus, Search, Filter, Edit2, Trash2, X } from 'lucide-react';
import { format } from 'date-fns';

export default function Transactions() {
  const { transactions, addTransaction, deleteTransaction, updateTransaction } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    type: 'expense' as 'income' | 'expense',
    amount: '',
    category: '',
    recipientName: '',
    notes: '',
    status: 'completed' as 'completed' | 'pending' | 'failed'
  });

  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      const matchesSearch = tx.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            (tx.notes && tx.notes.toLowerCase().includes(searchTerm.toLowerCase())) ||
                            tx.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'all' || tx.type === typeFilter;
      return matchesSearch && matchesType;
    }).sort((a, b) => b.date - a.date);
  }, [transactions, searchTerm, typeFilter]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.recipientName || !formData.category) return;

    if (editingTx) {
      updateTransaction(editingTx.id, {
        ...formData,
        amount: Number(formData.amount)
      });
    } else {
      addTransaction({
        ...formData,
        amount: Number(formData.amount),
        date: Date.now()
      });
    }
    closeForm();
  };

  const openEditForm = (tx: Transaction) => {
    setEditingTx(tx);
    setFormData({
      type: tx.type,
      amount: tx.amount.toString(),
      category: tx.category,
      recipientName: tx.recipientName,
      notes: tx.notes || '',
      status: tx.status
    });
    setShowAddForm(true);
  };

  const closeForm = () => {
    setShowAddForm(false);
    setEditingTx(null);
    setFormData({ type: 'expense', amount: '', category: '', recipientName: '', notes: '', status: 'completed' });
  };

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: '8px' }}>Transactions</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your income and expenses.</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          style={{ 
            display: 'flex', alignItems: 'center', gap: '8px',
            backgroundColor: 'var(--jm-dark-blue)', color: 'white',
            border: 'none', padding: '10px 20px', borderRadius: '8px',
            fontWeight: 600, cursor: 'pointer'
          }}
        >
          <Plus size={20} /> Add Transaction
        </button>
      </div>

      <div className="widget-card" style={{ padding: '0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border)', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '250px' }}>
            <Search size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              placeholder="Search by name, ID, or notes..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ 
                width: '100%', padding: '10px 10px 10px 40px', 
                borderRadius: '8px', border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Filter size={20} color="var(--text-secondary)" />
            <select 
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={{ 
                padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'
              }}
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>

        <div style={{ overflowX: 'auto', padding: '0 24px 24px 24px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
            <thead>
              <tr style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)', fontSize: '14px' }}>
                <th style={{ padding: '16px 0', fontWeight: 500 }}>Transaction</th>
                <th style={{ padding: '16px 0', fontWeight: 500 }}>Category</th>
                <th style={{ padding: '16px 0', fontWeight: 500 }}>Status</th>
                <th style={{ padding: '16px 0', fontWeight: 500 }}>Date</th>
                <th style={{ padding: '16px 0', fontWeight: 500, textAlign: 'right' }}>Amount</th>
                <th style={{ padding: '16px 0', fontWeight: 500, textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-secondary)' }}>No transactions found.</td></tr>
              ) : filteredTransactions.map((tx) => (
                <tr key={tx.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '16px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ 
                      width: '40px', height: '40px', borderRadius: '50%', 
                      backgroundColor: 'var(--bg-page)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 600, color: 'var(--jm-dark-blue)', border: '1px solid var(--border)'
                    }}>
                      {getInitials(tx.recipientName)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{tx.recipientName}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>#{tx.id}</div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 0', color: 'var(--text-secondary)' }}>{tx.category}</td>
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
                  <td style={{ padding: '16px 0', color: 'var(--text-secondary)' }}>
                    {format(tx.date, 'MMM dd, yyyy')}
                  </td>
                  <td style={{ 
                    padding: '16px 0', textAlign: 'right', fontWeight: 600,
                    color: tx.type === 'income' ? 'var(--success)' : 'var(--text-primary)'
                  }}>
                    {tx.type === 'income' ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                  </td>
                  <td style={{ padding: '16px 0', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      <button onClick={() => openEditForm(tx)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}>
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => deleteTransaction(tx.id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '4px' }}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal (Simple absolute positioning for MVP) */}
      {showAddForm && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
        }}>
          <div className="widget-card" style={{ width: '100%', maxWidth: '500px', padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{editingTx ? 'Edit Transaction' : 'Add Transaction'}</h2>
              <button onClick={closeForm} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <label style={{ flex: 1 }}>
                  Type
                  <select name="type" value={formData.type} onChange={handleInputChange} style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}}>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </label>
                <label style={{ flex: 1 }}>
                  Amount
                  <input type="number" name="amount" value={formData.amount} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
                </label>
              </div>
              
              <label>
                Recipient / Source
                <input type="text" name="recipientName" value={formData.recipientName} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
              </label>
              
              <div style={{ display: 'flex', gap: '16px' }}>
                <label style={{ flex: 1 }}>
                  Category
                  <input type="text" name="category" value={formData.category} onChange={handleInputChange} required placeholder="e.g. Salary, Groceries" style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
                </label>
                <label style={{ flex: 1 }}>
                  Status
                  <select name="status" value={formData.status} onChange={handleInputChange} style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}}>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                  </select>
                </label>
              </div>

              <label>
                Notes (Optional)
                <input type="text" name="notes" value={formData.notes} onChange={handleInputChange} style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
              </label>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                <button type="button" onClick={closeForm} style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'transparent', color: 'var(--text-primary)', cursor: 'pointer', fontWeight: 600 }}>
                  Cancel
                </button>
                <button type="submit" style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--jm-dark-blue)', color: 'white', cursor: 'pointer', fontWeight: 600 }}>
                  {editingTx ? 'Save Changes' : 'Add Transaction'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
