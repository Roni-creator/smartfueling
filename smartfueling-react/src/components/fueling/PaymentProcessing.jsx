import { useState, useEffect } from 'react';
import { useError } from '../../context/ErrorContext';
import { processPayment } from '../../services/paymentService';

export default function PaymentProcessing({ fuelingData, onSuccess, onFailure }) {
  const { showError } = useError();
  const [status, setStatus] = useState('processing');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    const processPaymentAsync = async () => {
      try {
        await processPayment(fuelingData.totalCost);
        setStatus('success');
        setTimeout(() => {
          onSuccess();
        }, 2000);
      } catch (error) {
        setStatus('failure');
        showError(error.message, 'payment');
        setTimeout(() => {
          onFailure();
        }, 2000);
      }
    };

    const timeoutId = setTimeout(processPaymentAsync, 3500);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timeoutId);
    };
  }, [fuelingData.totalCost, onSuccess, onFailure, showError]);

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full blur-[140px] pointer-events-none transition-colors duration-1000 ${
        status === 'processing' ? 'bg-primary/5' : status === 'success' ? 'bg-secondary/10' : 'bg-error/10'
      }`}></div>

      {/* Header */}
      <header className="fixed top-0 z-50 flex justify-between items-center w-full px-8 md:px-12 h-24 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-xl">payments</span>
          </div>
          <h1 className="font-headline font-bold tracking-tight text-lg uppercase">Secure Payment</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            <div className={`w-2 h-2 rounded-full ${status === 'processing' ? 'bg-primary animate-pulse' : status === 'success' ? 'bg-secondary' : 'bg-error'}`}></div>
            <span className="font-mono text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">
              {status === 'processing' ? 'Authorizing' : status === 'success' ? 'Settled' : 'Declined'}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-24 pb-32 px-8 flex flex-col items-center justify-center relative z-10">
        <div className="max-w-xl w-full text-center">
          {status === 'processing' && (
            <div className="animate-float">
              <div className="mb-12 relative inline-block">
                <div className="w-40 h-40 rounded-[2.5rem] bg-surface-container flex items-center justify-center shadow-premium border border-white/5">
                  <div className="w-24 h-24 rounded-full border-[6px] border-primary/20 border-t-primary animate-spin"></div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-2xl bg-surface-container-high flex items-center justify-center border border-white/10 shadow-glow">
                  <span className="material-symbols-outlined text-primary text-3xl">lock</span>
                </div>
              </div>
              
              <div className="space-y-4 mb-12">
                <h2 className="font-headline text-5xl font-black text-white tracking-tighter">
                  AUTHORIZING<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-300">PAYMENT</span>
                </h2>
                <p className="font-body text-lg text-on-surface-variant">
                  Initiating secure handshake with your financial provider.
                </p>
              </div>

              <div className="bg-surface-container p-8 rounded-3xl border border-white/5 shadow-premium">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Encrypted Tunnel</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">{Math.round(Math.min(progress, 100))}%</span>
                </div>
                <div className="w-full bg-background/50 rounded-full h-3 overflow-hidden border border-white/5">
                  <div 
                    className="h-full bg-primary shadow-glow transition-all duration-300 ease-out"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          {status === 'success' && (
            <div className="animate-in fade-in zoom-in duration-500">
              <div className="mb-12 relative inline-block">
                <div className="w-40 h-40 rounded-[2.5rem] bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-glow-success">
                  <span className="material-symbols-outlined text-7xl text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                </div>
              </div>
              
              <div className="space-y-4 mb-10">
                <h2 className="font-headline text-5xl font-black text-white tracking-tighter">
                  PAYMENT<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-secondary-300">CONFIRMED</span>
                </h2>
                <p className="font-body text-lg text-on-surface-variant">
                  Your transaction has been settled. Preparing your receipt.
                </p>
              </div>

              <div className="bg-surface-container p-10 rounded-[2.5rem] border border-secondary/20 shadow-premium relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                  <span className="material-symbols-outlined text-9xl text-secondary">verified</span>
                </div>
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-secondary font-bold">Total Settled</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-headline text-2xl text-secondary font-bold">$</span>
                    <span className="font-headline text-7xl font-black text-white tracking-tighter tabular-nums leading-none">
                      {fuelingData.totalCost.toFixed(2)}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-on-surface-variant mt-6 uppercase tracking-widest">
                    {fuelingData.litersDispensed.toFixed(2)} L @ $1.965/L
                  </p>
                </div>
              </div>
            </div>
          )}

          {status === 'failure' && (
            <div className="animate-in fade-in zoom-in duration-500">
              <div className="mb-12 relative inline-block">
                <div className="w-40 h-40 rounded-[2.5rem] bg-error/10 flex items-center justify-center border border-error/20">
                  <span className="material-symbols-outlined text-7xl text-error" style={{fontVariationSettings: "'FILL' 1"}}>error</span>
                </div>
              </div>
              
              <div className="space-y-4 mb-10">
                <h2 className="font-headline text-5xl font-black text-white tracking-tighter">
                  TRANSACTION<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-error to-red-400">DECLINED</span>
                </h2>
                <p className="font-body text-lg text-on-surface-variant">
                  Financial gateway handshake failed. Redirecting to retry.
                </p>
              </div>

              <div className="bg-surface-container p-8 rounded-[2rem] border border-error/20 shadow-premium">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-12 h-12 rounded-xl bg-error/20 flex items-center justify-center border border-error/30 shrink-0">
                    <span className="material-symbols-outlined text-error text-2xl">warning</span>
                  </div>
                  <div>
                    <span className="block font-headline font-bold text-white uppercase tracking-tight">Security Timeout</span>
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">Protocol Error Code: 0x42-PAY-F</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="fixed bottom-0 w-full z-50 flex justify-center items-center h-24 border-t border-white/5 bg-background/50 backdrop-blur-sm">
        <div className="flex items-center gap-3 grayscale opacity-30">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] font-bold">Encrypted via Monolith Systems v4.2</span>
        </div>
      </footer>
    </div>
  );
}
