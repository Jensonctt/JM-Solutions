import { useData, Card } from '../../context/DataContext';
import { Plus } from 'lucide-react';

export default function MyCardsWidget() {
  const { cards } = useData();

  return (
    <div className="widget-card" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="widget-header">
        <h3 className="widget-title">My Cards</h3>
        <button style={{ 
          background: 'none', border: 'none', cursor: 'pointer', 
          display: 'flex', alignItems: 'center', gap: '4px',
          color: 'var(--jm-dark-blue)', fontWeight: 600, fontSize: '14px'
        }}>
          <Plus size={16} /> Add Card
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {cards.map((card: Card) => (
          <div key={card.id} style={{
            background: 'linear-gradient(135deg, var(--jm-dark-blue) 0%, var(--jm-light-blue) 100%)',
            borderRadius: '12px',
            padding: '20px',
            color: 'white',
            boxShadow: '0 8px 16px rgba(46, 58, 140, 0.2)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Minimal Background pattern */}
            <div style={{
              position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px',
              borderRadius: '50%', background: 'rgba(255,255,255,0.1)'
            }}></div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
              <div style={{ fontWeight: 600, fontSize: '16px', letterSpacing: '1px' }}>
                {card.cardType.toUpperCase()}
              </div>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5.5 5.5A.5.5 0 0 1 6 5h12a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5v-13z" />
                <path d="M12 9v6" /><path d="M8 12h8" />
              </svg>
            </div>
            
            <div style={{ fontSize: '18px', letterSpacing: '2px', marginBottom: '16px', fontFamily: 'monospace' }}>
              {card.cardNumber}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', textTransform: 'uppercase', opacity: 0.9 }}>
              <div>
                <div style={{ fontSize: '10px', opacity: 0.7, marginBottom: '2px' }}>Cardholder Name</div>
                <div style={{ fontWeight: 600 }}>{card.cardholderName}</div>
              </div>
              <div>
                <div style={{ fontSize: '10px', opacity: 0.7, marginBottom: '2px' }}>Expiry</div>
                <div style={{ fontWeight: 600 }}>{card.expiryDate}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
