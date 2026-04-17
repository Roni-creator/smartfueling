import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function VehicleRegistration({ onStartFueling, onShowHistory }) {
  const { user } = useAuth();
  const [vehicleData, setVehicleData] = useState({
    licensePlate: '',
    make: '',
    model: '',
    fuelType: '',
    owner: null
  });

  useEffect(() => {
    if (user) {
      setVehicleData(prev => ({
        ...prev,
        owner: user,
        licensePlate: 'KINETIC-824',
        make: 'Volt-X',
        model: 'Prime-EV',
        fuelType: 'High-Density Ion'
      }));
    }
  }, [user]);

  const handleStartFueling = () => {
    onStartFueling(vehicleData);
  };

  const userName = user?.name || 'Guest';
  
  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-5%] right-[-5%] w-[30%] h-[30%] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] left-[-5%] w-[25%] h-[25%] bg-secondary/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Header */}
      <header className="fixed top-0 z-50 flex justify-between items-center w-full px-8 md:px-12 h-24 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-xl">commute</span>
          </div>
          <h1 className="font-headline font-bold tracking-tight text-lg">STATION KM-0824</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></div>
            <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-secondary">System Ready</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-mono text-on-surface-variant leading-none mb-1">NODE AUTHENTICATED</p>
              <p className="text-xs font-bold leading-none">{userName}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-surface-container-high border border-white/10 flex items-center justify-center overflow-hidden">
              <img src={`https://ui-avatars.com/api/?name=${userName}&background=3b82f6&color=fff`} alt="Avatar" />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-32 pb-32 px-8 md:px-12 max-w-7xl mx-auto w-full z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl animate-float">
            <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-[0.3em] font-bold mb-4">
              <span className="w-8 h-px bg-primary/30"></span>
              Session Verified
            </div>
            <h2 className="font-headline text-5xl md:text-7xl font-black leading-none tracking-tighter text-white mb-6">
              Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-300">{userName}</span>
            </h2>
            <p className="font-body text-lg text-on-surface-variant leading-relaxed">
              Biometric handshake complete. Your vehicle telematics are synchronized with the regional fueling protocol.
            </p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10 flex items-center gap-5 shadow-premium">
            <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>verified</span>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">Revenue Status</p>
              <p className="font-headline text-lg font-bold text-secondary tracking-tight">Authenticated Node</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Vehicle Card */}
          <div className="lg:col-span-7 bg-surface-container rounded-[2.5rem] overflow-hidden border border-white/5 flex flex-col shadow-premium group">
            <div className="relative h-72 w-full overflow-hidden">
              <img 
                alt="Modern electric vehicle" 
                className="w-full h-full object-cover grayscale opacity-40 transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-60" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4xxdEHyrl4JVrAarW1YRH3o9Sje_uO7GytLmQnSON7GMW3QwaQutU1EsAcVqMJEm3qUHO3EsPlLXctVPjtX6Cw6jFvo7nFE0a0-kYQMMY2Q45riZsIyrMjJVs5jmGvfP46plFugB2HhXj93MizNQLT8qcQH9eKh0DheoOwQhZMR1j405eWFwHtWV7FnO-P6GOSpmrglpFOii7JX_ITDjZZ4l1sqp1Ck1VzV-_3kqO12XzlyahQ6jGrowFnRkjVvYP4DdBtNrIeHY" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/20 to-transparent"></div>
              <div className="absolute top-6 right-6">
                <span className="bg-primary/20 backdrop-blur-md border border-primary/30 text-primary px-4 py-1.5 rounded-full text-[10px] font-bold font-mono uppercase tracking-widest shadow-glow">Active Vehicle</span>
              </div>
              <div className="absolute bottom-8 left-10">
                <h3 className="font-headline text-4xl font-black text-white tracking-tight">2024 VOLT-X PRIME</h3>
                <p className="font-mono text-xs text-on-surface-variant uppercase tracking-[0.2em] mt-2">Next Gen Performance EV</p>
              </div>
            </div>
            
            <div className="p-10 grid grid-cols-2 gap-y-10 gap-x-6 bg-surface-container/50">
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">License Plate</p>
                <p className="font-headline text-2xl font-bold text-white tracking-widest">KINETIC-824</p>
              </div>
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">Fuel Protocol</p>
                <p className="font-headline text-2xl font-bold text-white">High-Density Ion</p>
              </div>
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">Battery Status</p>
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-grow bg-white/5 rounded-full overflow-hidden max-w-[120px]">
                    <div className="h-full bg-secondary w-[42%] rounded-full shadow-glow-success"></div>
                  </div>
                  <span className="font-headline text-xl font-bold text-secondary">42%</span>
                </div>
              </div>
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">Telematics</p>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl animate-pulse">sync</span>
                  <p className="font-headline text-xl font-bold text-white">Cloud Synced</p>
                </div>
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-surface-container p-10 rounded-[2.5rem] border border-white/5 shadow-premium flex flex-col relative overflow-hidden group">
              <div className="absolute top-[-20%] right-[-20%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[60px] pointer-events-none group-hover:bg-primary/10 transition-colors"></div>
              
              <div className="flex justify-between items-start mb-10 relative z-10">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant mb-2">Linked Wallet Balance</p>
                  <h2 className="font-headline text-5xl font-black text-white">$1,428<span className="text-on-surface-variant text-2xl">.50</span></h2>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <span className="material-symbols-outlined text-primary text-3xl">account_balance_wallet</span>
                </div>
              </div>
              
              <div className="bg-background/40 backdrop-blur-sm rounded-3xl p-6 border border-white/5 flex justify-between items-center relative z-10 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center border border-white/10">
                    <span className="material-symbols-outlined text-white text-2xl">credit_card</span>
                  </div>
                  <div>
                    <span className="block font-headline font-bold text-white tracking-tight">VISA •••• 8824</span>
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">Auto-Pay Enabled</span>
                  </div>
                </div>
                <span className="bg-secondary/20 text-secondary text-[9px] font-black font-mono px-3 py-1.5 rounded-full uppercase tracking-widest border border-secondary/20 shadow-glow-success">Primary</span>
              </div>
            </div>

            <button 
              onClick={handleStartFueling}
              className="group relative w-full h-full min-h-[160px] bg-primary rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-glow hover:-translate-y-1 active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-800 transition-all duration-500"></div>
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
              <div className="absolute top-0 left-0 w-full h-full bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              
              <div className="relative z-10 flex flex-col items-center gap-3">
                <span className="font-headline text-4xl font-black text-white tracking-[0.1em] uppercase">Start Fueling</span>
                <div className="flex items-center gap-3 text-white/70 font-mono text-[10px] uppercase tracking-[0.3em]">
                  <span className="w-4 h-px bg-white/30"></span>
                  Ready to dispense
                  <span className="material-symbols-outlined text-sm animate-bounce">arrow_downward</span>
                  <span className="w-4 h-px bg-white/30"></span>
                </div>
              </div>
            </button>

            <div className="bg-background/40 p-6 rounded-3xl border border-white/5 flex gap-5 items-center">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-primary text-xl">info</span>
              </div>
              <p className="text-[11px] font-body text-on-surface-variant leading-relaxed">
                <span className="text-white font-bold block mb-0.5">Protocol Notice</span>
                Automated billing handshake active under Sec 8.4 of the Smart City Transit Act.
              </p>
            </div>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 w-full z-50 flex justify-center items-center gap-8 md:gap-16 px-8 bg-background/80 backdrop-blur-xl h-28 border-t border-white/5 shadow-premium">
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-error transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-error/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">close</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Cancel</span>
        </button>
        
        <button 
          onClick={onShowHistory}
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300 group"
        >
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">history</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">History</span>
        </button>
        
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-accent transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-accent/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">emergency</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Emergency</span>
        </button>
      </nav>
    </div>
  );
}
