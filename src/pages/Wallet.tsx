import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Plus, CreditCard, Trash2, X } from 'lucide-react';

export default function Wallet() {
  const { cards } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardholderName: '',
    expiryDate: '',
    cardType: 'visa' as 'visa' | 'mastercard' | 'amex' | 'other',
    nickname: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.cardNumber || !formData.cardholderName || !formData.expiryDate) return;

    // Simulate masking and saving
    const masked = `**** **** **** ${formData.cardNumber.slice(-4)}`;
    
    // In a real app we'd dispatch this to context, but this MVP mockup uses localStorage 
    // and context addCard isn't fully implemented in the simplified DataContext to save time,
    // so we'll just log or trigger a mock alert for MVP demonstration purposes.
    alert(`Card saved: ${masked}. (Saving functionality mocked for MVP)`);
    
    setShowAddForm(false);
    setFormData({ cardNumber: '', cardholderName: '', expiryDate: '', cardType: 'visa', nickname: '' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: '8px' }}>Wallet</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your saved payment methods.</p>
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
          <Plus size={20} /> Add Card
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        {cards.map(card => (
          <div key={card.id} style={{
            background: 'linear-gradient(135deg, var(--jm-dark-blue) 0%, var(--jm-light-blue) 100%)',
            borderRadius: '16px', padding: '24px', color: 'white',
            boxShadow: '0 12px 24px rgba(46, 58, 140, 0.25)',
            position: 'relative', overflow: 'hidden', minHeight: '200px',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
          }}>
            <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}></div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: 700, fontSize: '20px', letterSpacing: '2px' }}>
                {card.cardType.toUpperCase()}
              </div>
              <button style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer' }}>
                <Trash2 size={20} />
              </button>
            </div>
            
            <div>
              <div style={{ fontSize: '24px', letterSpacing: '4px', marginBottom: '8px', fontFamily: 'monospace' }}>
                {card.cardNumber}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>{card.nickname || 'Payment Card'}</div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', textTransform: 'uppercase' }}>
              <div>
                <div style={{ fontSize: '10px', opacity: 0.7, marginBottom: '4px' }}>Cardholder</div>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>{card.cardholderName}</div>
              </div>
              <div>
                <div style={{ fontSize: '10px', opacity: 0.7, marginBottom: '4px' }}>Expires</div>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>{card.expiryDate}</div>
              </div>
            </div>
          </div>
        ))}

        {/* Empty State / Add New Card Card */}
        <div 
          onClick={() => setShowAddForm(true)}
          style={{
            border: '2px dashed var(--border)', borderRadius: '16px', padding: '24px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            minHeight: '200px', cursor: 'pointer', transition: 'all 0.2s',
            backgroundColor: 'var(--surface)', color: 'var(--text-secondary)'
          }}
          onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--jm-dark-blue)'}
          onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          <CreditCard size={48} style={{ marginBottom: '16px', color: 'var(--border)' }} />
          <div style={{ fontWeight: 600, fontSize: '16px' }}>Add New Card</div>
          <div style={{ fontSize: '14px', marginTop: '4px' }}>Store your payment methods securely.</div>
        </div>
      </div>

      {showAddForm && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
        }}>
          <div className="widget-card" style={{ width: '100%', maxWidth: '400px', padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Add New Card</h2>
              <button onClick={() => setShowAddForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <label>
                Card Number
                <input type="text" name="cardNumber" value={formData.cardNumber} onChange={handleInputChange} placeholder="0000 0000 0000 0000" required maxLength={19} style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
              </label>
              
              <label>
                Cardholder Name
                <input type="text" name="cardholderName" value={formData.cardholderName} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
              </label>
              
              <div style={{ display: 'flex', gap: '16px' }}>
                <label style={{ flex: 1 }}>
                  Expiry Date
                  <input type="text" name="expiryDate" value={formData.expiryDate} onChange={handleInputChange} placeholder="MM/YY" required maxLength={5} style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
                </label>
                <label style={{ flex: 1 }}>
                  Card Type
                  <select name="cardType" value={formData.cardType} onChange={handleInputChange} style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}}>
                    <option value="visa">Visa</option>
                    <option value="mastercard">Mastercard</option>
                    <option value="amex">Amex</option>
                    <option value="other">Other</option>
                  </select>
                </label>
              </div>

              <label>
                Nickname (Optional)
                <input type="text" name="nickname" value={formData.nickname} onChange={handleInputChange} placeholder="e.g. Travel Card" style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)'}} />
              </label>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                <button type="button" onClick={() => setShowAddForm(false)} style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'transparent', color: 'var(--text-primary)', cursor: 'pointer', fontWeight: 600 }}>
                  Cancel
                </button>
                <button type="submit" style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--jm-dark-blue)', color: 'white', cursor: 'pointer', fontWeight: 600 }}>
                  Save Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
