import React, { useState, useEffect } from 'react';
import { Sparkles, Shield, CheckCircle, AlertCircle, Volume2, Lock } from 'lucide-react';

interface RiskOption {
  id: string;
  label: string;
  subtitle: string;
  aiApproval: boolean;
  aiNote: string;
}

interface Transaction {
  id: number;
  amount: number;
  date: string;
  time: string;
  aiSummary: string;
}

const App = () => {
  const [step, setStep] = useState('login');
  const [riskLevel, setRiskLevel] = useState<string | null>(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [invested, setInvested] = useState(false);
  const [aiMessage, setAiMessage] = useState('I am here to help you start safely');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [userName, setUserName] = useState('');
  const [inputUserName, setInputUserName] = useState('');

  useEffect(() => {
    const storedUserName = localStorage.getItem('userName');
    if (storedUserName) {
      setUserName(storedUserName);
      setStep('intro');
    }

    const storedTransactions = localStorage.getItem('transactions');
    if (storedTransactions) {
      setTransactions(JSON.parse(storedTransactions));
    }
  }, []);

  useEffect(() => {
    if (transactions.length > 0) {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    }
  }, [transactions]);

  const riskOptions: RiskOption[] = [
    { 
      id: 'safe', 
      label: 'Keep it safe', 
      subtitle: 'Protect my money',
      aiApproval: true,
      aiNote: 'Perfect choice for first-time investors'
    },
    { 
      id: 'balanced', 
      label: 'Steady growth', 
      subtitle: 'Balanced approach',
      aiApproval: true,
      aiNote: 'Good balance of safety and growth'
    },
    { 
      id: 'risky', 
      label: 'High returns', 
      subtitle: 'Higher risk',
      aiApproval: false,
      aiNote: 'I recommend starting safer for your first investment'
    }
  ];

  const handleRiskSelect = (option: RiskOption) => {
    if (!option.aiApproval) {
      setRiskLevel(option.id);
      setAiMessage(option.aiNote);
      return;
    }
    
    setAiThinking(true);
    setRiskLevel(option.id);
    
    setTimeout(() => {
      setAiThinking(false);
      setAiMessage(option.aiNote);
      setStep('readyToInvest');
    }, 1200);
  };

  const handleInvest = () => {
    setAiThinking(true);
    
    setTimeout(() => {
      setInvested(true);
      setStep('explained');
      setAiThinking(false);
      setAiMessage('Your rupees 10 is now working for you in a safe government-backed fund');
      
      const newTransaction = {
        id: Date.now(),
        amount: 10,
        date: new Date().toLocaleDateString('en-IN'),
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' } as const),
        aiSummary: 'Invested in low-risk government securities. Expected to grow slowly and safely.'
      };
      
      setTransactions(prev => [newTransaction, ...prev]);
    }, 1500);
  };

  const handleVoiceToggle = () => {
    setVoiceEnabled(!voiceEnabled);
  };

  const renderStep = () => {
    switch (step) {
      case 'login':
        return (
          <div className="space-y-10 text-center">
            <h1 className="serif text-6xl font-normal leading-tight">Welcome to AI-First Investing</h1>
            <p className="text-xl max-w-xl mx-auto" style={{color: 'var(--gray-2)'}}>
              What should we call you?
            </p>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (inputUserName.trim()) {
                setUserName(inputUserName.trim());
                localStorage.setItem('userName', inputUserName.trim());
                setStep('intro');
              }
            }}>
              <input
                type="text"
                value={inputUserName}
                onChange={(e) => setInputUserName(e.target.value)}
                placeholder="Enter your name"
                className="w-full max-w-md mx-auto text-center text-2xl p-4 border-4 border-black"
              />
              <button
                type="submit"
                className="mt-6 w-full max-w-md mx-auto bg-black text-white py-4 font-black text-xl uppercase tracking-wider hover:bg-gray-900 transition-colors border-black brutal-shadow"
                style={{borderWidth: '6px'}}
              >
                Continue
              </button>
            </form>
          </div>
        );
      case 'intro':
        return (
          <div className="space-y-12">
            <div className="space-y-6">
              <h1 className="serif text-7xl font-normal leading-none" style={{color: 'var(--black)'}}>
                Welcome, {userName}.<br/>Start investing safely with ₹10
              </h1>
              <p className="text-xl leading-relaxed max-w-xl" style={{color: 'var(--gray-2)'}}>
                Your AI guide will check every choice and explain everything in simple words. No confusion, no risk.
              </p>
            </div>

            <div className="border-black p-8 noise bg-white" style={{borderWidth: '6px', borderLeftWidth: '24px', borderLeftColor: 'var(--primary)'}}>
              <div className="flex gap-4">
                <Sparkles className="w-8 h-8 mt-1 flex-shrink-0" strokeWidth={3} style={{color: 'var(--primary)'}} />
                <div className="space-y-3">
                  <h3 className="font-black text-lg uppercase tracking-wide">AI Safety Promise</h3>
                  <p className="text-base leading-relaxed" style={{color: 'var(--gray-2)'}}>
                    I will guide you step by step, stop risky choices, and explain what happens with your money in plain language.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => setStep('riskCheck')}
                className="w-full bg-black text-white py-6 font-black text-xl uppercase tracking-wider hover:bg-gray-900 transition-colors border-black brutal-shadow"
                style={{borderWidth: '6px'}}
              >
                Start with AI Safety Check
              </button>
              <button
                onClick={() => setStep('explained')}
                disabled={transactions.length === 0}
                className="w-full bg-white text-black py-6 font-black text-xl uppercase tracking-wider hover:bg-gray-200 transition-colors border-black brutal-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                style={{borderWidth: '6px'}}
              >
                View Transactions
              </button>
            </div>
          </div>
        );
      case 'riskCheck':
        return (
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="inline-block border-4 border-black px-4 py-2" style={{backgroundColor: 'var(--ai-blue)', color: 'var(--white)'}}>
                <span className="font-black text-xs uppercase tracking-widest" style={{letterSpacing: '0.2em'}}>AI Safety Check</span>
              </div>
              <h2 className="serif text-6xl font-normal leading-tight" style={{color: 'var(--black)'}}>
                How do you want to grow your money?
              </h2>
              <p className="text-xl" style={{color: 'var(--gray-2)'}}>
                I will check each option and guide you to the safest choice.
              </p>
            </div>

            <div className="space-y-6">
              {riskOptions.map((option) => {
                const isSelected = riskLevel === option.id;
                const isLocked = !option.aiApproval;
                const borderColor = isSelected ? (isLocked ? 'var(--gray-3)' : 'var(--ai-blue)') : 'var(--black)';
                
                return (
                  <button
                    key={option.id}
                    onClick={() => handleRiskSelect(option)}
                    disabled={aiThinking}
                    className="w-full text-left p-8 transition-all noise"
                    style={{
                      borderWidth: '6px',
                      borderColor: borderColor,
                      backgroundColor: 'var(--white)',
                      opacity: (aiThinking || (isLocked && isSelected)) ? 0.6 : 1,
                      cursor: (isLocked && isSelected) ? 'not-allowed' : 'pointer'
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="font-black text-2xl uppercase tracking-wide" style={{color: 'var(--black)'}}>
                            {option.label}
                          </div>
                          {isLocked && isSelected && (
                            <div className="flex items-center gap-2 border-2 px-2 py-1" style={{borderColor: 'var(--gray-3)'}}>
                              <Lock className="w-4 h-4" strokeWidth={3} style={{color: 'var(--gray-3)'}} />
                              <span className="font-bold text-xs uppercase" style={{color: 'var(--gray-3)'}}>Locked by AI</span>
                            </div>
                          )}
                        </div>
                        {isLocked && isSelected && (
                          <p className="text-xs" style={{color: 'var(--gray-4)'}}>
                            Available after gaining experience
                          </p>
                        )}
                        <div className="text-base" style={{color: 'var(--gray-3)'}}>
                          {option.subtitle}
                        </div>
                        {isSelected && !aiThinking && (
                          <div className="mt-6 pt-6 border-t-4" style={{borderColor: borderColor}}>
                            <div className="flex items-start gap-3">
                              {isLocked ? (
                                <AlertCircle className="w-6 h-6 mt-1 flex-shrink-0" strokeWidth={3} style={{color: 'var(--gray-3)'}} />
                              ) : (
                                <CheckCircle className="w-6 h-6 mt-1 flex-shrink-0" strokeWidth={3} style={{color: 'var(--ai-blue)'}} />
                              )}
                              <p className="text-base font-bold leading-relaxed">
                                AI says: {option.aiNote}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                      {isSelected && aiThinking && (
                        <Sparkles className="w-7 h-7 ai-pulse flex-shrink-0" strokeWidth={3} style={{color: 'var(--ai-blue)'}} />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      case 'readyToInvest':
        return (
          <div className="space-y-10">
            <div className="border-black p-8 noise bg-white" style={{borderWidth: '6px', borderLeftWidth: '24px', borderLeftColor: 'var(--ai-blue)'}}>
              <div className="flex gap-4">
                <CheckCircle className="w-8 h-8 flex-shrink-0" strokeWidth={3} style={{color: 'var(--ai-blue)'}} />
                <div className="space-y-2">
                  <h3 className="font-black text-xl uppercase tracking-wide">Approved by AI Safety Check</h3>
                  <p className="text-sm" style={{color: 'var(--gray-3)'}}>
                    Based on your preference for capital protection.
                  </p>
                  <p className="text-base leading-relaxed" style={{color: 'var(--gray-2)'}}>
                    This is a safe choice for your first investment.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center py-12 space-y-4">
              <div className="serif text-8xl font-normal" style={{color: 'var(--black)'}}>
                ₹10
              </div>
              <p className="text-xl" style={{color: 'var(--gray-3)'}}>Your first safe investment</p>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleInvest}
                disabled={aiThinking}
                className="w-full text-white py-7 font-black text-2xl uppercase tracking-wider transition-all brutal-shadow disabled:opacity-50"
                style={{
                  borderWidth: '6px',
                  borderColor: 'var(--black)',
                  backgroundColor: 'var(--primary)'
                }}
              >
                {aiThinking ? 'AI is processing...' : 'Invest ₹10 Safely'}
              </button>
              
              <p className="text-sm text-center leading-relaxed" style={{color: 'var(--gray-3)'}}>
                AI has restricted this investment to low-risk options only.
              </p>
            </div>

            <button
              onClick={() => setStep('riskCheck')}
              className="w-full py-4 font-bold text-lg uppercase tracking-wider border-4 border-black hover:bg-black hover:text-white transition-colors"
            >
              Change my choice
            </button>
          </div>
        );
      case 'explained':
        return (
          <div className="completion-frame">
            <div className="space-y-10">
              <div className="text-center py-10 space-y-6">
                <div className="inline-flex items-center justify-center border-black p-6 bg-white" style={{borderWidth: '6px'}}>
                  <CheckCircle className="w-16 h-16" strokeWidth={3} style={{color: 'var(--ai-blue)'}} />
                </div>
                <h2 className="serif text-6xl font-normal leading-tight" style={{color: 'var(--black)'}}>
                  Investment complete
                </h2>
                <p className="text-xl" style={{color: 'var(--gray-3)'}}>Let me explain what just happened</p>
              </div>

              <div className="ai-reasoning-card">
                <div className="border-black p-10 noise bg-white" style={{borderWidth: '6px', borderTopWidth: '24px', borderTopColor: 'var(--ai-blue)'}}>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <Sparkles className="w-8 h-8 flex-shrink-0" strokeWidth={3} style={{color: 'var(--ai-blue)'}} />
                      <h3 className="font-black text-2xl uppercase tracking-wide">Why AI chose this for you</h3>
                    </div>
                    <div className="space-y-5 text-base leading-relaxed" style={{color: 'var(--gray-1)'}}>
                      <p>
                        Your ₹10 is now in a government-backed savings fund. Think of it like a bank fixed deposit, but slightly better.
                      </p>
                      <p>
                        The government uses this money for safe projects and pays you back slowly over time. It is one of the safest places for money.
                      </p>
                      <p className="font-bold text-lg">
                        You can take it out anytime. There is no lock-in period.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {transactions.length > 0 && (
                <div className="space-y-6">
                  <h3 className="font-black text-xs uppercase tracking-widest" style={{letterSpacing: '0.2em', color: 'var(--gray-3)'}}>
                    Transaction Log
                  </h3>
                  {transactions.map((tx, index) => (
                    <div key={tx.id} className={`transaction-receipt border-4 border-black p-6 bg-white noise ${index % 2 === 0 ? 'bg-gray-50' : ''}`}>
                      <div className="flex justify-between items-start mb-4 pb-4 border-b-2 border-black">
                        <div className="space-y-1">
                          <div className="font-black text-3xl">+₹{tx.amount}</div>
                          <div className="text-xs uppercase tracking-wider font-bold" style={{color: 'var(--gray-3)'}}>
                            {tx.date} • {tx.time}
                          </div>
                        </div>
                        <div className="border-black px-3 py-2 font-black text-xs uppercase tracking-widest invested-tag" style={{borderWidth: '3px', color: 'var(--black)'}}>
                          INVESTED
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="font-black text-xs uppercase tracking-widest" style={{letterSpacing: '0.2em', color: 'var(--ai-blue)'}}>
                          AI-Generated Summary
                        </div>
                        <p className="text-base leading-relaxed" style={{color: 'var(--gray-2)'}}>
                          {tx.aiSummary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => {
                  setStep('intro');
                  setRiskLevel(null);
                  setInvested(false);
                  setAiMessage('I am here to help you start safely');
                }}
                className="w-full bg-black text-white py-6 font-black text-xl uppercase tracking-wider hover:bg-gray-900 transition-colors border-black brutal-shadow"
                style={{borderWidth: '6px'}}
              >
                Make Another Investment
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">

      {/* AI Guide Panel */}
      <div className="ai-guide-bar bg-white border-black noise" style={{borderBottomWidth: '6px'}}>
        <div className="app-container py-6 grid-bg">
          <div className="flex items-start gap-4">
            <div className="mt-1 border-4 border-black p-2 bg-white">
              {aiThinking ? (
                <Sparkles className="w-6 h-6 text-blue-600 ai-pulse" strokeWidth={3} />
              ) : (
                <Shield className="w-6 h-6" strokeWidth={3} style={{color: 'var(--ai-blue)'}} />
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-black text-xs uppercase tracking-widest" style={{letterSpacing: '0.15em'}}>Your AI Guide</h3>
                <button 
                  onClick={handleVoiceToggle}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider border-2 px-3 py-1 transition-colors"
                  style={{
                    borderColor: voiceEnabled ? 'var(--ai-blue)' : 'var(--black)',
                    backgroundColor: voiceEnabled ? 'var(--ai-blue)' : 'transparent',
                    color: voiceEnabled ? 'var(--white)' : 'var(--black)'
                  }}
                >
                  <Volume2 className="w-3 h-3" strokeWidth={3} />
                  {voiceEnabled ? 'ON' : 'OFF'}
                </button>
              </div>
              <p className="text-base leading-relaxed" style={{color: 'var(--gray-2)'}}>
                {aiThinking ? 'Checking this choice for you...' : aiMessage}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pb-24 app-container">
        {renderStep()}
      </div>

      {/* Footer */}
      <div className="border-black bg-white noise grid-bg footer" style={{borderTopWidth: '6px'}}>
        <div className="app-container py-12 space-y-4">
          <h4 className="font-black text-xs uppercase tracking-widest" style={{letterSpacing: '0.2em'}}>Responsible AI Commitment</h4>
          <p className="text-sm leading-relaxed max-w-2xl" style={{color: 'var(--gray-2)'}}>
            This is a demonstration of AI-guided financial onboarding. No real money is involved. AI recommendations are for educational purposes only and should not be considered financial advice.
          </p>
          <p className="text-sm leading-relaxed max-w-2xl" style={{color: 'var(--gray-2)'}}>
            AI assistance powered by <a href="https://www.anthropic.com" target="_blank" rel="noreferrer" className="underline">Anthropic</a>. All explanations are generated to be clear, simple, and beginner-friendly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
