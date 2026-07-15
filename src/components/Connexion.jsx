import React, { useState } from 'react';
import { Shield, Fingerprint, Eye, EyeOff, User, Lock, FileText, Activity } from 'lucide-react';

export default function Connexion({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('sintc');
  const [password, setPassword] = useState('********');
  
  // Biometric Scan state
  const [scanning, setScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState('');
  const [scanSuccess, setScanSuccess] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    onLogin({ name: username, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80' });
  };

  const startBiometricScan = () => {
    setScanning(true);
    setScanSuccess(false);
    setScanStatus('Initialisation des capteurs...');
    
    setTimeout(() => {
      setScanStatus('Analyse faciale et rétinienne en cours...');
    }, 1000);
    
    setTimeout(() => {
      setScanStatus('Vérification cryptographique de signature...');
    }, 2200);

    setTimeout(() => {
      setScanStatus('Authentification réussie !');
      setScanning(false);
      setScanSuccess(true);
      setTimeout(() => {
        onLogin({ name: 'Silvano Ngouanet', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80' });
      }, 500);
    }, 3200);
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      minHeight: '85vh',
      padding: '20px'
    }}>
      <div className="glass-card" style={{
        width: '100%',
        maxWidth: '480px',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(124, 77, 255, 0.15)'
      }}>
        {/* Glow effect */}
        <div style={{
          position: 'absolute',
          top: '-150px',
          right: '-150px',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(124, 77, 255, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, rgba(0, 176, 255, 0.1) 0%, rgba(124, 77, 255, 0.1) 100%)',
            border: '1px solid rgba(0, 176, 255, 0.3)',
            marginBottom: '16px'
          }}>
            <Shield size={32} color="#00B0FF" />
          </div>
          <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>Crescent Pay</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Accès sécurisé Web3 & Finance Traditionnelle
          </p>
        </div>

        {/* Biometric Scan Section (Overlay/Card body depending on state) */}
        {scanning ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 0',
            position: 'relative'
          }}>
            <div style={{
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              border: '2px dashed var(--neon-green)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(0, 230, 118, 0.03)',
              overflow: 'hidden'
            }} className="animate-pulse-glow">
              <div className="animate-laser" />
              <Fingerprint size={80} color="#00E676" style={{ opacity: 0.8 }} />
            </div>
            <div style={{
              marginTop: '24px',
              color: 'var(--neon-green)',
              fontSize: '1rem',
              fontWeight: '600',
              fontFamily: 'monospace',
              letterSpacing: '1px',
              textAlign: 'center'
            }}>
              {scanStatus}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '8px' }}>
              Ne bougez pas de l'écran principal...
            </p>
          </div>
        ) : (
          <div>
            {/* Tabs */}
            <div style={{
              display: 'flex',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '8px',
              padding: '4px',
              marginBottom: '28px',
              border: '1px solid var(--border-color)'
            }}>
              <button 
                onClick={() => setIsRegister(false)}
                style={{
                  flex: 1,
                  background: !isRegister ? 'rgba(255,255,255,0.08)' : 'transparent',
                  border: 'none',
                  color: !isRegister ? 'var(--text-primary)' : 'var(--text-secondary)',
                  padding: '10px',
                  borderRadius: '6px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  transition: 'all 0.2s'
                }}
              >
                Connexion
              </button>
              <button 
                onClick={() => setIsRegister(true)}
                style={{
                  flex: 1,
                  background: isRegister ? 'rgba(255,255,255,0.08)' : 'transparent',
                  border: 'none',
                  color: isRegister ? 'var(--text-primary)' : 'var(--text-secondary)',
                  padding: '10px',
                  borderRadius: '6px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  transition: 'all 0.2s'
                }}
              >
                Inscription
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Identifiant ou Email</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
                  <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    style={{ width: '100%', paddingLeft: '40px' }} 
                    placeholder="Entrez votre identifiant"
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Mot de passe / Code PIN</label>
                  {!isRegister && (
                    <a href="#" style={{ fontSize: '0.8rem', color: 'var(--neon-blue)' }}>Oublié ?</a>
                  )}
                </div>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ width: '100%', paddingLeft: '40px', paddingRight: '40px' }} 
                    placeholder="Mot de passe"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '12px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {isRegister && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Vérification d'Identité (CNI / Passeport)</label>
                  <div style={{
                    border: '1px dashed var(--border-color)',
                    borderRadius: '8px',
                    padding: '16px',
                    textAlign: 'center',
                    background: 'rgba(255,255,255,0.01)',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--neon-blue)'}
                  onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
                  >
                    <FileText size={24} color="var(--text-secondary)" style={{ marginBottom: '8px', display: 'inline-block' }} />
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>Déposez votre document de pièce d'identité ici</p>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>PNG, JPG, PDF jusqu'à 5MB</p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
                <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                  {isRegister ? "S'inscrire instantanément" : "Connexion classique"}
                </button>
                
                <button 
                  type="button" 
                  onClick={startBiometricScan} 
                  className="btn-secondary" 
                  style={{ justifyContent: 'center', borderColor: 'rgba(0, 230, 118, 0.3)', color: 'var(--neon-green)' }}
                >
                  <Fingerprint size={18} />
                  Reconnaissance biométrique intelligente
                </button>
              </div>
            </form>

            <div style={{
              marginTop: '28px',
              paddingTop: '20px',
              borderTop: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.8rem'
            }}>
              <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Activity size={14} /> Restauration de compte
              </span>
              <a href="#" onClick={(e) => { e.preventDefault(); alert("Restauration comportementale : Analyse de l'historique de vos transactions en cours..."); }} style={{ color: 'var(--neon-purple)', fontWeight: '600' }}>
                Reconnaissance historique
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
