import React, { useState } from 'react';
import { CreditCard, ShieldCheck, TrendingUp, BarChart2, CheckCircle, HelpCircle, Activity } from 'lucide-react';

export default function Banque() {
  // Virtual Card customizer states
  const [cardType, setCardType] = useState('Débit'); // Débit, Crédit, Prépayé
  const [cardColor, setCardColor] = useState('purple'); // purple, emerald, blue, sunset
  const [cardLimit, setCardLimit] = useState(5000);
  const [cardFreeze, setCardFreeze] = useState(false);

  // Credit score state
  const [creditScore, setCreditScore] = useState(742);
  const [simulatedRisk, setSimulatedRisk] = useState('Très Faible');

  // P2P Loans Matcher
  const p2pLoans = [
    { id: 1, borrower: 'PME Agro-Écologique', amount: '$15,000', return: '8.5% APY', score: 'A+', ethical: '98%', match: '96%' },
    { id: 2, borrower: 'Fintech Mobile Money', amount: '$25,000', return: '9.2% APY', score: 'A', ethical: '91%', match: '89%' },
    { id: 3, borrower: 'Projet Coworking Local', amount: '$8,000', return: '7.8% APY', score: 'B+', ethical: '95%', match: '93%' },
  ];

  // Bank accounts
  const bankAccounts = [
    { name: 'Compte Courant Principal', number: 'FR76 3000 6000 1234 5678 901', balance: '$25,362.36', type: 'Courant' },
    { name: 'Compte Épargne Placement', number: 'FR76 3000 6000 9876 5432 109', balance: '$82,412.12', type: 'Épargne' },
    { name: 'Portefeuille BaaS Particulier', number: 'BaaS-CP-9021', balance: '$5,695.20', type: 'Virtuel' },
  ];

  // Color helper
  const getCardGradient = () => {
    switch (cardColor) {
      case 'emerald':
        return 'linear-gradient(135deg, #051C14 0%, #00E676 100%)';
      case 'blue':
        return 'linear-gradient(135deg, #031525 0%, #00B0FF 100%)';
      case 'sunset':
        return 'linear-gradient(135deg, #1C0A15 0%, #FF5252 50%, #7C4DFF 100%)';
      case 'purple':
      default:
        return 'linear-gradient(135deg, #0D061A 0%, #7C4DFF 100%)';
    }
  };

  const getBorderColor = () => {
    switch (cardColor) {
      case 'emerald': return 'rgba(0, 230, 118, 0.4)';
      case 'blue': return 'rgba(0, 176, 255, 0.4)';
      case 'sunset': return 'rgba(255, 82, 82, 0.4)';
      case 'purple':
      default: return 'rgba(124, 77, 255, 0.4)';
    }
  };

  const changeCreditScore = (offset) => {
    const next = Math.max(300, Math.min(850, creditScore + offset));
    setCreditScore(next);
    if (next > 750) setSimulatedRisk('Très Faible');
    else if (next > 650) setSimulatedRisk('Faible');
    else if (next > 550) setSimulatedRisk('Modéré');
    else setSimulatedRisk('Élevé');
  };

  return (
    <div style={{ padding: '10px 0', width: '100%' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Services Bancaires & BaaS</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Gérez vos comptes bancaires d'Open-Banking, configurez vos cartes virtuelles et accédez au scoring IA.
        </p>
      </div>

      <div className="dashboard-grid">
        
        {/* Left: Card Customizer & Accounts List */}
        <div className="col-8" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Card Customizer Widget */}
          <div className="glass-card">
            <h3 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Générateur de Carte Virtuelle Évolutive IA</h3>
            
            <div className="dashboard-grid" style={{ alignItems: 'center' }}>
              {/* Virtual Card Rendering */}
              <div className="col-6" style={{ display: 'flex', justifyContent: 'center' }}>
                <div style={{
                  width: '320px',
                  height: '190px',
                  borderRadius: '16px',
                  background: getCardGradient(),
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  border: '1px solid',
                  borderColor: getBorderColor(),
                  boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
                  filter: cardFreeze ? 'grayscale(0.8) brightness(0.6)' : 'none',
                  transition: 'all 0.3s ease',
                  overflow: 'hidden'
                }}>
                  {/* Glowing light effect inside card */}
                  <div style={{
                    position: 'absolute',
                    top: '-50px',
                    left: '-50px',
                    width: '150px',
                    height: '150px',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
                    pointerEvents: 'none'
                  }} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ fontSize: '1.1rem', fontWeight: '800', fontStyle: 'italic', letterSpacing: '1px' }}>
                      Crescent Pay
                    </div>
                    <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1px', background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px' }}>
                      {cardType}
                    </span>
                  </div>

                  {/* Chip and Contactless logo */}
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <div style={{ width: '36px', height: '26px', background: 'linear-gradient(135deg, #d4af37, #f3e5ab)', borderRadius: '4px' }} />
                    <div style={{ fontSize: '1.1rem', opacity: 0.7 }}>📡</div>
                  </div>

                  <div>
                    <div style={{ fontSize: '1.1rem', fontFamily: 'monospace', letterSpacing: '2px', wordSpacing: '4px', marginBottom: '8px' }}>
                      ••••  ••••  ••••  5678
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                      <span>SILVANO NGOUANET</span>
                      <span>EXP: 06/31</span>
                    </div>
                  </div>
                  
                  {cardFreeze && (
                    <div style={{
                      position: 'absolute',
                      top: '0', left: '0', right: '0', bottom: '0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(0,0,0,0.4)',
                      fontSize: '1rem',
                      fontWeight: '700',
                      color: 'var(--neon-red)',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}>
                      [ Carte Gelée ]
                    </div>
                  )}
                </div>
              </div>

              {/* Card Options controls */}
              <div className="col-6" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {/* Type Selection */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Type de Produit Bancaire</label>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {['Débit', 'Crédit', 'Prépayé'].map(t => (
                      <button 
                        key={t}
                        onClick={() => setCardType(t)}
                        style={{
                          flex: 1,
                          padding: '6px',
                          borderRadius: '6px',
                          border: '1px solid',
                          borderColor: cardType === t ? 'var(--neon-blue)' : 'var(--border-color)',
                          background: cardType === t ? 'rgba(0, 176, 255, 0.1)' : 'rgba(255,255,255,0.02)',
                          color: '#fff',
                          fontSize: '0.8rem',
                          cursor: 'pointer'
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color/Theme Selector */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Design & Thème Lumineux</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {[
                      { name: 'purple', bg: '#7C4DFF' },
                      { name: 'emerald', bg: '#00E676' },
                      { name: 'blue', bg: '#00B0FF' },
                      { name: 'sunset', bg: '#FF5252' },
                    ].map(c => (
                      <button 
                        key={c.name}
                        onClick={() => setCardColor(c.name)}
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          background: c.bg,
                          border: cardColor === c.name ? '2px solid #fff' : 'none',
                          cursor: 'pointer',
                          boxShadow: '0 0 5px rgba(0,0,0,0.3)'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Limits Slider */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Limite Mensuelle</span>
                    <span style={{ color: '#fff', fontWeight: '700' }}>${cardLimit}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1000" 
                    max="20000" 
                    step="1000" 
                    value={cardLimit} 
                    onChange={(e) => setCardLimit(e.target.value)} 
                    style={{ width: '100%', cursor: 'pointer' }}
                  />
                </div>

                {/* Freeze Button */}
                <button 
                  onClick={() => setCardFreeze(!cardFreeze)}
                  className="btn-secondary" 
                  style={{
                    justifyContent: 'center', 
                    fontSize: '0.8rem',
                    color: cardFreeze ? 'var(--neon-green)' : 'var(--neon-red)',
                    borderColor: cardFreeze ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 82, 82, 0.2)',
                    padding: '8px 12px'
                  }}
                >
                  {cardFreeze ? 'Activer la Carte' : 'Geler la Carte instantanément'}
                </button>
              </div>
            </div>
          </div>

          {/* Accounts List (Open Banking) */}
          <div className="glass-card">
            <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Agrégation Multicompte Open Banking</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {bankAccounts.map((acc, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  padding: '14px 18px',
                  borderRadius: '12px'
                }}>
                  <div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span className="badge badge-blue" style={{ fontSize: '0.6rem' }}>{acc.type}</span>
                      <strong style={{ fontSize: '0.9rem', color: '#fff' }}>{acc.name}</strong>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px', fontFamily: 'monospace' }}>
                      {acc.number}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--neon-green)' }}>{acc.balance}</div>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Mise à jour : en direct</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right: Credit Score & P2P Loans */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Credit Scoring Module */}
          <div className="glass-card" style={{ textAlign: 'center', position: 'relative' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '16px', textAlign: 'left' }}>Scoring Crédit IA</h3>
            
            <div style={{
              position: 'relative',
              width: '140px',
              height: '140px',
              margin: '0 auto 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0, 176, 255, 0.05) 0%, transparent 70%)',
              border: '3px solid rgba(255,255,255,0.03)'
            }}>
              {/* Central text */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '2.2rem', fontWeight: '800', color: creditScore > 700 ? 'var(--neon-green)' : 'var(--neon-blue)' }}>
                  {creditScore}
                </span>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Score IA
                </span>
              </div>

              {/* Ring Indicator */}
              <div style={{
                position: 'absolute',
                top: '-4px', left: '-4px', right: '-4px', bottom: '-4px',
                borderRadius: '50%',
                border: '4px solid transparent',
                borderTopColor: creditScore > 700 ? 'var(--neon-green)' : 'var(--neon-blue)',
                transform: `rotate(${((creditScore - 300) / 550) * 270}deg)`,
                transition: 'transform 0.5s ease'
              }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', padding: '0 16px', marginBottom: '12px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Niveau de risque :</span>
              <strong style={{ color: creditScore > 700 ? 'var(--neon-green)' : 'var(--neon-blue)' }}>{simulatedRisk}</strong>
            </div>

            {/* Test scoring impact buttons */}
            <div style={{
              display: 'flex', 
              gap: '8px', 
              justifyContent: 'center',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '12px'
            }}>
              <button 
                onClick={() => changeCreditScore(15)}
                style={{
                  background: 'rgba(0, 230, 118, 0.1)',
                  color: 'var(--neon-green)',
                  border: '1px solid rgba(0, 230, 118, 0.3)',
                  padding: '4px 8px',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                Paiement Anticipé (+15)
              </button>
              <button 
                onClick={() => changeCreditScore(-25)}
                style={{
                  background: 'rgba(255, 82, 82, 0.1)',
                  color: 'var(--neon-red)',
                  border: '1px solid rgba(255, 82, 82, 0.3)',
                  padding: '4px 8px',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                Retard (-25)
              </button>
            </div>
          </div>

          {/* P2P Smart Loans matching */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1rem', marginBottom: '12px' }}>Prêts P2P & Rendements</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Participez au financement direct d'entreprises validées avec notation éthique.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {p2pLoans.map(loan => (
                <div key={loan.id} style={{
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  padding: '12px',
                  fontSize: '0.8rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', marginBottom: '4px' }}>
                    <span style={{ color: '#fff' }}>{loan.borrower}</span>
                    <span style={{ color: 'var(--neon-green)' }}>{loan.return}</span>
                  </div>
                  <div style={{ display: 'flex', justifyBetween: 'space-between', fontSize: '0.7rem', color: 'var(--text-secondary)', width: '100%', marginBottom: '8px' }}>
                    <span>Montant : {loan.amount}</span>
                    <span style={{ margin: '0 6px' }}>|</span>
                    <span>Note : {loan.score}</span>
                    <span style={{ margin: '0 6px' }}>|</span>
                    <span>Éthique : {loan.ethical}</span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--neon-blue)', fontWeight: '600' }}>
                      Affinité Match IA: {loan.match}
                    </span>
                    <button 
                      onClick={() => alert(`Financement de ${loan.borrower} initié.`)}
                      style={{
                        background: 'var(--neon-blue)',
                        color: '#000',
                        border: 'none',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontWeight: '700',
                        fontSize: '0.7rem',
                        cursor: 'pointer'
                      }}
                    >
                      Investir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Liquidity Forecast / Cash-Flow Predictive Widget */}
          <div className="glass-card" style={{ borderLeft: '3px solid var(--neon-blue)' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '10px' }}>
              <TrendingUp size={16} color="var(--neon-blue)" />
              <h4 style={{ fontSize: '0.9rem' }}>Prévision de Trésorerie IA</h4>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              Basé sur votre récurrence de facturation (Mtn, Orange, abonnements IA), l'IA prévoit un solde de trésorerie disponible de <strong>$21,450</strong> le mois prochain.
            </p>
            <div style={{ marginTop: '10px', display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.7rem' }}>
              <span className="badge badge-blue">Aucune Anomalie</span>
              <span style={{ color: 'var(--text-muted)' }}>Vérifié sur 60 jours</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
