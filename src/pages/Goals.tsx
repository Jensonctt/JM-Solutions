import { useState } from 'react';
import { useData, Goal } from '../context/DataContext';
import { Plus, Target, Trash2, Edit2, X, TrendingUp } from 'lucide-react';

export default function Goals() {
  const { goals } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    currentAmount: '',
    targetDate: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.targetAmount) return;

    alert(`Goal saved: ${formData.name}. (Saving mocked for MVP)`);
    closeForm();
  };

  const openEditForm = (goal: Goal) => {
    setEditingGoal(goal);
    setFormData({
      name: goal.name,
      targetAmount: goal.targetAmount.toString(),
      currentAmount: goal.currentAmount.toString(),
      targetDate: new Date(goal.targetDate).toISOString().split('T')[0]
    });
    setShowAddForm(true);
  };

  const closeForm = () => {
    setShowAddForm(false);
    setEditingGoal(null);
    setFormData({ name: '', targetAmount: '', currentAmount: '', targetDate: '' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: '8px' }}>Savings Goals</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Track your progress towards financial goals.</p>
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
          <Plus size={20} /> Add Goal
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
        {goals.map(goal => {
          const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
          const isComplete = progress >= 100;

          return (
            <div key={goal.id} className="widget-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative', overflow: 'hidden' }}>
              {isComplete && (
                <div style={{ position: 'absolute', top: '16px', right: '-32px', background: 'var(--success)', color: 'white', padding: '4px 32px', transform: 'rotate(45deg)', fontSize: '12px', fontWeight: 600 }}>
                  COMPLETED
                </div>
              )}
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: isComplete ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-page)', color: isComplete ? 'var(--success)' : 'var(--jm-dark-blue)' }}>
                    <Target size={24} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '18px', color: 'var(--text-primary)' }}>{goal.name}</h3>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      Target Date: {new Date(goal.targetDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', alignItems: 'baseline' }}>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-primary)' }}>
                    ${goal.currentAmount.toLocaleString()}
                  </div>
                  <div style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    of ${goal.targetAmount.toLocaleString()}
                  </div>
                </div>

                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-page)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ 
                    width: `${progress}%`, height: '100%', 
                    backgroundColor: isComplete ? 'var(--success)' : 'var(--jm-dark-blue)',
                    borderRadius: '4px', transition: 'width 1s ease-out'
                  }}></div>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                  <span style={{ fontWeight: 600, color: isComplete ? 'var(--success)' : 'var(--jm-dark-blue)' }}>{progress.toFixed(1)}%</span>
                  <span>${(goal.targetAmount - goal.currentAmount).toLocaleString()} left</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                <button style={{ 
                  display: 'flex', alignItems: 'center', gap: '6px',
                  background: 'none', border: 'none', color: 'var(--jm-dark-blue)',
                  fontWeight: 600, cursor: 'pointer', fontSize: '14px'
                }}>
                  <TrendingUp size={16} /> Add Funds
                </button>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => openEditForm(goal)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <Edit2 size={18} />
                  </button>
                  <button style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showAddForm && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
        }}>
          <div className="widget-card" style={{ width: '100%', maxWidth: '450px', padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{editingGoal ? 'Edit Goal' : 'Create New Goal'}</h2>
              <button onClick={closeForm} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <label>
                Goal Name
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g. Dream Vacation" required style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
              </label>
              
              <div style={{ display: 'flex', gap: '16px' }}>
                <label style={{ flex: 1 }}>
                  Target Amount
                  <input type="number" name="targetAmount" value={formData.targetAmount} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
                </label>
                <label style={{ flex: 1 }}>
                  Current Saved
                  <input type="number" name="currentAmount" value={formData.currentAmount} onChange={handleInputChange} style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
                </label>
              </div>

              <label>
                Target Date
                <input type="date" name="targetDate" value={formData.targetDate} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
              </label>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                <button type="button" onClick={closeForm} style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'transparent', color: 'var(--text-primary)', cursor: 'pointer', fontWeight: 600 }}>
                  Cancel
                </button>
                <button type="submit" style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--jm-dark-blue)', color: 'white', cursor: 'pointer', fontWeight: 600 }}>
                  {editingGoal ? 'Save Changes' : 'Create Goal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
