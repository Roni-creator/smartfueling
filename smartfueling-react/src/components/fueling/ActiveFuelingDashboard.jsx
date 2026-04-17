import { useState, useEffect } from 'react';
import { useFueling } from '../../context/FuelingContext';

export default function ActiveFuelingDashboard({ vehicleData, onStopFueling, onCancel }) {
  const { setCurrentSession, setLitres, setCost, setPumpStatus } = useFueling();
  const [litersDispensed, setLitersDispensed] = useState(0);
  const [currentTotal, setCurrentTotal] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [flowRates, setFlowRates] = useState(Array(15).fill(0).map(() => 40 + Math.random() * 20));

  const PRICE_PER_LITER = 1.965;
  const MAX_CAPACITY = 55;

  useEffect(() => {
    setPumpStatus('active');
    return () => setPumpStatus('idle');
  }, [setPumpStatus]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setLitersDispensed(prev => {
        if (prev >= MAX_CAPACITY) {
          setIsActive(false);
          return prev;
        }
        const newValue = parseFloat((prev + 0.05).toFixed(2));
        setCurrentTotal(parseFloat((newValue * PRICE_PER_LITER).toFixed(2)));
        setLitres(newValue);
        setCost(newValue * PRICE_PER_LITER);
        return newValue;
      });
      setElapsedTime(prev => prev + 1);
      setFlowRates(prev => {
        const newRate = 45 + Math.random() * 25;
        return [...prev.slice(1), newRate];
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isActive, setLitres, setCost]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStopFueling = () => {
    setIsActive(false);
    setPumpStatus('stopped');
    setCurrentSession({ vehicleData, litersDispensed, totalCost: currentTotal, elapsedTime: elapsedTime });
    onStopFueling({ ...vehicleData, litersDispensed, totalCost: currentTotal, elapsedTime: elapsedTime });
  };

  const handleCancel = () => {
    setIsActive(false);
    setPumpStatus('idle');
    onCancel();
  };

  const progressPercent = Math.min((litersDispensed / MAX_CAPACITY) * 100, 100);
  const progressOffset = 552.92 - (552.92 * progressPercent / 100);
  const flowRate = flowRates[flowRates.length - 1];

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] ${isActive ? 'bg-secondary/10' : 'bg-primary/10'} rounded-full blur-[120px] pointer-events-none transition-colors duration-1000`}></div>
      
      {/* Header */}
      <header className="fixed top-0 z-50 flex justify-between items-center w-full px-8 md:px-12 h-24 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-xl">fluid_med</span>
          </div>
          <h1 className="font-headline font-bold tracking-tight text-lg uppercase">Live Dispenser</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className={`flex items-center gap-2 ${isActive ? 'bg-secondary/10 border-secondary/20 text-secondary' : 'bg-white/5 border-white/10 text-on-surface-variant'} px-4 py-2 rounded-full border transition-all duration-500`}>
            <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-secondary shadow-glow-success animate-pulse' : 'bg-on-surface-variant'}`}></div>
            <span className="font-mono text-[10px] uppercase tracking-widest font-bold">{isActive ? 'Fueling Active' : 'Pump Standby'}</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-xl">wifi_tethering</span>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-32 pb-36 px-8 md:px-12 max-w-7xl mx-auto w-full z-10">
        <div className="mb-12">
          <div className="flex items-center gap-3 text-secondary font-mono text-xs uppercase tracking-[0.3em] font-bold mb-4">
            <span className="w-8 h-px bg-secondary/30"></span>
            Transaction in progress
            <span className="text-on-surface-variant ml-2 tracking-normal font-normal">Session: #{Math.random().toString(36).substring(7).toUpperCase()}</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-headline text-5xl md:text-7xl font-black leading-none tracking-tighter text-white">
              FUELING <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-secondary-300">SYSTEM</span>
            </h2>
            <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
              <span className="material-symbols-outlined text-on-surface-variant">schedule</span>
              <span className="font-mono text-2xl font-bold text-white tabular-nums">{formatTime(elapsedTime)}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Primary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container p-10 rounded-[2.5rem] border border-white/5 shadow-premium relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                  <span className="material-symbols-outlined text-[10rem]">water_drop</span>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold mb-8">Liters Dispensed</p>
                <div className="flex items-baseline gap-4 relative z-10">
                  <span className="font-headline text-8xl font-black text-white tracking-tighter tabular-nums leading-none">
                    {litersDispensed.toFixed(2)}
                  </span>
                  <span className="font-headline text-3xl text-on-surface-variant font-medium">L</span>
                </div>
                <div className="mt-10 h-2 w-full bg-white/5 rounded-full overflow-hidden relative">
                  <div 
                    className="h-full bg-primary rounded-full shadow-glow transition-all duration-300 ease-out" 
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-surface-container-high p-10 rounded-[2.5rem] border border-white/5 shadow-premium relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                  <span className="material-symbols-outlined text-[10rem]">payments</span>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-secondary font-bold mb-8">Current Total</p>
                <div className="flex items-baseline gap-3 relative z-10">
                  <span className="font-headline text-4xl text-secondary font-bold">$</span>
                  <span className="font-headline text-8xl font-black text-white tracking-tighter tabular-nums leading-none">
                    {currentTotal.toFixed(2)}
                  </span>
                </div>
                <div className="mt-10 flex justify-between items-center border-t border-white/5 pt-6 relative z-10">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Unit Price</span>
                  <span className="font-headline text-xl font-bold text-white">${PRICE_PER_LITER.toFixed(3)}/L</span>
                </div>
              </div>
            </div>

            {/* Flow Rate Visualization */}
            <div className="bg-surface-container p-10 rounded-[2.5rem] border border-white/5 shadow-premium">
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center border border-secondary/20">
                    <span className="material-symbols-outlined text-secondary">speed</span>
                  </div>
                  <span className="font-headline text-xl font-bold text-white tracking-tight">Flow Visualization</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-black text-secondary tabular-nums">{flowRate.toFixed(1)}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">L/min</span>
                </div>
              </div>
              
              <div className="relative h-32 bg-background/50 rounded-3xl border border-white/5 flex items-end justify-between px-8 py-6 gap-2 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/5 to-transparent pointer-events-none"></div>
                {flowRates.map((rate, index) => (
                  <div 
                    key={index}
                    className="flex-grow bg-secondary/30 rounded-full transition-all duration-300" 
                    style={{ 
                      height: `${rate}%`,
                      opacity: 0.3 + (index / flowRates.length) * 0.7
                    }}
                  ></div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-8">
            {/* Progress Circle */}
            <div className="bg-surface-container p-10 rounded-[2.5rem] border border-white/5 shadow-premium flex flex-col items-center gap-10">
              <div className="relative w-56 h-56 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90 filter drop-shadow-glow">
                  <circle 
                    className="text-white/5" 
                    cx="112" 
                    cy="112" 
                    fill="transparent" 
                    r="100" 
                    stroke="currentColor" 
                    strokeWidth="12"
                  ></circle>
                  <circle 
                    className="text-primary transition-all duration-500 ease-out" 
                    cx="112" 
                    cy="112" 
                    fill="transparent" 
                    r="100" 
                    stroke="currentColor" 
                    strokeDasharray="628.3" 
                    strokeDashoffset={628.3 - (628.3 * progressPercent / 100)}
                    strokeWidth="12"
                    strokeLinecap="round"
                  ></circle>
                </svg>
                <div className="text-center relative z-10">
                  <span className="block font-headline text-5xl font-black text-white">{Math.round(progressPercent)}%</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold mt-1 block">Full</span>
                </div>
              </div>
              
              <div className="w-full grid grid-cols-2 gap-4 border-t border-white/5 pt-8">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant mb-1">Vehicle Cap</p>
                  <p className="font-headline font-bold text-white tracking-tight">{MAX_CAPACITY.toFixed(2)} L</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant mb-1">Available</p>
                  <p className="font-headline font-bold text-secondary tracking-tight">{Math.max(MAX_CAPACITY - litersDispensed, 0).toFixed(2)} L</p>
                </div>
              </div>
            </div>

            {/* Vehicle Info Card */}
            <div className="bg-surface-container p-8 rounded-[2rem] border border-white/5 shadow-premium group">
              <h3 className="font-headline text-lg font-bold text-white mb-6 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">minor_crash</span>
                Vehicle Context
              </h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex flex-col">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">Active VIN</span>
                    <span className="font-headline font-bold text-white uppercase tracking-tight">KINETIC-824</span>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-sm">shield</span>
                  </div>
                </div>
                
                <div className="space-y-3 px-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-on-surface-variant">Fuel Nozzle</span>
                    <span className="text-white font-bold">DISPENSER 04</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-on-surface-variant">Fuel Grade</span>
                    <span className="text-white font-bold">ION-PRO PLUS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Button */}
            <button 
              onClick={handleStopFueling}
              className="mt-auto group relative w-full bg-error rounded-[2rem] p-10 overflow-hidden transition-all duration-300 hover:shadow-glow hover:-translate-y-1 active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-error via-error to-red-900"></div>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10 flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined text-white text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>emergency</span>
                </div>
                <div className="text-center">
                  <span className="block font-headline text-3xl font-black text-white tracking-tighter uppercase leading-none">STOP FLOW</span>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-white/70 mt-3">Immediate Session Terminate</span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 w-full z-50 flex justify-center items-center gap-8 md:gap-16 px-8 bg-background/80 backdrop-blur-xl h-28 border-t border-white/5 shadow-premium">
        <button 
          onClick={handleCancel}
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-error transition-all duration-300 group"
        >
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-error/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">close</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Cancel Session</span>
        </button>
        
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">help_center</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Protocol Help</span>
        </button>
      </nav>
    </div>
  );
}
