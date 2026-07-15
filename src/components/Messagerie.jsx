import React, { useState } from 'react';
import { MessageSquare, Users, Sparkles, Send, MapPin, Mail, AlertTriangle, ArrowRight } from 'lucide-react';

export default function Messagerie() {
  const [selectedContact, setSelectedContact] = useState('Alex (Coloc)');
  const [activeChat, setActiveChat] = useState([
    { sender: 'Alex', text: "Salut ! Tu as payé le loyer de ce mois-ci ?", time: '10:24' },
    { sender: 'Vous', text: "Oui, je l'ai envoyé ce matin via Crescent Pay en direct.", time: '10:25' },
    { sender: 'Alex', text: "Super rapide ! On s'arrange pour les charges plus tard ?", time: '10:26' },
  ]);
  const [typedMsg, setTypedMsg] = useState('');

  // Negotiation states
  const [targetPrice, setTargetPrice] = useState('120');
  const [negoStatus, setNegoStatus] = useState('idle'); // idle, progress, success
  const [negoLogs, setNegoLogs] = useState([]);

  // Mock Gmail/Outlook feed
  const emails = [
    { source: 'Gmail', subject: 'Notification Facture Stripe', summary: 'Paiement récurrent de $20.00 réussi.', time: 'Il y a 10m' },
    { source: 'Outlook', subject: 'Proposition de financement P2P', summary: 'Nouveau matching IA disponible pour vos placements.', time: 'Il y a 1h' },
  ];

  // Financial Stories (24h)
  const stories = [
    { title: 'Budget +5%', color: 'var(--neon-green)', user: 'Silvano' },
    { title: 'Achat SOL', color: 'var(--neon-blue)', user: 'Maud' },
    { title: 'Split Dîner', color: 'var(--neon-purple)', user: 'Durel' },
    { title: 'Alerte Gaz', color: 'var(--neon-red)', user: 'System' },
  ];

  const handleSendText = (e) => {
    e.preventDefault();
    if (!typedMsg.trim()) return;
    setActiveChat(prev => [...prev, { sender: 'Vous', text: typedMsg, time: '10:28' }]);
    setTypedMsg('');
  };

  const startNegotiation = () => {
    setNegoStatus('progress');
    setNegoLogs(['Recherche du meilleur taux d\'échange...']);
    
    setTimeout(() => {
      setNegoLogs(prev => [...prev, 'Négociation initiée avec le broker Crescent...']);
    }, 800);

    setTimeout(() => {
      setNegoLogs(prev => [...prev, 'Taux intermédiaire repéré à $120.45.']);
    }, 1600);

    setTimeout(() => {
      setNegoStatus('success');
      setNegoLogs(prev => [...prev, 'Négociation conclue avec succès !']);
    }, 2400);
  };

  return (
    <div style={{ padding: '10px 0', width: '100%' }}>
      
      {/* 24h Financial Stories Dashboard */}
      <div style={{
        display: 'flex',
        gap: '16px',
        background: 'rgba(255,255,255,0.01)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '12px 20px',
        marginBottom: '24px',
        overflowX: 'auto',
        alignItems: 'center'
      }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginRight: '10px', minWidth: '90px' }}>
          <strong>Stories Budget (24h) :</strong>
        </div>
        {stories.map((st, i) => (
          <div 
            key={i} 
            onClick={() => alert(`Story de ${st.user} : "${st.title}"`)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              minWidth: '70px'
            }}
          >
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              border: `2px solid ${st.color}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255,255,255,0.03)',
              fontSize: '0.9rem',
              fontWeight: '800'
            }} className="animate-pulse-glow">
              {st.user.substring(0, 2)}
            </div>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {st.title}
            </span>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="dashboard-grid">
        
        {/* Left: Chat Window */}
        <div className="col-8">
          <div className="glass-card" style={{
            height: '440px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '1px solid var(--border-color)'
          }}>
            {/* Chat header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '12px',
              marginBottom: '12px'
            }}>
              <div>
                <h4 style={{ fontSize: '1rem', color: '#fff' }}>{selectedContact}</h4>
                <span style={{ fontSize: '0.7rem', color: 'var(--neon-green)' }}>● Messagerie sécurisée chiffrée</span>
              </div>
              <span className="badge badge-green" style={{ fontSize: '0.6rem' }}>ZK-Shield</span>
            </div>

            {/* Messages body */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              paddingRight: '6px'
            }}>
              {activeChat.map((msg, i) => (
                <div 
                  key={i} 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: msg.sender === 'Vous' ? 'flex-end' : 'flex-start'
                  }}
                >
                  <div style={{
                    background: msg.sender === 'Vous' ? 'rgba(0, 176, 255, 0.15)' : 'rgba(255,255,255,0.03)',
                    border: '1px solid',
                    borderColor: msg.sender === 'Vous' ? 'rgba(0, 176, 255, 0.3)' : 'var(--border-color)',
                    padding: '10px 14px',
                    borderRadius: msg.sender === 'Vous' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                    maxWidth: '75%',
                    fontSize: '0.8rem'
                  }}>
                    {msg.text}
                  </div>
                  <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginTop: '2px', padding: '0 4px' }}>
                    {msg.time}
                  </span>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendText} style={{ display: 'flex', gap: '8px', borderTop: '1px solid var(--border-color)', paddingTop: '12px', marginTop: '12px' }}>
              <input 
                type="text" 
                value={typedMsg}
                onChange={(e) => setTypedMsg(e.target.value)}
                placeholder="Écrivez un message sécurisé..." 
                style={{ flex: 1, padding: '10px', fontSize: '0.8rem' }} 
              />
              <button type="submit" className="btn-primary" style={{ padding: '0 16px' }}>
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>

        {/* Right: Negotiation Mode & Emails Summary */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Mode Négociation Bot */}
          <div className="glass-card" style={{ border: '1px solid rgba(0, 230, 118, 0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <Sparkles size={18} color="var(--neon-green)" />
              <h3 style={{ fontSize: '1rem' }}>Bot de Négociation</h3>
            </div>

            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Configurez le bot pour négocier des transactions ou des frais automatiquement.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Cible d'échange ($ / EUR)</label>
                <input 
                  type="number" 
                  value={targetPrice} 
                  onChange={(e) => setTargetPrice(e.target.value)} 
                  style={{ padding: '8px', fontSize: '0.8rem' }} 
                />
              </div>

              <button 
                onClick={startNegotiation} 
                disabled={negoStatus === 'progress'}
                className="btn-green" 
                style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem', padding: '8px 12px' }}
              >
                {negoStatus === 'progress' ? 'Négociation...' : 'Lancer le Bot Négociateur'}
              </button>

              {negoLogs.length > 0 && (
                <div style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  padding: '8px 12px',
                  fontSize: '0.7rem',
                  fontFamily: 'monospace',
                  maxHeight: '120px',
                  overflowY: 'auto'
                }}>
                  {negoLogs.map((log, index) => (
                    <div key={index} style={{ marginBottom: '4px', color: index === negoLogs.length - 1 ? 'var(--neon-green)' : 'var(--text-secondary)' }}>
                      &gt; {log}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Email summaries */}
          <div className="glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <Mail size={16} color="var(--neon-blue)" />
              <h3 style={{ fontSize: '1rem' }}>Synthèse Emails (IA)</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {emails.map((m, i) => (
                <div key={i} style={{
                  padding: '10px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  fontSize: '0.75rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', marginBottom: '4px' }}>
                    <span style={{ color: m.source === 'Gmail' ? 'var(--neon-red)' : 'var(--neon-blue)' }}>
                      {m.source}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>{m.time}</span>
                  </div>
                  <strong style={{ color: '#fff' }}>{m.subject}</strong>
                  <p style={{ color: 'var(--text-secondary)', marginTop: '4px', lineHeight: '1.3' }}>
                    {m.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
