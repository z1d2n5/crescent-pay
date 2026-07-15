import React, { useState } from 'react';
import { Play, Pause, Video, ShoppingBag, Volume2, UserCheck, MessageSquare, Shield, Share2 } from 'lucide-react';

export default function Streaming() {
  const [playingVideo, setPlayingVideo] = useState(null);
  const [videoProgress, setVideoProgress] = useState(40);
  const [liveChat, setLiveChat] = useState([
    { user: 'Silvano', msg: 'Est-ce que le Layer 2 de Crescent supporte les NFTs ?' },
    { user: 'Admin IA', msg: 'Oui, transfert en moins de 10ms avec quasi-zéro frais.' },
    { user: 'Durel', msg: 'Achat du pack de formation initié !' }
  ]);
  const [newMsg, setNewMsg] = useState('');

  // Mock videos
  const videos = [
    { id: 1, title: 'Comprendre la tokenisation d\'actifs réels (RWA)', duration: '12:45', author: 'Durel Mail', category: 'Blockchain', views: '2.4K', url: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=400&q=80' },
    { id: 2, title: 'Optimiser son score de crédit avec l\'Open Banking', duration: '08:20', author: 'Crescent Advisor', category: 'Finance', views: '1.8K', url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=400&q=80' },
    { id: 3, title: 'Introduction aux Smart Contracts de Logistique', duration: '15:10', author: 'AlphaMind R&D', category: 'Tech', views: '920', url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=400&q=80' },
  ];

  // Live shopping products
  const products = [
    { id: 1, name: 'Pack Investisseur Immo Tokenisé', price: '$99.00', desc: '0.01% de part de propriété à Paris', stock: '5 restants', gain: '+8.2% APY' },
    { id: 2, name: 'Formation Algorithmique Trading', price: '$49.00', desc: 'Configurez votre premier bot IA', stock: 'Illimité', gain: 'Technique' },
  ];

  const handleSendMsg = (e) => {
    e.preventDefault();
    if (!newMsg) return;
    setLiveChat(prev => [...prev, { user: 'Vous', msg: newMsg }]);
    setNewMsg('');
  };

  const handleBuyProduct = (product) => {
    alert(`Achat de: "${product.name}" pour ${product.price} complété par micropaiement !`);
  };

  return (
    <div style={{ padding: '10px 0', width: '100%' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Streaming Financier & Éducation</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Formez-vous avec nos flux vidéos, participez aux sessions de live-shopping et partagez vos portefeuilles lors d'appels sécurisés.
        </p>
      </div>

      <div className="dashboard-grid">
        
        {/* Left Col: Live Video Conference with Portfolio Overlay & Chat */}
        <div className="col-8" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Main Player Screen / Conference Overlay */}
          <div className="glass-card" style={{ padding: '0', overflow: 'hidden', position: 'relative' }}>
            <div style={{
              width: '100%',
              height: '380px',
              background: '#0D0E15',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              
              {/* Active Stream representation */}
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" 
                alt="Stream Presenter"
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} 
              />

              {/* Glowing LIVE Tag */}
              <div style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                background: 'var(--neon-red)',
                color: '#fff',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '0.7rem',
                fontWeight: '800',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                boxShadow: '0 0 10px var(--neon-red-glow)'
              }} className="animate-pulse-glow">
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#fff' }} /> LIVE
              </div>

              {/* Financial Portfolio Overlay (Screenshot 4 concept) */}
              <div style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                right: '16px',
                background: 'rgba(8, 9, 12, 0.85)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                border: '1px solid rgba(0, 176, 255, 0.25)',
                padding: '12px 18px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--neon-green)' }} className="animate-pulse-glow" />
                  <div>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Portefeuille Partagé</span>
                    <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#fff' }}>$25,362.36</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>BTC:</span> <strong style={{ color: 'var(--neon-green)' }}>1.450</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>ETH:</span> <strong style={{ color: '#fff' }}>4.820</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>SOL:</span> <strong style={{ color: 'var(--neon-blue)' }}>42.15</strong>
                  </div>
                </div>

                <button 
                  onClick={() => alert("Partage d'écran étendu crypté activé.")}
                  style={{
                    background: 'rgba(0, 176, 255, 0.15)',
                    color: 'var(--neon-blue)',
                    border: '1px solid rgba(0, 176, 255, 0.3)',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '0.7rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Share2 size={12} /> Partager
                </button>
              </div>

              {/* Controls bar overlay */}
              <div style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                display: 'flex',
                gap: '8px'
              }}>
                <button style={{ background: 'rgba(0,0,0,0.6)', border: 'none', color: '#fff', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                  <Volume2 size={16} />
                </button>
                <button style={{ background: 'rgba(0,0,0,0.6)', border: 'none', color: '#fff', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                  <UserCheck size={16} />
                </button>
              </div>
            </div>

            {/* Title / Description */}
            <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: '1.1rem' }}>R&D Crescent Pay - Intégration des APIs et Marchés Algorithmiques</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Hébergé par <strong>Silvano Ngouanet</strong> • 120 spectateurs actifs
              </p>
            </div>
          </div>

          {/* Educational Video Feed List */}
          <div className="glass-card">
            <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Bibliothèque Éducative Web3 Finance</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {videos.map(vid => (
                <div key={vid.id} style={{
                  display: 'flex',
                  gap: '16px',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  padding: '10px',
                  alignItems: 'center',
                  transition: 'all 0.2s',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--neon-blue)'}
                onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
                onClick={() => { setPlayingVideo(vid); alert(`Lecture de : ${vid.title}`); }}
                >
                  <img src={vid.url} alt={vid.title} style={{ width: '80px', height: '60px', borderRadius: '6px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <span className="badge badge-blue" style={{ fontSize: '0.55rem', padding: '2px 4px' }}>{vid.category}</span>
                    <h4 style={{ fontSize: '0.85rem', margin: '4px 0 2px' }}>{vid.title}</h4>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      Par {vid.author} • {vid.duration} • {vid.views} vues
                    </span>
                  </div>
                  <Play size={20} color="var(--neon-blue)" style={{ marginRight: '8px' }} />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Col: Live Shopping & Live chat */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Live Shopping widget */}
          <div className="glass-card" style={{ border: '1px solid rgba(124, 77, 255, 0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <ShoppingBag size={18} color="var(--neon-purple)" />
              <h3 style={{ fontSize: '1rem' }}>Live Shopping Financier</h3>
            </div>
            
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Achetez des fractions d'actifs réels en direct avec exécution smart contract instantanée.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {products.map(prod => (
                <div key={prod.id} style={{
                  background: 'rgba(124, 77, 255, 0.03)',
                  border: '1px solid rgba(124, 77, 255, 0.15)',
                  borderRadius: '10px',
                  padding: '12px',
                  fontSize: '0.8rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700' }}>
                    <span style={{ color: '#fff' }}>{prod.name}</span>
                    <span style={{ color: 'var(--neon-purple)' }}>{prod.price}</span>
                  </div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', margin: '4px 0 8px' }}>
                    {prod.desc}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.65rem', color: 'var(--neon-green)', fontWeight: '700' }}>
                      Rendement: {prod.gain}
                    </span>
                    <button 
                      onClick={() => handleBuyProduct(prod)}
                      className="btn-primary" 
                      style={{ padding: '6px 12px', fontSize: '0.7rem', background: 'var(--neon-purple)' }}
                    >
                      Acheter en 1-Clic
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Chat widget */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '320px' }}>
            <h3 style={{ fontSize: '0.95rem', marginBottom: '12px' }}>Chat en Direct</h3>
            
            {/* Messages box */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              paddingRight: '4px',
              marginBottom: '12px'
            }}>
              {liveChat.map((chat, i) => (
                <div key={i} style={{ fontSize: '0.75rem', lineHeight: '1.4' }}>
                  <strong style={{ 
                    color: chat.user === 'Admin IA' ? 'var(--neon-blue)' : chat.user === 'Vous' ? 'var(--neon-green)' : '#fff',
                    marginRight: '6px'
                  }}>
                    {chat.user}:
                  </strong>
                  <span style={{ color: 'var(--text-secondary)' }}>{chat.msg}</span>
                </div>
              ))}
            </div>

            {/* Input field */}
            <form onSubmit={handleSendMsg} style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="text" 
                value={newMsg}
                onChange={(e) => setNewMsg(e.target.value)}
                placeholder="Discutez en direct..." 
                style={{ flex: 1, padding: '8px', fontSize: '0.75rem', height: '34px' }} 
              />
              <button type="submit" className="btn-primary" style={{ padding: '0 12px', height: '34px' }}>
                Envoi
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
