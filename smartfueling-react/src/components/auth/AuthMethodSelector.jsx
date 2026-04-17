import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useError } from '../../context/ErrorContext';
import { authenticateUser } from '../../services/authService';

export default function AuthMethodSelector({ onComplete }) {
  const { setUser, setAuthMethod, setIsAuthenticated } = useAuth();
  const { showError } = useError();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState(null);

  const handleAuth = async (method) => {
    setSelectedMethod(method);
    setIsLoading(true);
    
    try {
      const user = await authenticateUser(method);
      setUser(user);
      setAuthMethod(method);
      setIsAuthenticated(true);
      onComplete();
    } catch (error) {
      showError('Authentication failed. Please try again.', 'auth');
    } finally {
      setIsLoading(false);
    }
  };

  const methods = [
    { 
      id: 'card', 
      name: 'Insert/Tap Card', 
      desc: 'NFC, RFID & EMV Support', 
      icon: 'contactless', 
      color: 'bg-primary',
      accent: 'border-primary'
    },
    { 
      id: 'pin', 
      name: 'Secure PIN', 
      desc: 'Manual keypad entry', 
      icon: 'dialpad', 
      color: 'bg-accent',
      accent: 'border-accent'
    },
    { 
      id: 'biometric', 
      name: 'Biometrics', 
      desc: 'Face ID or Fingerprint', 
      icon: 'fingerprint', 
      color: 'bg-secondary',
      accent: 'border-secondary'
    }
  ];

  return (
    <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
      <div className="md:col-span-6 lg:col-span-7 flex flex-col space-y-8 animate-float">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-secondary font-mono text-xs uppercase tracking-[0.3em] font-bold">
            <span className="w-8 h-px bg-secondary/30"></span>
            Authentication Required
          </div>
          <h2 className="font-headline text-5xl md:text-7xl lg:text-8xl leading-none font-black text-white tracking-tighter">
            SECURE<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-300">ACCESS</span>
          </h2>
        </div>
        
        <p className="font-body text-xl text-on-surface-variant max-w-lg leading-relaxed">
          Unlock the fueling terminal by authenticating your identity. 
          Your transaction is secured by end-to-end encryption.
        </p>

        <div className="flex items-center gap-4 bg-white/5 p-6 rounded-3xl border border-white/5 w-fit backdrop-blur-sm">
          <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-secondary text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
          </div>
          <div>
            <div className="font-headline font-bold text-white text-lg">Revenue Authority Verified</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">Protocol v4.2.8 // Encrypted Layer</div>
          </div>
        </div>
      </div>

      <div className="md:col-span-6 lg:col-span-5 grid grid-cols-1 gap-5">
        {methods.map((method) => (
          <button 
            key={method.id}
            onClick={() => handleAuth(method.id)}
            disabled={isLoading}
            className={`
              group relative flex items-center gap-6 p-6 md:p-8 
              bg-surface-container-high hover:bg-surface-container-highest 
              rounded-3xl border border-white/5 transition-all duration-300 
              hover:translate-x-2 hover:shadow-premium disabled:opacity-50
              ${selectedMethod === method.id && isLoading ? 'ring-2 ring-primary animate-pulse' : ''}
            `}
          >
            <div className={`
              w-16 h-16 rounded-2xl ${method.color}/20 
              flex items-center justify-center transition-transform group-hover:scale-110
            `}>
              <span className={`material-symbols-outlined text-4xl text-${method.id === 'card' ? 'primary' : method.id === 'pin' ? 'accent' : 'secondary'}`}>
                {method.icon}
              </span>
            </div>
            <div className="text-left">
              <div className="font-headline text-2xl font-bold text-white mb-1">{method.name}</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">{method.desc}</div>
            </div>
            <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-on-surface-variant">arrow_forward_ios</span>
            </div>
            
            {/* Loading Indicator */}
            {selectedMethod === method.id && isLoading && (
              <div className="absolute inset-0 bg-background/60 backdrop-blur-sm rounded-3xl flex items-center justify-center">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce"></div>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
