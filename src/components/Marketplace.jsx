import React, { useState } from 'react';
import { Calendar, Layers, ShieldCheck, ShoppingBag, Truck, RefreshCw, Compass } from 'lucide-react';

export default function Marketplace() {
  const [bookingSector, setBookingSector] = useState('Santé (Doctolib)'); // Santé, Restauration, Coworking, Transport
  const [bookingDate, setBookingDate] = useState('2026-07-20');
  const [bookingTime, setBookingTime] = useState('14:30');

  // Smart Contract Builder states
  const [partyA, setPartyA] = useState('Silvano');
  const [partyB, setPartyB] = useState('Doctolib');
  const [contractTrigger, setContractTrigger] = useState('Consultation validée');
  const [contractPayout, setContractPayout] = useState('50');
  const [deployedContracts, setDeployedContracts] = useState([
    { id: 1, trigger: 'Livraison DHL validée', pay: '$120.00', status: 'Actif', hash: '0x3a5f...8d21' }
  ]);
  const [deploying, setDeploying] = useState(false);

  // Sectors list
  const sectors = [
    { name: 'Santé (Doctolib)', desc: 'Rendez-vous médicaux et consultations en ligne', provider: 'Doctolib' },
    { name: 'Restauration (TheFork)', desc: 'Réservation de tables et paiements de repas', provider: 'TheFork' },
    { name: 'Coworking (Skedda)', desc: 'Salles de réunion et bureaux partagés', provider: 'Skedda' },
    { name: 'Transport (Yango / Booking)', desc: 'Billets, taxis, bus et locations de voitures', provider: 'Yango' },
  ];

  // E-commerce products
  const marketplaceItems = [
    { name: 'Action Immobilière Paris Centre', price: '$250.00 / token', desc: 'RWA Immobilier avec rendement locatif', type: 'RWA' },
    { name: 'Puissance GPU Nvidia H100 (1h)', price: '$2.50 / heure', desc: 'Accès serveur cloud pour calculs IA', type: 'GPU' },
    { name: 'Panneau Solaire Autonome', price: '$850.00', desc: 'Énergie durable avec raccordement direct', type: 'Physique' },
  ];

  const handleDeployContract = (e) => {
    e.preventDefault();
    setDeploying(true);
    
    setTimeout(() => {
      setDeploying(false);
      setDeployedContracts(prev => [
        {
          id: Date.now(),
          trigger: contractTrigger,
          pay: `$${contractPayout}.00`,
          status: 'Actif',
          hash: '0x' + Math.random().toString(16).substring(2, 6) + '...' + Math.random().toString(16).substring(2, 6)
        },
        ...prev
      ]);
      alert("Contrat Intelligent compilé et déployé sur la blockchain Crescent !");
    }, 1800);
  };

  const handleConfirmBooking = () => {
    alert(`Réservation confirmée pour le ${bookingDate} à ${bookingTime} (${bookingSector}). Paiement sécurisé via Wallet Universel.`);
  };

  return (
    <div style={{ padding: '10px 0', width: '100%' }}>
      {/* Title */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Marketplace & Écosystème</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Réservez des services multi-secteurs interconnectés ou déployez des contrats intelligents d'exécution automatisée.
        </p>
      </div>

      <div className="dashboard-grid">
        
        {/* Left: Booking & Smart Contracts */}
        <div className="col-8" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Booking sector options */}
          <div className="glass-card">
            <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Système de Réservation Intelligent</h3>
            
            <div className="dashboard-grid" style={{ gap: '16px', marginBottom: '20px' }}>
              {sectors.map((sec, i) => (
                <div 
                  key={i}
                  onClick={() => setBookingSector(sec.name)}
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    background: bookingSector === sec.name ? 'rgba(0, 176, 255, 0.05)' : 'rgba(255,255,255,0.01)',
                    border: '1px solid',
                    borderColor: bookingSector === sec.name ? 'var(--neon-blue)' : 'var(--border-color)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    gridColumn: 'span 6'
                  }}
                >
                  <h4 style={{ fontSize: '0.95rem', color: bookingSector === sec.name ? '#fff' : 'var(--text-secondary)' }}>
                    {sec.name}
                  </h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>{sec.desc}</p>
                </div>
              ))}
            </div>

            {/* Booking Form details */}
            <div style={{
              display: 'flex',
              gap: '12px',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '20px',
              alignItems: 'flex-end',
              flexWrap: 'wrap'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, minWidth: '150px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Date de réservation</label>
                <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} style={{ padding: '10px' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, minWidth: '150px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Heure de rendez-vous</label>
                <input type="time" value={bookingTime} onChange={(e) => setBookingTime(e.target.value)} style={{ padding: '10px' }} />
              </div>
              <button onClick={handleConfirmBooking} className="btn-primary" style={{ height: '42px', gap: '6px' }}>
                <Calendar size={16} /> Valider la réservation
              </button>
            </div>
          </div>

          {/* Smart Contract compiler / builder */}
          <div className="glass-card">
            <div style={{ display: 'flex', justifyBetween: 'space-between', alignItems: 'center', marginBottom: '16px', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Layers size={18} color="var(--neon-purple)" />
                <h3 style={{ fontSize: '1.1rem' }}>Générateur de Smart Contracts Blockchain</h3>
              </div>
              <span className="badge badge-purple">ERC-20/721 Compatible</span>
            </div>

            <form onSubmit={handleDeployContract} className="dashboard-grid" style={{ gap: '16px', alignItems: 'flex-end' }}>
              <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Bénéficiaire (Partie B)</label>
                <input type="text" value={partyB} onChange={(e) => setPartyB(e.target.value)} style={{ padding: '10px' }} />
              </div>
              <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Condition de déclenchement</label>
                <input type="text" value={contractTrigger} onChange={(e) => setContractTrigger(e.target.value)} style={{ padding: '10px' }} />
              </div>
              <div className="col-2" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Montant ($)</label>
                <input type="number" value={contractPayout} onChange={(e) => setContractPayout(e.target.value)} style={{ padding: '10px' }} />
              </div>
              <div className="col-2">
                <button type="submit" disabled={deploying} className="btn-primary" style={{ width: '100%', height: '42px', justifyContent: 'center', background: 'var(--neon-purple)' }}>
                  {deploying ? <RefreshCw size={16} className="animate-spin-slow" /> : 'Déployer'}
                </button>
              </div>
            </form>

            {/* List of deployed contracts */}
            <div style={{ marginTop: '20px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-secondary)' }}>Contrats Blockchain Actifs</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {deployedContracts.map(c => (
                  <div key={c.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'rgba(255,255,255,0.01)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    fontSize: '0.75rem',
                    fontFamily: 'monospace'
                  }}>
                    <div>
                      <span style={{ color: 'var(--neon-purple)' }}>[Contrat]</span> Trigger: {c.trigger}
                    </div>
                    <div>Payout: {c.pay}</div>
                    <div style={{ color: 'var(--neon-green)' }}>{c.status}</div>
                    <div style={{ color: 'var(--text-muted)' }}>Hash: {c.hash}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right: B2B/B2C marketplace products list */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Hybrid Marketplace Items */}
          <div className="glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <ShoppingBag size={18} color="var(--neon-blue)" />
              <h3 style={{ fontSize: '1rem' }}>Boutique Commerce Éléctronique</h3>
            </div>
            
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Achetez des actifs numériques ou physiques en direct avec intégration de paiement fractionné (BNPL).
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {marketplaceItems.map((item, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  padding: '12px',
                  fontSize: '0.8rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700' }}>
                    <span style={{ color: '#fff' }}>{item.name}</span>
                    <span className="badge badge-blue" style={{ fontSize: '0.55rem' }}>{item.type}</span>
                  </div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', margin: '4px 0 8px' }}>
                    {item.desc}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '8px' }}>
                    <strong style={{ color: 'var(--neon-green)' }}>{item.price}</strong>
                    <button 
                      onClick={() => alert(`Achat initié pour ${item.name}. Option paiement fractionné disponible.`)}
                      className="btn-primary" 
                      style={{ padding: '4px 8px', fontSize: '0.7rem' }}
                    >
                      Acheter
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Logistics tracking mockup */}
          <div className="glass-card">
            <h3 style={{ fontSize: '0.95rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Truck size={16} color="var(--neon-purple)" /> Suivi Logistique DHL / UPS
            </h3>
            
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: '1.4' }}>
              Contrôlez l'avancement physique des marchandises liées à vos contrats intelligents.
            </p>

            <div style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '12px',
              fontSize: '0.75rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <strong>DHL Express :</strong>
                <span style={{ color: 'var(--neon-blue)' }}>En transit</span>
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.65rem', marginBottom: '8px' }}>
                Colis #9824-A9 • Liaison : Shenzhen - Paris
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--neon-green)', fontWeight: '600' }}>
                <ShieldCheck size={14} /> Smart Contract en attente
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
