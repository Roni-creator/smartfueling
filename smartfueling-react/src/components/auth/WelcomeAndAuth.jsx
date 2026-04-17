import { useAuth } from '../../context/AuthContext';
import AuthMethodSelector from './AuthMethodSelector';

export default function WelcomeAndAuth({ onAuthenticate }) {
  const { setRole } = useAuth();

  const handleCancel = () => {
    setRole(null);
    window.location.reload();
  };

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] pointer-events-none"></div>

      {/* Header */}
      <header className="fixed top-0 z-50 flex justify-between items-center w-full px-8 md:px-12 h-24 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary-600 flex items-center justify-center shadow-glow">
            <span className="material-symbols-outlined text-white text-2xl">shield_locked</span>
          </div>
          <div className="flex flex-col">
            <h1 className="font-headline font-bold tracking-tight text-xl leading-none">STATION KM-0824</h1>
            <span className="text-[10px] font-mono text-on-surface-variant tracking-[0.2em] mt-1">SECURE TERMINAL NODE</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
            <div className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-glow-success"></div>
            <span className="font-mono text-[10px] uppercase tracking-widest font-bold text-secondary">Network Active</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-on-surface-variant border border-white/5">
            <span className="material-symbols-outlined text-xl">wifi</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-24 pb-32 px-8 flex flex-col items-center justify-center relative z-10">
        <AuthMethodSelector onComplete={onAuthenticate} />
      </main>

      {/* Footer Navigation */}
      <nav className="fixed bottom-0 w-full z-50 flex justify-center items-center gap-8 md:gap-16 px-8 bg-background/80 backdrop-blur-xl h-28 border-t border-white/5 shadow-premium">
        <button 
          onClick={handleCancel} 
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-error transition-all duration-300 group"
        >
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-error/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">close</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Cancel</span>
        </button>
        
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">help_center</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Support</span>
        </button>
        
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-accent transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-accent/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">report</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Emergency</span>
        </button>
      </nav>
    </div>
  );
}
