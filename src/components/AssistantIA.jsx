import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Send, 
  Download, 
  Cpu, 
  HelpCircle, 
  Shield, 
  RefreshCw, 
  Mic, 
  Paperclip, 
  FileText, 
  X, 
  Check,
  TrendingUp,
  Volume2
} from 'lucide-react';

export default function AssistantIA() {
  const [activeAgent, setActiveAgent] = useState('Prudent'); // Prudent, Audacieux, Négociateur
  const [messages, setMessages] = useState([
    { 
      sender: 'ia', 
      text: "Bonjour Silvano. Je suis votre conseiller financier virtuel sous configuration *Prudente*. Comment puis-je vous aider aujourd'hui ?",
      richType: 'welcome'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [generatingReport, setGeneratingReport] = useState(false);
  const [reportData, setReportData] = useState(null);

  // Audio / Mic simulation states
  const [listening, setListening] = useState(false);
  const [listeningText, setListeningText] = useState('Écoute en cours...');

  // File Upload states
  const [uploadedFile, setUploadedFile] = useState(null);
  const [fileAnalysisLoading, setFileAnalysisLoading] = useState(false);

  // Chat scroll anchor
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, listening, fileAnalysisLoading]);

  const agents = [
    { 
      name: 'Prudent', 
      desc: 'Gestion de risques stricte, placements stables', 
      color: 'var(--neon-green)', 
      glow: 'var(--neon-green-glow)',
      avatar: '🛡️',
      model: 'crescent-think-safe-v3',
      latency: '14ms',
      precision: '99.8%'
    },
    { 
      name: 'Audacieux', 
      desc: 'Maximisation de rendement, spéculation crypto/Web3', 
      color: 'var(--neon-blue)', 
      glow: 'var(--neon-blue-glow)',
      avatar: '🚀',
      model: 'crescent-think-alpha-v3',
      latency: '22ms',
      precision: '98.5%'
    },
    { 
      name: 'Négociateur', 
      desc: 'Optimisation de frais et négociation de taux P2P', 
      color: 'var(--neon-purple)', 
      glow: 'var(--neon-purple-glow)',
      avatar: '🤝',
      model: 'crescent-think-nego-v3',
      latency: '18ms',
      precision: '99.2%'
    },
  ];

  const quickPrompts = [
    "Analyser la tendance Bitcoin",
    "Estimer mon score de crédit",
    "Prédire mes liquidités à 30 jours",
    "Opportunités RWA immobilières"
  ];

  const handleSendMessage = (text, customRich = null) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputVal('');

    // Simulate IA response
    setTimeout(() => {
      let iaResponse = { sender: 'ia', text: '' };
      const normalizedText = text.toLowerCase();

      if (activeAgent === 'Prudent') {
        if (normalizedText.includes('bitcoin') || normalizedText.includes('btc')) {
          iaResponse.text = "Analyse BTC : Bien que le BTC montre une hausse de +2.4%, les indicateurs de volatilité court-terme suggèrent une consolidation. Je recommande de conserver vos positions actuelles sans réinvestir pour le moment.";
          iaResponse.richType = 'chart_advice';
          iaResponse.data = {
            asset: 'Bitcoin (BTC)',
            recommendation: 'CONSERVER (HOLD)',
            riskScore: '3/10',
            volatility: 'Moyenne'
          };
        } else if (normalizedText.includes('score') || normalizedText.includes('crédit')) {
          iaResponse.text = "Votre score de crédit IA de 742 est excellent. Afin de le préserver, je conseille d'éviter d'ouvrir de nouvelles lignes de crédit dans les 30 prochains jours.";
          iaResponse.richType = 'credit_score';
          iaResponse.data = { score: 742, tier: 'Excellent', nextBilling: '01 Août 2026' };
        } else if (normalizedText.includes('liquidité') || normalizedText.includes('30 jours')) {
          iaResponse.text = "Prévisions de trésorerie à 30 jours : Vos soldes fiat et crypto agrégés indiquent un cashflow positif projeté de +$15,400. Vos dépenses récurrentes d'abonnements sont couvertes.";
        } else {
          iaResponse.text = "En mode Prudent, je suggère de diversifier 80% de votre portefeuille dans des fonds indexés ou fiat à faible volatilité (EUR, USD) et seulement 20% dans des projets cryptos.";
        }
      } else if (activeAgent === 'Audacieux') {
        if (normalizedText.includes('bitcoin') || normalizedText.includes('btc')) {
          iaResponse.text = "Alerte BTC : Le momentum est extrêmement haussier. Nous visons un objectif à court terme de $68,000. Une allocation supplémentaire de 5% sur Solana ou Ethereum pourrait décupler votre ROI.";
          iaResponse.richType = 'chart_advice';
          iaResponse.data = {
            asset: 'Bitcoin (BTC)',
            recommendation: 'ACHAT FORT (BUY)',
            riskScore: '8/10',
            volatility: 'Élevée'
          };
        } else if (normalizedText.includes('score') || normalizedText.includes('crédit')) {
          iaResponse.text = "Votre score de crédit est à 742. Vous êtes éligible à un effet de levier sur nos prêts P2P. Nous pouvons simuler un prêt de $10,000 à fort rendement à 9.2% APY.";
          iaResponse.richType = 'credit_score';
          iaResponse.data = { score: 742, tier: 'Forte Éligibilité', nextBilling: 'Immédiat' };
        } else {
          iaResponse.text = "Les rendements actuels sur les pools de liquidité Solana RWA atteignent 12% APY. C'est le moment d'allouer vos fonds cryptos disponibles pour maximiser vos gains.";
        }
      } else { // Négociateur
        if (normalizedText.includes('frais') || normalizedText.includes('stripe') || normalizedText.includes('paypal') || normalizedText.includes('négocier')) {
          iaResponse.text = "Analyse Négociation: J'ai analysé les taux d'intérêt de vos comptes Open Banking. Nous pouvons négocier vos frais mensuels Stripe/PayPal de -0.25% en basculant 15% de vos flux de trésorerie sur Crescent Pay.";
        } else {
          iaResponse.text = "Mode Négociateur actif. Donnez-moi un contrat ou une facture Stripe/PayPal, et je trouverai les failles pour négocier des réductions de frais immédiates.";
        }
      }

      // Overwrite custom rich if supplied (e.g. from file upload)
      if (customRich) {
        iaResponse = { ...iaResponse, ...customRich };
      }

      setMessages(prev => [...prev, iaResponse]);
    }, 1000);
  };

  // Simulating Voice Input
  const startVoiceInput = () => {
    if (listening) return;
    setListening(true);
    setListeningText('Écoute en cours...');
    
    setTimeout(() => {
      setListeningText('Analyse sémantique de la voix...');
    }, 1200);

    setTimeout(() => {
      setListening(false);
      const textMock = "Quel est l'impact de la volatilité Bitcoin sur mon portefeuille ?";
      setInputVal(textMock);
      handleSendMessage(textMock);
    }, 2800);
  };

  // Simulating File Upload
  const triggerFileUploadSimulation = (e) => {
    const file = e.target.files[0] || { name: 'facture_transit_dhl.pdf', size: '1.4 MB' };
    setUploadedFile({
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
    });
  };

  const clearUploadedFile = () => {
    setUploadedFile(null);
  };

  const handleAnalyzeFile = () => {
    if (!uploadedFile) return;
    setFileAnalysisLoading(true);

    setTimeout(() => {
      setFileAnalysisLoading(false);
      const fileText = `Analyse du fichier "${uploadedFile.name}" complétée : Il s'agit d'une facture d'expédition d'un montant de $120.00. Les frais Stripe associés de $3.45 peuvent être réduits en passant par le système A2A de Crescent Pay.`;
      
      handleSendMessage(`Analyser le fichier ${uploadedFile.name}`, {
        text: fileText,
        richType: 'file_analysis',
        data: {
          fileName: uploadedFile.name,
          detectedAmount: '$120.00',
          savingsOpportunity: '$3.45 (100% de réduction de frais)',
          action: 'Payer via Crescent A2A'
        }
      });
      setUploadedFile(null);
    }, 2000);
  };

  const handleGenerateReport = () => {
    setGeneratingReport(true);
    setReportData(null);

    setTimeout(() => {
      setGeneratingReport(false);
      setReportData({
        date: new Date().toLocaleDateString(),
        marketStatus: 'Bullish (Tendance positive)',
        topPick: 'SOL (Solana)',
        riskLevel: 'Faible',
        summary: 'Les marchés financiers traditionnels et décentralisés convergent vers une liquidité accrue en Layer 2. Crescent Pay a évité 100% des frais de réseau ce mois-ci.'
      });
    }, 2500);
  };

  return (
    <div style={{ padding: '10px 0', width: '100%' }}>
      {/* Title */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Assistant IA Conseiller</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Interagissez avec nos cerveaux d'IA financiers pour optimiser vos portefeuilles et générer des rapports de marché personnalisés.
        </p>
      </div>

      <div className="dashboard-grid">
        
        {/* Left: Chat Window */}
        <div className="col-8" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Active Agents row with rich details */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px'
          }}>
            {agents.map(ag => (
              <div 
                key={ag.name}
                onClick={() => {
                  setActiveAgent(ag.name);
                  setMessages([{ 
                    sender: 'ia', 
                    text: `Bonjour Silvano. Vous venez d'activer le mode de conseil *${ag.name}*. ${ag.desc}.`,
                    richType: 'welcome'
                  }]);
                }}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  background: activeAgent === ag.name ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.01)',
                  border: '1px solid',
                  borderColor: activeAgent === ag.name ? ag.color : 'var(--border-color)',
                  boxShadow: activeAgent === ag.name ? `0 0 15px ${ag.glow}` : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '1.8rem' }}>{ag.avatar}</span>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', color: activeAgent === ag.name ? '#fff' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {ag.name}
                      {activeAgent === ag.name && (
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: ag.color }} className="animate-pulse-glow" />
                      )}
                    </h4>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                      {ag.model}
                    </span>
                  </div>
                </div>
                
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.3', flex: 1 }}>
                  {ag.desc}
                </p>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderTop: '1px solid rgba(255,255,255,0.03)',
                  paddingTop: '6px',
                  fontSize: '0.65rem',
                  color: 'var(--text-muted)',
                  fontFamily: 'monospace'
                }}>
                  <span>Latence: {ag.latency}</span>
                  <span>Précision: {ag.precision}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Chat box container */}
          <div className="glass-card" style={{
            height: '460px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '1px solid var(--border-color)',
            position: 'relative'
          }}>
            {/* Chat header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '10px',
              marginBottom: '14px',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)'
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Cpu size={14} color="var(--neon-blue)" /> Cerveau IA connecté: <strong>{agents.find(a=>a.name === activeAgent).model}</strong>
              </span>
              <span style={{ color: 'var(--neon-green)', fontWeight: '600' }}>ZK-Crypté</span>
            </div>

            {/* Scrollable messages area */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              paddingRight: '6px',
              marginBottom: '16px'
            }}>
              {messages.map((m, i) => (
                <div 
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: m.sender === 'user' ? 'flex-end' : 'flex-start',
                    alignItems: 'flex-start',
                    gap: '10px'
                  }}
                >
                  {m.sender === 'ia' && (
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: 'rgba(0, 176, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                      border: '1px solid rgba(0, 176, 255, 0.2)'
                    }}>
                      🤖
                    </div>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxWidth: '80%' }}>
                    <div style={{
                      background: m.sender === 'user' ? 'rgba(0, 176, 255, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: '1px solid',
                      borderColor: m.sender === 'user' ? 'rgba(0, 176, 255, 0.3)' : 'var(--border-color)',
                      padding: '12px 16px',
                      borderRadius: m.sender === 'user' ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                      fontSize: '0.85rem',
                      lineHeight: '1.45',
                      color: m.sender === 'user' ? '#fff' : 'var(--text-primary)'
                    }}>
                      {m.text}
                    </div>

                    {/* Rich Response: Credit Score Indicator */}
                    {m.richType === 'credit_score' && m.data && (
                      <div style={{
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        padding: '12px',
                        fontSize: '0.75rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px'
                      }}>
                        <div style={{ display: 'flex', justifyBetween: 'space-between', width: '100%' }}>
                          <span>Score de Crédit Estimé:</span>
                          <strong style={{ color: 'var(--neon-green)' }}>{m.data.score} / 850</strong>
                        </div>
                        <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
                          <div style={{ width: `${((m.data.score - 300) / 550) * 100}%`, height: '100%', background: 'var(--neon-green)' }} />
                        </div>
                        <div style={{ display: 'flex', justifyBetween: 'space-between', color: 'var(--text-muted)', fontSize: '0.65rem' }}>
                          <span>Catégorie: {m.data.tier}</span>
                          <span>Prochain audit: {m.data.nextBilling}</span>
                        </div>
                      </div>
                    )}

                    {/* Rich Response: Chart/Market recommendation Card */}
                    {m.richType === 'chart_advice' && m.data && (
                      <div style={{
                        background: 'rgba(0, 176, 255, 0.03)',
                        border: '1px solid rgba(0, 176, 255, 0.2)',
                        borderRadius: '8px',
                        padding: '12px',
                        fontSize: '0.75rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong>{m.data.asset}</strong>
                          <span className="badge badge-blue" style={{ fontSize: '0.6rem' }}>{m.data.recommendation}</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '8px' }}>
                          <div>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>Niveau de Risque :</span>
                            <div style={{ color: 'var(--neon-red)', fontWeight: '700' }}>{m.data.riskScore}</div>
                          </div>
                          <div>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>Volatilité :</span>
                            <div style={{ color: '#fff' }}>{m.data.volatility}</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Rich Response: File Analysis Output */}
                    {m.richType === 'file_analysis' && m.data && (
                      <div style={{
                        background: 'rgba(124, 77, 255, 0.03)',
                        border: '1px solid rgba(124, 77, 255, 0.25)',
                        borderRadius: '8px',
                        padding: '12px',
                        fontSize: '0.75rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--neon-purple)', fontWeight: '700' }}>
                          <FileText size={14} /> Fichier Analysé : {m.data.fileName}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '6px' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>Montant Facturé:</span>
                          <strong>{m.data.detectedAmount}</strong>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>Économie Estimée:</span>
                          <strong style={{ color: 'var(--neon-green)' }}>{m.data.savingsOpportunity}</strong>
                        </div>
                        <button 
                          onClick={() => alert('Micropaiement A2A lancé pour régler la facture sans frais.')}
                          className="btn-primary" 
                          style={{ marginTop: '6px', width: '100%', padding: '6px', fontSize: '0.7rem', justifyContent: 'center', background: 'var(--neon-purple)' }}
                        >
                          {m.data.action}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Loader during file analysis */}
              {fileAnalysisLoading && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--neon-purple)', padding: '10px' }}>
                  <RefreshCw size={14} className="animate-spin-slow" /> Extraction de métadonnées et analyse du fichier en cours...
                </div>
              )}

              {/* Voice Listening Waveform visualizer */}
              {listening && (
                <div style={{
                  background: 'rgba(0, 230, 118, 0.04)',
                  border: '1px solid rgba(0, 230, 118, 0.2)',
                  borderRadius: '12px',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <div style={{ display: 'flex', gap: '4px', alignItems: 'center', height: '30px' }}>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(bar => (
                      <div 
                        key={bar} 
                        style={{
                          width: '3px',
                          background: 'var(--neon-green)',
                          borderRadius: '2px',
                          animation: 'pulse-glow 0.8s infinite ease-in-out',
                          animationDelay: `${bar * 0.1}s`,
                          height: `${Math.floor(Math.random() * 20 + 8)}px`
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--neon-green)', fontWeight: '600' }}>
                    [ {listeningText} ]
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Simulated file selected preview */}
            {uploadedFile && !fileAnalysisLoading && (
              <div style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '10px 14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '10px',
                fontSize: '0.75rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FileText size={16} color="var(--neon-blue)" />
                  <div>
                    <strong>{uploadedFile.name}</strong>
                    <span style={{ color: 'var(--text-muted)', marginLeft: '8px' }}>({uploadedFile.size})</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    onClick={handleAnalyzeFile}
                    style={{
                      background: 'var(--neon-blue)',
                      color: '#000',
                      border: 'none',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: '700'
                    }}
                  >
                    Analyser
                  </button>
                  <button onClick={clearUploadedFile} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <X size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Input field and tools */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '10px' }}>
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputVal); }}
                style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
              >
                {/* File Upload Trigger */}
                <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '38px', height: '38px', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
                  <Paperclip size={18} color="var(--text-secondary)" />
                  <input 
                    type="file" 
                    onChange={triggerFileUploadSimulation} 
                    style={{ display: 'none' }} 
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg"
                  />
                </label>

                {/* Mic input trigger */}
                <button 
                  type="button" 
                  onClick={startVoiceInput}
                  style={{
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    width: '38px', 
                    height: '38px', 
                    borderRadius: '8px', 
                    background: listening ? 'rgba(0, 230, 118, 0.15)' : 'rgba(255,255,255,0.03)', 
                    border: '1px solid', 
                    borderColor: listening ? 'var(--neon-green)' : 'var(--border-color)',
                    cursor: 'pointer',
                    color: listening ? 'var(--neon-green)' : 'var(--text-secondary)'
                  }}
                >
                  <Mic size={18} />
                </button>

                <input 
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={`Posez une question sur vos finances en mode ${activeAgent}...`}
                  style={{ flex: 1, padding: '10px', fontSize: '0.85rem', height: '38px' }} 
                />
                
                <button type="submit" className="btn-primary" style={{ padding: '0 16px', height: '38px' }}>
                  <Send size={14} />
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Right: Quick Prompts & Trend Report Generator */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Quick Prompts Panel */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <HelpCircle size={16} color="var(--neon-blue)" /> Questions fréquentes
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {quickPrompts.map((p, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(p)}
                  style={{
                    textAlign: 'left',
                    background: 'rgba(255,255,255,0.01)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    fontSize: '0.75rem',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--neon-blue)'}
                  onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
                >
                  {p} →
                </button>
              ))}
            </div>
          </div>

          {/* AI Trends Report Generator */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Cpu size={16} color="var(--neon-purple)" /> Générateur de Rapport Financier IA
            </h3>
            
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.4' }}>
              Générez instantanément un rapport consolidé sur l'état des marchés financiers, prévisions de taux et opportunités.
            </p>

            <button 
              onClick={handleGenerateReport}
              disabled={generatingReport}
              className="btn-primary animate-pulse-glow"
              style={{ width: '100%', justifyContent: 'center', gap: '8px', background: 'var(--neon-purple)' }}
            >
              {generatingReport ? (
                <>
                  <RefreshCw size={16} className="animate-spin-slow" /> Compilation des données...
                </>
              ) : (
                <>
                  <Sparkles size={16} /> Générer le Rapport
                </>
              )}
            </button>

            {/* Generated Report Details */}
            {reportData && (
              <div style={{
                marginTop: '16px',
                padding: '14px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border-color)',
                fontSize: '0.75rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: 'var(--text-muted)' }}>
                  <span>Date: {reportData.date}</span>
                  <span style={{ color: 'var(--neon-green)' }}>Fiabilité: 98%</span>
                </div>
                <div style={{ marginBottom: '6px' }}>
                  <strong>Tendance:</strong> <span style={{ color: 'var(--neon-blue)' }}>{reportData.marketStatus}</span>
                </div>
                <div style={{ marginBottom: '6px' }}>
                  <strong>Top Actif Conseillé:</strong> {reportData.topPick}
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <strong>Risque global:</strong> {reportData.riskLevel}
                </div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.4', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '8px' }}>
                  {reportData.summary}
                </p>
                <button 
                  onClick={() => alert("Téléchargement du rapport complet sous format PDF.")}
                  style={{
                    width: '100%', 
                    marginTop: '12px', 
                    background: 'rgba(255,255,255,0.04)', 
                    border: '1px solid var(--border-color)',
                    color: '#fff',
                    padding: '6px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px'
                  }}
                >
                  <Download size={12} /> Télécharger (.PDF)
                </button>
              </div>
            )}

          </div>

          {/* Secure ZK Compliance badge */}
          <div className="glass-card" style={{ background: 'rgba(0, 230, 118, 0.03)', border: '1px solid rgba(0, 230, 118, 0.15)' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.8rem', color: 'var(--neon-green)' }}>
              <Shield size={16} /> Zero-Knowledge Security
            </div>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: '1.3' }}>
              Vos conversations IA sont chiffrées de bout en bout et aucun historique n'est stocké en clair ou partagé avec des tiers.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
