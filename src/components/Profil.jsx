import React, { useState } from 'react';
import { User, Shield, CheckCircle, RefreshCw, Key, FileText, Settings, Download } from 'lucide-react';

export default function Profil({ user }) {
  // Privacy certificate states
  const [generatingCert, setGeneratingCert] = useState(false);
  const [zkProofHash, setZkProofHash] = useState(null);

  // Compliance settings
  const [gdprConsent, setGdprConsent] = useState(true);
  const [micaCompliant, setMicaCompliant] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);

  const handleGenerateZKProof = () => {
    setGeneratingCert(true);
    setZkProofHash(null);

    setTimeout(() => {
      setGeneratingCert(false);
      setZkProofHash('zk-snark-proof-' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15));
    }, 2000);
  };

  return (
    <div style={{ padding: '10px 0', width: '100%' }}>
      {/* Title */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Profil Financier & Sécurité</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Gérez vos paramètres de confidentialité ZK, visualisez votre profil comportemental et auditez votre conformité réglementaire.
        </p>
      </div>

      <div className="dashboard-grid">
        
        {/* Left: Settings & Compliance */}
        <div className="col-8" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Main User Settings Card */}
          <div className="glass-card">
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '24px' }}>
              <img 
                src={user?.avatar || 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80'} 
                alt="Profile Avatar" 
                style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid var(--neon-blue)' }}
              />
              <div>
                <h3 style={{ fontSize: '1.25rem', color: '#fff' }}>{user?.name || 'Silvano Ngouanet'}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Fondateur AlphaMind • ID Crescent: silvano.crescent
                </p>
                <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                  <span className="badge badge-green" style={{ fontSize: '0.55rem' }}>Identité Vérifiée</span>
                  <span className="badge badge-purple" style={{ fontSize: '0.55rem' }}>VIP Client</span>
                </div>
              </div>
            </div>

            {/* Form settings */}
            <div className="dashboard-grid" style={{ gap: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
              <div className="col-6" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Adresse Email de Contact</label>
                <input type="email" defaultValue="silvano@alphamind.tech" style={{ padding: '10px' }} />
              </div>
              <div className="col-6" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Numéro de téléphone sécurisé</label>
                <input type="text" defaultValue="+33 6 12 34 56 78" style={{ padding: '10px' }} />
              </div>
              <div className="col-12" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
                <button onClick={() => alert('Modifications du compte sauvegardées.')} className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
                  Enregistrer les paramètres
                </button>
              </div>
            </div>
          </div>

          {/* Compliance & Regulatory (RGPD, MiCA) */}
          <div className="glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
              <Settings size={18} color="var(--neon-blue)" />
              <h3 style={{ fontSize: '1.1rem' }}>Régulation & Sécurité Juridique (MiCA & RGPD)</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Toggle 1: MiCA */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.01)', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <div>
                  <strong style={{ fontSize: '0.85rem', color: '#fff' }}>Conformité MiCA (Markets in Crypto-Assets)</strong>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Activez la surveillance automatique pour garantir le respect de la réglementation européenne sur les stablecoins.
                  </p>
                </div>
                <input 
                  type="checkbox" 
                  checked={micaCompliant} 
                  onChange={() => setMicaCompliant(!micaCompliant)}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </div>

              {/* Toggle 2: GDPR */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.01)', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <div>
                  <strong style={{ fontSize: '0.85rem', color: '#fff' }}>Stockage Zéro Connaissance (RGPD)</strong>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Effacement automatique de vos logs transactionnels du serveur central après validation cryptographique.
                  </p>
                </div>
                <input 
                  type="checkbox" 
                  checked={gdprConsent} 
                  onChange={() => setGdprConsent(!gdprConsent)}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </div>

              {/* Toggle 3: 2FA */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.01)', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <div>
                  <strong style={{ fontSize: '0.85rem', color: '#fff' }}>Signature Électronique Forte (Double Facteur)</strong>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Exigez un code SMS ou une signature biométrique pour toutes les transactions supérieures à $500.
                  </p>
                </div>
                <input 
                  type="checkbox" 
                  checked={twoFactorAuth} 
                  onChange={() => setTwoFactorAuth(!twoFactorAuth)}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                <button 
                  onClick={() => alert("Exportation de toutes vos données Crescent sous format conforme RGPD...")}
                  className="btn-secondary" 
                  style={{ fontSize: '0.8rem', padding: '8px 16px' }}
                >
                  Exporter mes données (JSON)
                </button>
                <button 
                  onClick={() => alert("Demande de suppression définitive de compte enregistrée. Conformité RGPD respectée.")}
                  className="btn-secondary" 
                  style={{ fontSize: '0.8rem', padding: '8px 16px', color: 'var(--neon-red)', borderColor: 'rgba(255,82,82,0.2)' }}
                >
                  Supprimer mon compte
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Right: Behavioral Chart & ZK Proof generator */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Behavioral analysis chart */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1rem', marginBottom: '14px' }}>Profil Financier Comportemental</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              L'IA Crescent catégorise vos dépenses pour optimiser vos frais et placements.
            </p>

            {/* Simple SVG Chart */}
            <div style={{ width: '100%', height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 160 160" style={{ width: '140px', height: '140px' }}>
                {/* Center circle */}
                <circle cx="80" cy="80" r="50" fill="transparent" stroke="var(--bg-main)" strokeWidth="20" />
                
                {/* Tech segment: 40% */}
                <circle cx="80" cy="80" r="50" fill="transparent" stroke="var(--neon-blue)" strokeWidth="20" 
                        strokeDasharray="125 314" strokeDashoffset="0" />
                
                {/* Travel segment: 30% */}
                <circle cx="80" cy="80" r="50" fill="transparent" stroke="var(--neon-purple)" strokeWidth="20" 
                        strokeDasharray="94 314" strokeDashoffset="-125" />
                
                {/* Dining segment: 20% */}
                <circle cx="80" cy="80" r="50" fill="transparent" stroke="var(--neon-green)" strokeWidth="20" 
                        strokeDasharray="63 314" strokeDashoffset="-219" />
                
                {/* Subs segment: 10% */}
                <circle cx="80" cy="80" r="50" fill="transparent" stroke="var(--neon-red)" strokeWidth="20" 
                        strokeDasharray="32 314" strokeDashoffset="-282" />
              </svg>
            </div>

            {/* Legend grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.75rem', marginTop: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--neon-blue)' }} /> Tech (40%)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--neon-purple)' }} /> Voyages (30%)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--neon-green)' }} /> Dining (20%)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--neon-red)' }} /> Abonnements (10%)
              </div>
            </div>
          </div>

          {/* Zero Knowledge Privacy Certificate generator */}
          <div className="glass-card" style={{ border: '1px solid rgba(0, 176, 255, 0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Key size={16} color="var(--neon-blue)" />
              <h3 style={{ fontSize: '0.95rem' }}>Certificat de Confidentialité ZK</h3>
            </div>
            
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: '1.4' }}>
              Générez une preuve de solvabilité cryptographique sans révéler vos soldes réels à des tiers (Propriétaires, Banques).
            </p>

            <button 
              onClick={handleGenerateZKProof}
              disabled={generatingCert}
              className="btn-primary animate-pulse-glow"
              style={{ width: '100%', justifyContent: 'center', gap: '6px', fontSize: '0.8rem' }}
            >
              {generatingCert ? (
                <>
                  <RefreshCw size={14} className="animate-spin-slow" /> Calcul des ZK-SNARKs...
                </>
              ) : (
                'Générer un Certificat ZK'
              )}
            </button>

            {zkProofHash && (
              <div style={{
                marginTop: '16px',
                padding: '12px',
                background: 'rgba(0, 230, 118, 0.03)',
                border: '1px solid rgba(0, 230, 118, 0.2)',
                borderRadius: '8px',
                fontSize: '0.7rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--neon-green)', fontWeight: '700', marginBottom: '6px' }}>
                  <CheckCircle size={12} /> Preuve Cryptographique Validée
                </div>
                <div style={{
                  fontFamily: 'monospace',
                  color: 'var(--text-secondary)',
                  wordBreak: 'break-all',
                  background: 'rgba(0,0,0,0.2)',
                  padding: '6px',
                  borderRadius: '4px'
                }}>
                  {zkProofHash}
                </div>
                <button 
                  onClick={() => alert("Preuve ZK téléchargée.")}
                  style={{
                    marginTop: '10px',
                    width: '100%',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-color)',
                    color: '#fff',
                    padding: '4px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px'
                  }}
                >
                  <Download size={10} /> Télécharger l'attestation
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
