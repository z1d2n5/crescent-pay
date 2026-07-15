import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownLeft, ShieldAlert, Zap, Layers, Cpu, Globe, Search, Bell, RefreshCw } from 'lucide-react';

export default function Accueil({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('Chains'); // Chains, Reports, History
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [tradingSpeed, setTradingSpeed] = useState(14);
  const [tradeLogs, setTradeLogs] = useState([
    { id: 1, pair: 'BTC/USDT', side: 'BUY', price: '64,250.00', qty: '0.045', speed: '12ms', status: 'Completed' },
    { id: 2, pair: 'ETH/USDT', side: 'SELL', price: '3,450.25', qty: '1.20', speed: '18ms', status: 'Completed' },
    { id: 3, pair: 'SOL/USDT', side: 'BUY', price: '142.10', qty: '10.50', speed: '24ms', status: 'Completed' },
  ]);

  // Handle auto trading logs simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const pairs = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'NEO/USDT', 'LTC/USDT'];
      const randomPair = pairs[Math.floor(Math.random() * pairs.length)];
      const randomSide = Math.random() > 0.5 ? 'BUY' : 'SELL';
      const randomPrice = (Math.random() * 5000 + 100).toFixed(2);
      const randomQty = (Math.random() * 5 + 0.1).toFixed(3);
      const randomSpeed = Math.floor(Math.random() * 40 + 8) + 'ms';
      
      setTradingSpeed(parseInt(randomSpeed));
      
      setTradeLogs(prev => [
        {
          id: Date.now(),
          pair: randomPair,
          side: randomSide,
          price: randomPrice,
          qty: randomQty,
          speed: randomSpeed,
          status: 'Completed'
        },
        ...prev.slice(0, 4)
      ]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Multi-chain wallet mock data
  const cryptoAssets = [
    { name: 'Bitcoin', symbol: 'BTC', price: '$64,120.40', balance: '1.450 BTC', value: '$92,974.58', change: '+2.4%', color: '#F7931A', validating: true },
    { name: 'Ethereum', symbol: 'ETH', price: '$3,425.10', balance: '4.820 ETH', value: '$16,508.98', change: '-0.8%', color: '#627EEA', validating: false },
    { name: 'Solana', symbol: 'SOL', price: '$144.50', balance: '42.15 SOL', value: '$6,090.67', change: '+5.7%', color: '#14F195', validating: true },
    { name: 'NEO', symbol: 'NEO', price: '$12.80', balance: '1,204 NEO', value: '$15,411.20', change: '+0.2%', color: '#00E599', validating: false },
  ];

  // Fiat balances
  const fiatBalances = [
    { currency: 'USD', value: '$5,695.20', label: 'Compte Personnel' },
    { currency: 'EUR', value: '€4,850.00', label: 'Épargne Voyage' },
    { currency: 'MAD', value: '54,200.00 DH', label: 'Frais Professionnels' },
  ];

  // Validator Node Influence (Screen 3 style)
  const validators = [
    { name: 'Validator Alpha', weight: 40, status: 'healthy', avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=alpha' },
    { name: 'Validator Beta', weight: 30, status: 'healthy', avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=beta' },
    { name: 'Slashed Node 1', weight: 25, status: 'slashed', avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=slashed' },
    { name: 'Validator Gamma', weight: 45, status: 'healthy', avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=gamma' },
    { name: 'Validator Delta', weight: 35, status: 'healthy', avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=delta' },
    { name: 'Involved Node X', weight: 55, status: 'warning', avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=warning' },
  ];

  return (
    <div style={{ padding: '10px 0', width: '100%' }}>
      {/* Search and Quick Info Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Tableau de bord principal</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Bienvenue sur Crescent Pay, Silvano.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
            <input 
              type="text" 
              placeholder="Recherche transaction, bénéficiaire..." 
              style={{ width: '280px', paddingLeft: '40px', paddingRight: '12px', height: '42px', fontSize: '0.85rem' }} 
            />
          </div>
          <button className="btn-secondary" style={{ padding: '0 12px', height: '42px' }}>
            <Bell size={18} />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="dashboard-grid">
        {/* Left Side: Balance, Chart & Quick actions */}
        <div className="col-8" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Main Balance Display */}
          <div className="glass-card" style={{
            position: 'relative',
            background: 'linear-gradient(135deg, rgba(12, 13, 20, 0.9) 0%, rgba(20, 22, 30, 0.7) 100%)',
            border: '1px solid rgba(0, 176, 255, 0.15)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Solde Global Unifié</p>
                <h1 style={{ fontSize: '42px', fontWeight: '800', marginTop: '6px', letterSpacing: '-0.5px' }}>
                  $125,362.36
                </h1>
                <p style={{ color: 'var(--neon-green)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                  <ArrowUpRight size={16} /> +1.89% <span style={{ color: 'var(--text-muted)' }}>aujourd'hui (+$2,310.50)</span>
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                <span className="badge badge-green">Compte Actif</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>Layer 2 - Gas: 0.002 Gwei</span>
              </div>
            </div>

            {/* Quick Action Buttons (Échanger, Investir, Paiement, Recevoir) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '12px',
              marginTop: '28px',
              paddingTop: '20px',
              borderTop: '1px solid var(--border-color)'
            }}>
              <button onClick={() => onNavigate('Paiement')} className="btn-primary" style={{ justifyContent: 'center', fontSize: '0.9rem' }}>
                <ArrowUpRight size={16} /> Paiement
              </button>
              <button onClick={() => onNavigate('Marketplace')} className="btn-secondary" style={{ justifyContent: 'center', fontSize: '0.9rem' }}>
                <Layers size={16} /> Échanger
              </button>
              <button onClick={() => onNavigate('Banque')} className="btn-secondary" style={{ justifyContent: 'center', fontSize: '0.9rem' }}>
                <Zap size={16} /> Investir
              </button>
              <button onClick={() => onNavigate('Paiement')} className="btn-secondary" style={{ justifyContent: 'center', color: 'var(--neon-green)', borderColor: 'rgba(0, 230, 118, 0.2)', fontSize: '0.9rem' }}>
                <ArrowDownLeft size={16} /> Recevoir
              </button>
            </div>
          </div>

          {/* Activity / SVG interactive Chart */}
          <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Activité Financière & Prévision de Trésorerie</h3>
              <div style={{
                display: 'flex',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '6px',
                padding: '2px',
                border: '1px solid var(--border-color)'
              }}>
                {['7d', '15d', '30d'].map(d => (
                  <button 
                    key={d}
                    style={{
                      background: d === '7d' ? 'rgba(255,255,255,0.08)' : 'transparent',
                      border: 'none',
                      color: d === '7d' ? '#fff' : 'var(--text-secondary)',
                      padding: '4px 10px',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      cursor: 'pointer'
                    }}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive SVG Chart */}
            <div style={{ width: '100%', height: '200px', position: 'relative' }}>
              <svg viewBox="0 0 500 200" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                <defs>
                  <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--neon-blue)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--neon-blue)" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="chartGlowGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--neon-green)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--neon-green)" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                
                {/* Grid lines */}
                <line x1="0" y1="50" x2="500" y2="50" stroke="rgba(255,255,255,0.04)" strokeDasharray="5,5" />
                <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(255,255,255,0.04)" strokeDasharray="5,5" />
                <line x1="0" y1="150" x2="500" y2="150" stroke="rgba(255,255,255,0.04)" strokeDasharray="5,5" />

                {/* Area charts */}
                <path 
                  d="M0,170 Q70,90 140,110 T280,70 T420,130 T500,50 L500,200 L0,200 Z" 
                  fill="url(#chartGlow)" 
                />
                
                {/* Lines */}
                <path 
                  d="M0,170 Q70,90 140,110 T280,70 T420,130 T500,50" 
                  fill="none" 
                  stroke="var(--neon-blue)" 
                  strokeWidth="3" 
                />

                <path 
                  d="M0,190 Q60,150 120,160 T240,120 T360,140 T500,80" 
                  fill="none" 
                  stroke="var(--neon-green)" 
                  strokeWidth="2" 
                  strokeDasharray="4,4"
                  opacity="0.7"
                />

                {/* Hover dots & tools */}
                <circle cx="280" cy="70" r="6" fill="#fff" stroke="var(--neon-blue)" strokeWidth="3" style={{ cursor: 'pointer' }} />
                <circle cx="420" cy="130" r="4" fill="var(--neon-green)" />
              </svg>
              {/* Tooltip mockup */}
              <div style={{
                position: 'absolute',
                top: '30px',
                left: '260px',
                background: '#12131A',
                border: '1px solid var(--border-color)',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.75rem',
                boxShadow: '0 4px 10px rgba(0,0,0,0.5)'
              }}>
                <span style={{ color: 'var(--text-secondary)' }}>Trésorerie:</span> <strong>$20,245.00</strong>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              <span>Jan</span>
              <span>Fév</span>
              <span>Mar</span>
              <span>Avr</span>
              <span>Mai</span>
              <span>Juin</span>
              <span>Juil</span>
            </div>
          </div>

          {/* Real-time Algorithmic Trading Section */}
          <div className="glass-card" style={{ borderLeft: '3px solid var(--neon-purple)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Cpu size={18} color="var(--neon-purple)" />
                <h4 style={{ fontSize: '1rem' }}>Algorithmic Trading IA (Layer 2 High-Frequency)</h4>
              </div>
              <span className="badge badge-purple" style={{ fontFamily: 'monospace' }}>
                Exécution : &lt;50ms (Actuel: {tradingSpeed}ms)
              </span>
            </div>
            
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Ventes et achats automatiques de liquidités exécutés à la milliseconde près sur protocoles L2 optimisés.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {tradeLogs.map(log => (
                <div key={log.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.02)',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.03)',
                  fontSize: '0.8rem',
                  fontFamily: 'monospace'
                }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <span style={{ color: log.side === 'BUY' ? 'var(--neon-green)' : 'var(--neon-red)', fontWeight: '700' }}>
                      [{log.side}]
                    </span>
                    <strong style={{ color: 'var(--text-primary)' }}>{log.pair}</strong>
                  </div>
                  <div>Qte: {log.qty}</div>
                  <div>Prix: {log.price}</div>
                  <div style={{ color: 'var(--neon-purple)' }}>{log.speed}</div>
                  <div style={{ color: 'var(--text-muted)' }}>{log.status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Wallets, Risks & Validator Influence */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Tabs header for Right column (Chains / Reports / History) */}
          <div className="glass-card" style={{ padding: '16px' }}>
            <div style={{
              display: 'flex',
              background: 'rgba(255,255,255,0.02)',
              borderRadius: '8px',
              padding: '2px',
              border: '1px solid var(--border-color)',
              marginBottom: '16px'
            }}>
              {['Chains', 'Reports', 'History'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    flex: 1,
                    background: activeTab === tab ? 'rgba(255,255,255,0.06)' : 'transparent',
                    border: 'none',
                    color: activeTab === tab ? '#fff' : 'var(--text-secondary)',
                    padding: '8px',
                    borderRadius: '6px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Chains Tab content */}
            {activeTab === 'Chains' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {cryptoAssets.map((asset, i) => (
                  <div 
                    key={i} 
                    onClick={() => setSelectedAsset(selectedAsset === asset.symbol ? null : asset.symbol)}
                    style={{
                      padding: '12px',
                      borderRadius: '12px',
                      background: selectedAsset === asset.symbol ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.01)',
                      border: '1px solid',
                      borderColor: selectedAsset === asset.symbol ? 'var(--neon-blue)' : 'var(--border-color)',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ display: 'flex', justifyBetween: 'space-between', alignItems: 'center', width: '100%' }}>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flex: 1 }}>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          background: asset.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: '800',
                          fontSize: '0.85rem',
                          color: '#000'
                        }}>
                          {asset.symbol.substring(0, 2)}
                        </div>
                        <div>
                          <h4 style={{ fontSize: '0.9rem' }}>{asset.name}</h4>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                            {asset.balance}
                          </span>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: '700' }}>{asset.value}</div>
                        <span style={{ 
                          fontSize: '0.7rem', 
                          color: asset.change.startsWith('+') ? 'var(--neon-green)' : 'var(--neon-red)' 
                        }}>
                          {asset.change}
                        </span>
                      </div>
                    </div>
                    
                    {selectedAsset === asset.symbol && (
                      <div style={{
                        marginTop: '12px',
                        paddingTop: '10px',
                        borderTop: '1px solid var(--border-color)',
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        justifyContent: 'space-between'
                      }}>
                        <span>Statut: {asset.validating ? 'Validant' : 'Non Validant'}</span>
                        <a href="#" style={{ color: 'var(--neon-blue)' }}>Explorer la chaine →</a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Reports Tab Content */}
            {activeTab === 'Reports' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{
                  padding: '12px',
                  borderRadius: '8px',
                  background: 'rgba(255, 82, 82, 0.05)',
                  border: '1px solid rgba(255, 82, 82, 0.2)',
                  fontSize: '0.8rem'
                }}>
                  <strong style={{ color: 'var(--neon-red)' }}>Alerte de sécurité Bitcoin</strong>
                  <p style={{ marginTop: '4px', color: 'var(--text-secondary)' }}>
                    Des tentatives d'exploitation réseau ont été détectées sur votre passerelle BTC. L'IA a basculé vos fonds en Layer 2 de protection.
                  </p>
                </div>
                <div style={{
                  padding: '12px',
                  borderRadius: '8px',
                  background: 'rgba(0, 176, 255, 0.05)',
                  border: '1px solid rgba(0, 176, 255, 0.2)',
                  fontSize: '0.8rem'
                }}>
                  <strong style={{ color: 'var(--neon-blue)' }}>Rapport de rendement APY</strong>
                  <p style={{ marginTop: '4px', color: 'var(--text-secondary)' }}>
                    Vos pools Ethereum génèrent actuellement 6.2% APY. Optimization recommandée vers Solana (+2.1%).
                  </p>
                </div>
              </div>
            )}

            {/* History Tab Content */}
            {activeTab === 'History' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                  <span>Retrait BTC</span>
                  <span style={{ color: 'var(--neon-red)' }}>-0.005 BTC</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                  <span>Dépôt USDT (Solana)</span>
                  <span style={{ color: 'var(--neon-green)' }}>+$450.00</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                  <span>Abonnement Claude AI</span>
                  <span>-$20.00</span>
                </div>
              </div>
            )}
          </div>

          {/* Risk Alerts widget */}
          <div className="glass-card" style={{ borderLeft: '3px solid var(--neon-red)' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
              <ShieldAlert size={18} color="var(--neon-red)" />
              <h4>Alerte de Risques en Temps Réel</h4>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              L'IA Crescent détecte des anomalies de volatilité sur le marché stablecoin. Vos protections d'exposition sont configurées au niveau <strong>Zéro Risque</strong>.
            </p>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '12px',
              fontSize: '0.75rem',
              color: 'var(--neon-red)',
              fontWeight: '700'
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--neon-red)' }} className="animate-pulse-glow" />
              Menaces prévenues : 4 aujourd'hui
            </div>
          </div>

          {/* Validator Influence Widget (Kujira style - Screenshot 3) */}
          <div className="glass-card">
            <h4 style={{ marginBottom: '14px', fontSize: '0.95rem' }}>Validator Influence Network</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Visualisez le poids et l'influence en direct de vos nœuds de validation sur la blockchain Crescent.
            </p>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              justifyContent: 'center',
              padding: '10px 0'
            }}>
              {validators.map((val, i) => (
                <div 
                  key={i} 
                  title={`${val.name} - Influence: ${val.weight}%`}
                  style={{
                    position: 'relative',
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    border: '2.5px solid',
                    borderColor: val.status === 'healthy' ? 'var(--neon-green)' : val.status === 'slashed' ? 'var(--neon-red)' : 'var(--neon-blue)',
                    boxShadow: val.status === 'healthy' ? '0 0 10px var(--neon-green-glow)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#12131C',
                    cursor: 'pointer',
                    transition: 'transform 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
                >
                  <img 
                    src={val.avatar} 
                    alt={val.name} 
                    style={{ width: '40px', height: '40px', borderRadius: '50%' }} 
                  />
                  
                  {/* Smaller badge for voting power */}
                  <span style={{
                    position: 'absolute',
                    bottom: '-4px',
                    right: '-4px',
                    background: 'var(--bg-sidebar)',
                    color: '#fff',
                    border: '1px solid var(--border-color)',
                    borderRadius: '4px',
                    padding: '1px 3px',
                    fontSize: '0.55rem',
                    fontWeight: '800'
                  }}>
                    {val.weight}%
                  </span>
                </div>
              ))}
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '16px',
              fontSize: '0.7rem',
              color: 'var(--text-muted)'
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--neon-green)' }} /> Actif
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--neon-blue)' }} /> Risque
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--neon-red)' }} /> Slashed
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
