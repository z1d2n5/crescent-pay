import React, { useState } from 'react';
import { 
  Home, 
  CreditCard, 
  Layers, 
  Cpu, 
  MessageSquare, 
  ShoppingBag, 
  User, 
  LogOut, 
  Lock, 
  Activity, 
  PlaySquare,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';

import Connexion from './components/Connexion';
import Accueil from './components/Accueil';
import Paiement from './components/Paiement';
import Banque from './components/Banque';
import Streaming from './components/Streaming';
import AssistantIA from './components/AssistantIA';
import Messagerie from './components/Messagerie';
import Marketplace from './components/Marketplace';
import Profil from './components/Profil';

function App() {
  const [user, setUser] = useState(null); // Set to null to enforce login first
  const [activeTab, setActiveTab] = useState('Accueil');

  const handleLogin = (userInfo) => {
    setUser(userInfo);
    setActiveTab('Accueil');
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Render the correct content based on activeTab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'Accueil':
        return <Accueil onNavigate={setActiveTab} />;
      case 'Paiement':
        return <Paiement />;
      case 'Banque':
        return <Banque />;
      case 'Streaming':
        return <Streaming />;
      case 'AssistantIA':
        return <AssistantIA />;
      case 'Messagerie':
        return <Messagerie />;
      case 'Marketplace':
        return <Marketplace />;
      case 'Profil':
        return <Profil user={user} />;
      default:
        return <Accueil onNavigate={setActiveTab} />;
    }
  };

  // If user is not authenticated, show login page
  if (!user) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        minHeight: '100vh',
        background: '#08090C'
      }}>
        {/* Simple top bar for branding */}
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 40px',
          borderBottom: '1px solid rgba(255,255,255,0.03)',
          background: 'rgba(12, 13, 20, 0.5)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '1.4rem' }}>🌙</span>
            <span style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '0.5px' }}>
              Crescent Pay <span style={{ color: 'var(--neon-blue)', fontSize: '0.8rem', fontWeight: '400' }}>Web3.0</span>
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            R&D Phase 1: Crescent Pay & Deep-Thinking AI
          </span>
        </header>
        <Connexion onLogin={handleLogin} />
      </div>
    );
  }

  // Navigation Items
  const menuItems = [
    { name: 'Accueil', label: 'Tableau de bord', icon: <Home size={18} /> },
    { name: 'Paiement', label: 'Paiements & Split', icon: <CreditCard size={18} /> },
    { name: 'Banque', label: 'Banque BaaS', icon: <Layers size={18} /> },
    { name: 'Streaming', label: 'Streaming Média', icon: <PlaySquare size={18} /> },
    { name: 'AssistantIA', label: 'Assistant IA', icon: <Cpu size={18} /> },
    { name: 'Messagerie', label: 'Chat Sécurisé', icon: <MessageSquare size={18} /> },
    { name: 'Marketplace', label: 'Marketplace', icon: <ShoppingBag size={18} /> },
    { name: 'Profil', label: 'Profil & Sécurité', icon: <User size={18} /> },
  ];

  return (
    <div style={{ display: 'flex', width: '100vw', minHeight: '100vh', background: 'var(--bg-main)' }}>
      
      {/* Sidebar Navigation */}
      <aside style={{
        width: '280px',
        background: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px',
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        zIndex: 100
      }}>
        {/* Branding header */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, var(--neon-blue) 0%, var(--neon-purple) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '1.2rem'
            }}>
              C
            </div>
            <div>
              <span style={{ fontSize: '1.15rem', fontWeight: '800', display: 'block', lineHeight: '1.2' }}>
                Crescent Pay
              </span>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Deep-Thinking AI
              </span>
            </div>
          </div>

          {/* Menu navigation */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {menuItems.map(item => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: 'none',
                  background: activeTab === item.name ? 'rgba(0, 176, 255, 0.08)' : 'transparent',
                  color: activeTab === item.name ? '#fff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '0.9rem',
                  fontWeight: activeTab === item.name ? '600' : '400',
                  transition: 'all 0.2s',
                  width: '100%'
                }}
                onMouseOver={(e) => {
                  if (activeTab !== item.name) {
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                  }
                }}
                onMouseOut={(e) => {
                  if (activeTab !== item.name) {
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                <span style={{ color: activeTab === item.name ? 'var(--neon-blue)' : 'inherit' }}>
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* User Card info footer */}
        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer' }} onClick={() => setActiveTab('Profil')}>
            <img 
              src={user.avatar} 
              alt={user.name} 
              style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--neon-blue)' }} 
            />
            <div style={{ maxWidth: '140px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.name}
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>VIP Client</span>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-secondary)'
            }}
            title="Se déconnecter"
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--neon-red)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{
        flex: 1,
        padding: '24px 40px',
        marginLeft: '280px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box'
      }}>
        {/* Top Header */}
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '16px',
          marginBottom: '28px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>
              {menuItems.find(m => m.name === activeTab)?.label}
            </span>
            <span className="badge badge-blue" style={{ fontSize: '0.65rem' }}>Mainnet v2.4</span>
          </div>

          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', fontSize: '0.8rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={16} color="var(--neon-green)" />
              <span style={{ color: 'var(--text-secondary)' }}>Sécurité ZK: </span>
              <strong style={{ color: 'var(--neon-green)' }}>Active</strong>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Activity size={16} color="var(--neon-blue)" />
              <span style={{ color: 'var(--text-secondary)' }}>Frais L2: </span>
              <strong style={{ color: 'var(--neon-blue)' }}>&lt;0.01%</strong>
            </div>
          </div>
        </header>

        {/* Tab Page Render */}
        <div style={{ flex: 1 }}>
          {renderTabContent()}
        </div>

        {/* Global Footer */}
        <footer style={{
          marginTop: '40px',
          paddingTop: '20px',
          borderTop: '1px solid var(--border-color)',
          textAlign: 'center',
          fontSize: '0.75rem',
          color: 'var(--text-muted)'
        }}>
          © 2026 Crescent Pay & AlphaMind Technologies Inc. Tous droits réservés.
        </footer>
      </main>
    </div>
  );
}

export default App;
