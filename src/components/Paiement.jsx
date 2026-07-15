import React, { useState } from 'react';
import { Send, QrCode, Group, Check, Users, Sparkles, RefreshCw, AlertCircle, PlayCircle } from 'lucide-react';

export default function Paiement() {
  const [payAmount, setPayAmount] = useState('28.98');
  const [payReason, setPayReason] = useState('Dîner de groupe');
  const [selectedRecipient, setSelectedRecipient] = useState({
    name: 'Johnsena',
    bank: 'Williams smith Johnsena',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80'
  });

  const recipients = [
    { name: 'Johnsena', bank: 'Williams smith Johnsena', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80' },
    { name: 'Jenny Wilson', bank: 'Platinum Card - 0948', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
    { name: 'Mike Jones', bank: 'Standard Savings - 8812', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
    { name: 'Robert', bank: 'Crypto Wallet ETH', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
  ];

  // Group split states
  const [splitGroup, setSplitGroup] = useState('Coloc'); // Coloc, Famille, Startup
  const [splitAmount, setSplitAmount] = useState('120.00');
  const [groupMembers, setGroupMembers] = useState([
    { name: 'Alex', active: true },
    { name: 'Silvano', active: true },
    { name: 'Maud', active: true },
    { name: 'Durel', active: false },
  ]);

  // AI Subscriptions
  const subscriptions = [
    { name: 'Claude AI (Anthropic)', cost: '$20.00', date: '9 Juil - 14:30', status: 'Payé', icon: '🤖' },
    { name: 'Grok AI (xAI)', cost: '$16.00', date: '11 Juil - 09:12', status: 'Payé', icon: '🌌' },
    { name: 'ChatGPT Plus (OpenAI)', cost: '$20.00', date: '12 Juil - 22:00', status: 'Payé', icon: '🧠' },
    { name: 'Spotify Premium', cost: '$10.99', date: 'Prochain : 18 Juil', status: 'En attente', icon: '🎵' },
    { name: 'Netflix UHD', cost: '$19.99', date: 'Prochain : 24 Juil', status: 'En attente', icon: '🎬' },
  ];

  // Keyboard handler
  const pressKey = (key) => {
    if (key === 'clear') {
      setPayAmount('0');
      return;
    }
    if (key === 'backspace') {
      if (payAmount.length <= 1) {
        setPayAmount('0');
      } else {
        setPayAmount(payAmount.slice(0, -1));
      }
      return;
    }
    if (key === '.') {
      if (!payAmount.includes('.')) {
        setPayAmount(payAmount + '.');
      }
      return;
    }
    if (payAmount === '0') {
      setPayAmount(key);
    } else {
      setPayAmount(payAmount + key);
    }
  };

  const handleConfirmPayment = () => {
    alert(`Paiement de $${payAmount} envoyé avec succès à ${selectedRecipient.name} pour: "${payReason}" !`);
    setPayAmount('0');
  };

  // Group split calculations
  const activeMembersCount = groupMembers.filter(m => m.active).length;
  const splitResult = activeMembersCount > 0 ? (parseFloat(splitAmount) / activeMembersCount).toFixed(2) : '0.00';

  const toggleMember = (index) => {
    const updated = [...groupMembers];
    updated[index].active = !updated[index].active;
    setGroupMembers(updated);
  };

  return (
    <div style={{ padding: '10px 0', width: '100%' }}>
      {/* Top title */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Centre de Paiement & Transferts</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Initier des transferts instantanés, gérer les factures collectives et abonnements.</p>
      </div>

      <div className="dashboard-grid">
        {/* Col 1: Interactive Pay Keyboard (Paying money Mockup) */}
        <div className="col-4">
          <div className="glass-card" style={{
            padding: '24px',
            border: '1px solid rgba(0, 230, 118, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            alignItems: 'center',
            position: 'relative'
          }}>
            {/* Payee header */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>Paiement en Cours</span>
              <img 
                src={selectedRecipient.avatar} 
                alt={selectedRecipient.name} 
                style={{ width: '64px', height: '64px', borderRadius: '50%', border: '2px solid var(--neon-blue)', marginBottom: '10px' }} 
              />
              <h4 style={{ fontSize: '1.1rem' }}>{selectedRecipient.name}</h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{selectedRecipient.bank}</p>
            </div>

            {/* Display Screen */}
            <div style={{
              width: '100%',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '16px',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '2.5rem', fontWeight: '800', color: '#fff', letterSpacing: '-1px' }}>
                ${payAmount}
              </span>
              <div style={{ marginTop: '8px' }}>
                <input 
                  type="text" 
                  value={payReason} 
                  onChange={(e) => setPayReason(e.target.value)} 
                  placeholder="Motif de transfert"
                  style={{
                    width: '100%', 
                    background: 'transparent', 
                    border: 'none', 
                    textAlign: 'center', 
                    fontSize: '0.8rem', 
                    color: 'var(--text-secondary)',
                    padding: '4px'
                  }} 
                />
              </div>
            </div>

            {/* Numeric Keypad Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '14px',
              width: '100%',
              marginTop: '10px'
            }}>
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'backspace'].map((key) => (
                <button
                  key={key}
                  onClick={() => pressKey(key)}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    padding: '12px 0',
                    borderRadius: '8px',
                    fontSize: '1.2rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                >
                  {key === 'backspace' ? '⌫' : key}
                </button>
              ))}
            </div>

            {/* Proceed button */}
            <button 
              onClick={handleConfirmPayment}
              className="btn-green animate-pulse-glow" 
              style={{ width: '100%', justifyContent: 'center', height: '48px', marginTop: '10px' }}
            >
              Envoyer <Send size={16} />
            </button>
          </div>
        </div>

        {/* Col 2: Recipients List & Contactless QR & Split groups */}
        <div className="col-8" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Payees Selector / Quick list */}
          <div className="glass-card">
            <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Bénéficiaires Récents</h3>
            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
              {recipients.map((rec, i) => (
                <div 
                  key={i} 
                  onClick={() => setSelectedRecipient(rec)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: selectedRecipient.name === rec.name ? 'rgba(0, 176, 255, 0.1)' : 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid',
                    borderColor: selectedRecipient.name === rec.name ? 'var(--neon-blue)' : 'var(--border-color)',
                    cursor: 'pointer',
                    minWidth: '100px',
                    transition: 'all 0.2s'
                  }}
                >
                  <img src={rec.avatar} alt={rec.name} style={{ width: '40px', height: '40px', borderRadius: '50%', marginBottom: '8px' }} />
                  <span style={{ fontSize: '0.8rem', fontWeight: '600', whiteSpace: 'nowrap' }}>{rec.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Group Payments / Split billing */}
          <div className="glass-card">
            <div style={{ display: 'flex', justifyBetween: 'space-between', alignItems: 'center', marginBottom: '18px', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={18} color="var(--neon-purple)" />
                <h3 style={{ fontSize: '1.1rem' }}>Groupes Intelligents & Auto-Split</h3>
              </div>
              <div style={{
                display: 'flex',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '6px',
                padding: '2px',
                border: '1px solid var(--border-color)'
              }}>
                {['Coloc', 'Famille', 'Startup'].map(g => (
                  <button 
                    key={g} 
                    onClick={() => setSplitGroup(g)}
                    style={{
                      background: splitGroup === g ? 'rgba(255,255,255,0.08)' : 'transparent',
                      border: 'none',
                      color: splitGroup === g ? '#fff' : 'var(--text-secondary)',
                      padding: '4px 10px',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      cursor: 'pointer'
                    }}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="dashboard-grid" style={{ gap: '16px' }}>
              <div className="col-6" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Montant Total de la Facture ($)</label>
                  <input 
                    type="number" 
                    value={splitAmount} 
                    onChange={(e) => setSplitAmount(e.target.value)} 
                    style={{ width: '100%', padding: '10px' }} 
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Membres inclus dans le partage</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {groupMembers.map((member, i) => (
                      <button 
                        key={i}
                        type="button"
                        onClick={() => toggleMember(i)}
                        style={{
                          background: member.active ? 'rgba(124, 77, 255, 0.15)' : 'rgba(255,255,255,0.02)',
                          border: '1px solid',
                          borderColor: member.active ? 'var(--neon-purple)' : 'var(--border-color)',
                          color: member.active ? '#fff' : 'var(--text-secondary)',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        {member.name} {member.active ? '✓' : '+'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-6" style={{
                background: 'rgba(124, 77, 255, 0.04)',
                border: '1px solid rgba(124, 77, 255, 0.15)',
                borderRadius: '12px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center'
              }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Part individuelle ({splitGroup})</span>
                <span style={{ fontSize: '2.2rem', fontWeight: '800', color: 'var(--neon-purple)', margin: '8px 0' }}>
                  ${splitResult}
                </span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  Basé sur {activeMembersCount} membre(s) sélectionné(s) sur {groupMembers.length}.
                </span>
                <button 
                  onClick={() => alert(`Demandes de split envoyées pour un montant de $${splitResult} chacun.`)}
                  className="btn-primary" 
                  style={{ marginTop: '16px', padding: '8px 16px', fontSize: '0.8rem' }}
                >
                  Demander le split automatique
                </button>
              </div>
            </div>
          </div>

          {/* AI Subscriptions Tracker & Streaming payments */}
          <div className="glass-card">
            <div style={{ display: 'flex', justifyBetween: 'space-between', alignItems: 'center', marginBottom: '16px', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={18} color="var(--neon-blue)" />
                <h3 style={{ fontSize: '1.1rem' }}>Abonnements IA & Streaming Validés</h3>
              </div>
              <span className="badge badge-blue">Intégration API</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {subscriptions.map((sub, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  fontSize: '0.85rem'
                }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.4rem' }}>{sub.icon}</span>
                    <div>
                      <strong style={{ color: 'var(--text-primary)' }}>{sub.name}</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{sub.date}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div>
                      <div style={{ fontWeight: '700' }}>{sub.cost}</div>
                      <span style={{
                        fontSize: '0.7rem',
                        color: sub.status === 'Payé' ? 'var(--neon-green)' : 'var(--text-secondary)'
                      }}>{sub.status}</span>
                    </div>
                    <button 
                      onClick={() => alert(`Abonnement ${sub.name} géré via smart contract.`)}
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--border-color)',
                        color: '#fff',
                        padding: '6px 10px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.75rem'
                      }}
                    >
                      Gérer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contactless QR flow simulation widget */}
        <div className="col-12">
          <div className="glass-card" style={{
            background: 'linear-gradient(135deg, rgba(0, 176, 255, 0.05) 0%, rgba(0, 230, 118, 0.05) 100%)',
            border: '1px dashed var(--neon-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                background: 'rgba(0, 176, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                <QrCode size={36} color="var(--neon-blue)" />
                <div style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: 'var(--neon-green)'
                }} className="animate-pulse-glow" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.05rem', color: '#fff' }}>Paiement Sans Contact QR Lumineux</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Affichez le QR Code dynamique ou approchez votre appareil d'un terminal marchand pour payer instantanément.
                </p>
              </div>
            </div>
            <button 
              onClick={() => alert("Génération du QR Code de transaction unique crypté...")}
              className="btn-primary animate-pulse-glow" 
              style={{ gap: '6px' }}
            >
              <QrCode size={16} /> Générer QR Marchand
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
