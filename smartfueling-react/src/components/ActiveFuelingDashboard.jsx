import { useState, useEffect } from 'react';

export default function ActiveFuelingDashboard({ onStopFueling, onCancel }) {
  const [litersDispensed, setLitersDispensed] = useState(0);
  const [currentTotal, setCurrentTotal] = useState(0);
  const [isActive, setIsActive] = useState(true);

  const PRICE_PER_LITER = 1.965;

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setLitersDispensed(prev => {
        const newValue = parseFloat((prev + 0.05).toFixed(2));
        setCurrentTotal(parseFloat((newValue * PRICE_PER_LITER).toFixed(2)));
        return newValue;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isActive]);

  const handleStopFueling = () => {
    setIsActive(false);
    onStopFueling();
  };

  const handleCancel = () => {
    setIsActive(false);
    onCancel();
  };

  const progressPercent = Math.min((litersDispensed / 55) * 100, 100);
  const progressOffset = 552.92 - (552.92 * progressPercent / 100);

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary selection:text-on-primary">
      <header className="bg-[#0b1326] text-[#b2c5ff] font-['Space_Grotesk'] font-bold tracking-tight docked full-width top-0 bg-[#131b2e] flat no shadows flex justify-between items-center w-full px-10 h-20 fixed z-50">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-2xl">security</span>
          <span className="text-xl font-bold text-[#b2c5ff]">STATION ID: KM-0824</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-full">
            <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-tertiary status-pulse' : 'bg-outline'}`}></div>
            <span className="font-label text-[10px] uppercase tracking-widest text-tertiary">{isActive ? 'Live System' : 'Stopped'}</span>
          </div>
          <span className="material-symbols-outlined text-2xl">wifi</span>
        </div>
      </header>

      <main className="min-h-screen pt-28 pb-32 px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-10">
            <div className="flex flex-col gap-2">
              <h1 className="font-headline text-display-lg text-6xl font-bold tracking-tighter text-on-surface">FUELING IN PROGRESS</h1>
              <div className="flex items-center gap-4">
                <span className="font-label uppercase tracking-[0.2em] text-secondary text-xs">Nozzle 04 • Super Premium 98</span>
                <div className="h-px flex-grow bg-outline-variant opacity-20"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-low p-10 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <span className="material-symbols-outlined text-8xl">water_drop</span>
                </div>
                <p className="font-label text-xs uppercase tracking-widest text-primary mb-6">Liters Dispensed</p>
                <div className="flex items-baseline gap-4">
                  <span className="font-headline text-8xl font-bold tracking-tight text-on-surface tabular-nums">{litersDispensed.toFixed(2)}</span>
                  <span className="font-headline text-4xl text-outline font-light">L</span>
                </div>
                <div className="mt-8 h-1 w-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full bg-tertiary" style={{ width: `${progressPercent}%` }}></div>
                </div>
              </div>

              <div className="bg-surface-container-high p-10 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <span className="material-symbols-outlined text-8xl">payments</span>
                </div>
                <p className="font-label text-xs uppercase tracking-widest text-tertiary mb-6">Current Total</p>
                <div className="flex items-baseline gap-4">
                  <span className="font-headline text-4xl text-tertiary font-medium">$</span>
                  <span className="font-headline text-8xl font-bold tracking-tight text-on-surface tabular-nums">{currentTotal.toFixed(2)}</span>
                </div>
                <div className="mt-8 flex justify-between items-center">
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline">Price Per Liter</span>
                  <span className="font-headline text-xl font-bold text-on-surface">${PRICE_PER_LITER.toFixed(3)}</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-8 rounded-xl flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-tertiary">speed</span>
                  <span className="font-label text-sm font-bold uppercase tracking-widest">Flow Rate Visualization</span>
                </div>
                <span className="font-headline text-tertiary font-bold">12.5 L/MIN</span>
              </div>
              <div className="relative h-24 bg-surface-container-lowest rounded-lg overflow-hidden flex items-center">
                <div className="absolute inset-0 flow-wave opacity-20"></div>
                <div className="flex items-end justify-around w-full px-4 gap-1 h-12">
                  <div className="w-full bg-tertiary/40 rounded-t-sm" style={{ height: '60%' }}></div>
                  <div className="w-full bg-tertiary/60 rounded-t-sm" style={{ height: '80%' }}></div>
                  <div className="w-full bg-tertiary/40 rounded-t-sm" style={{ height: '50%' }}></div>
                  <div className="w-full bg-tertiary/80 rounded-t-sm" style={{ height: '90%' }}></div>
                  <div className="w-full bg-tertiary/50 rounded-t-sm" style={{ height: '70%' }}></div>
                  <div className="w-full bg-tertiary/70 rounded-t-sm" style={{ height: '85%' }}></div>
                  <div className="w-full bg-tertiary/40 rounded-t-sm" style={{ height: '40%' }}></div>
                  <div className="w-full bg-tertiary/90 rounded-t-sm" style={{ height: '100%' }}></div>
                  <div className="w-full bg-tertiary/50 rounded-t-sm" style={{ height: '65%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <div className="bg-surface-container-high p-8 rounded-xl flex flex-col items-center gap-8 border-l-4 border-primary">
              <div className="w-48 h-48 rounded-full border-8 border-surface-container-highest relative flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle 
                    className="text-primary" 
                    cx="96" 
                    cy="96" 
                    fill="transparent" 
                    r="88" 
                    stroke="currentColor" 
                    strokeDasharray="552.92" 
                    strokeDashoffset={progressOffset}
                    strokeWidth="8"
                  ></circle>
                </svg>
                <div className="text-center">
                  <span className="font-headline text-4xl font-bold">{Math.round(progressPercent)}%</span>
                  <p className="font-label text-[10px] uppercase tracking-widest text-outline mt-1">Full</p>
                </div>
              </div>
              <div className="w-full space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Estimated Max</span>
                  <span className="font-bold">55.00 L</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Remaining Cap.</span>
                  <span className="font-bold">{Math.max(55 - litersDispensed, 0).toFixed(2)} L</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-8 rounded-xl flex flex-col gap-6">
              <h3 className="font-headline text-lg font-bold">TRANSACTION INFO</h3>
              <div className="space-y-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline">Payment Method</span>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">contactless</span>
                    <span className="font-bold">VISA •••• 8829</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline">Station Address</span>
                  <span className="font-medium">Block 42, Sector G, Monolith Plaza</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleStopFueling}
              className="mt-auto group bg-error-container hover:bg-error transition-all duration-300 rounded-xl p-8 flex flex-col items-center gap-4"
            >
              <div className="bg-white/10 p-4 rounded-full group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl text-on-error-container" style={{fontVariationSettings: "'FILL' 1"}}>emergency</span>
              </div>
              <div className="text-center">
                <span className="block font-headline text-2xl font-black tracking-tighter text-on-error-container">STOP FUELING</span>
                <span className="block font-label text-[10px] uppercase tracking-[0.3em] text-on-error-container/70 mt-1">Immediate Cut-off</span>
              </div>
            </button>
          </div>
        </div>
      </main>

      <nav className="bg-[#0b1326] text-[#b2c5ff] font-['Manrope'] uppercase tracking-widest text-[10px] font-bold fixed bottom-0 w-full z-50 flex justify-around items-center px-16 h-24 shadow-[0px_-24px_48px_rgba(0,0,0,0.4)]">
        <button onClick={handleCancel} className="flex flex-col items-center justify-center text-[#31394d] p-4 hover:text-[#b2c5ff] transition-all">
          <span className="material-symbols-outlined text-2xl mb-1">close</span>
          <span>CANCEL</span>
        </button>
        <button className="flex flex-col items-center justify-center text-[#31394d] p-4 hover:text-[#b2c5ff] transition-all">
          <span className="material-symbols-outlined text-2xl mb-1">help_outline</span>
          <span>HELP</span>
        </button>
        <button className="flex flex-col items-center justify-center bg-gradient-to-br from-[#b2c5ff] to-[#0052cc] text-white rounded-xl p-4 active:scale-95 duration-150 transition-all">
          <span className="material-symbols-outlined text-2xl mb-1">emergency</span>
          <span>EMERGENCY</span>
        </button>
      </nav>

      <div className="fixed inset-0 pointer-events-none -z-10 opacity-30">
        <img 
          className="w-full h-full object-cover" 
          alt="abstract tech texture" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKJlx5EYbs-zRpHPTvHrRurIot3LqvLN7ffUvIjH_7OrwbxODIh1Yp7wE4KjXqtvDhTrLDljEscZE7OXs9tGIuQFjGofAaLVF7b19n_aHhS4W-d2F6O8j8tfsGm_6aLbwd0CYEBH8eANGTMSQ_3iKyy7PsDCx4lxxK9st6eD62aoxRMhylxTCmFH0-XwZ0ID6eg6wvPYKgy7tNEL3uD7B8r5jaMZ_7G7G8iu0miWuR2ttbGnL6GASJXQEGYVLG1nD5n4AnDOfOcVs" 
        />
      </div>
    </div>
  );
}
