import { useState, useEffect } from 'react';
import { useFueling } from '../../context/FuelingContext';

export default function OperatorDashboard({ onLogout }) {
  const { transactionHistory } = useFueling();
  const [pumpStatus, setPumpStatus] = useState([
    { id: 1, status: 'active', liters: 12.5, active: true },
    { id: 2, status: 'idle', liters: 0, active: false },
    { id: 3, status: 'maintenance', liters: 0, active: false },
    { id: 4, status: 'idle', liters: 0, active: false },
  ]);

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setPumpStatus(prev => prev.map(pump => {
        if (pump.active && pump.status === 'active') {
          return { ...pump, liters: pump.liters + 0.1 };
        }
        return pump;
      }));
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const totalSales = transactionHistory.reduce((sum, t) => sum + t.totalCost, 0);
  const totalLiters = transactionHistory.reduce((sum, t) => sum + t.liters, 0);
  const activePumps = pumpStatus.filter(p => p.status === 'active').length;

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <header className="fixed top-0 z-50 flex justify-between items-center w-full px-8 md:px-12 h-24 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center border border-accent/20 shadow-glow">
            <span className="material-symbols-outlined text-accent text-xl">local_gas_station</span>
          </div>
          <div>
            <h1 className="font-headline font-bold tracking-tight text-lg uppercase leading-none">Operator Console</h1>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-on-surface-variant mt-1 block">Station Node KM-0824</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
            <span className="material-symbols-outlined text-on-surface-variant text-sm">schedule</span>
            <span className="font-mono text-xs font-bold text-white tabular-nums">{currentTime.toLocaleTimeString()}</span>
          </div>
          <button 
            onClick={onLogout} 
            className="flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-xl hover:bg-white/10 border border-white/5 transition-all text-on-surface-variant hover:text-white"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            <span className="font-mono text-[10px] uppercase tracking-widest font-bold">Log out</span>
          </button>
        </div>
      </header>

      <main className="flex-grow pt-32 pb-32 px-8 md:px-12 max-w-7xl mx-auto w-full z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-[0.3em] font-bold">
              <span className="w-8 h-px bg-accent/30"></span>
              Live Operations
            </div>
            <h2 className="font-headline text-5xl md:text-6xl font-black leading-none tracking-tighter text-white">
              STATION <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-500">OVERVIEW</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 bg-secondary/10 px-6 py-3 rounded-2xl border border-secondary/20 shadow-glow-success">
            <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold text-secondary">Telemetry Online</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-surface-container p-8 rounded-[2rem] border border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
              <span className="material-symbols-outlined text-7xl text-primary">payments</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-primary font-bold mb-6">Total Sales Today</p>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-xl text-primary font-bold">$</span>
              <span className="font-headline text-4xl font-black text-white tracking-tighter tabular-nums">{totalSales.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-surface-container p-8 rounded-[2rem] border border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
              <span className="material-symbols-outlined text-7xl text-on-surface-variant">water_drop</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant font-bold mb-6">Total Volume Sold</p>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-4xl font-black text-white tracking-tighter tabular-nums">{totalLiters.toFixed(2)}</span>
              <span className="font-headline text-xl text-on-surface-variant font-medium">L</span>
            </div>
          </div>

          <div className="bg-surface-container p-8 rounded-[2rem] border border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
              <span className="material-symbols-outlined text-7xl text-on-surface-variant">receipt_long</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant font-bold mb-6">Today's Transactions</p>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-4xl font-black text-white tracking-tighter tabular-nums">{transactionHistory.length}</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold ml-1">SLIPS</span>
            </div>
          </div>

          <div className="bg-surface-container p-8 rounded-[2rem] border border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
              <span className="material-symbols-outlined text-7xl text-secondary">ev_station</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-secondary font-bold mb-6">Active Pumps</p>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-4xl font-black text-white tracking-tighter tabular-nums">{activePumps}</span>
              <span className="font-headline text-xl text-on-surface-variant font-medium">/ 4</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Pump Status List */}
          <div className="lg:col-span-7 bg-surface-container rounded-[2.5rem] border border-white/5 shadow-premium overflow-hidden">
            <div className="p-8 border-b border-white/5 bg-background/20 flex justify-between items-center">
              <h3 className="font-headline text-xl font-bold text-white tracking-tight flex items-center gap-3">
                <span className="material-symbols-outlined text-accent">gas_meter</span>
                Pump Telemetry
              </h3>
            </div>
            <div className="p-8 space-y-4">
              {pumpStatus.map(pump => (
                <div key={pump.id} className="group flex justify-between items-center p-6 bg-background/40 hover:bg-background/80 rounded-[2rem] border border-white/5 transition-all">
                  <div className="flex items-center gap-5">
                    <div className={`w-3 h-3 rounded-full ${
                      pump.status === 'active' ? 'bg-secondary shadow-glow-success animate-pulse' : 
                      pump.status === 'maintenance' ? 'bg-error shadow-glow' : 
                      'bg-on-surface-variant'
                    }`}></div>
                    <div className="space-y-1">
                      <span className="font-headline text-2xl font-black text-white tracking-tight block">PUMP {pump.id.toString().padStart(2, '0')}</span>
                      <span className={`font-mono text-[10px] uppercase tracking-[0.2em] font-black ${
                        pump.status === 'active' ? 'text-secondary' : 
                        pump.status === 'maintenance' ? 'text-error' : 
                        'text-on-surface-variant'
                      }`}>{pump.status}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    {pump.active ? (
                      <div className="space-y-1">
                        <span className="font-headline text-3xl font-black text-white tracking-tighter tabular-nums leading-none">{pump.liters.toFixed(1)}</span>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold ml-1">LITERS</span>
                      </div>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">No Active flow</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-5 bg-surface-container rounded-[2.5rem] border border-white/5 shadow-premium overflow-hidden">
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
              <h3 className="font-headline text-xl font-bold text-white tracking-tight flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">history</span>
                Live Transaction Log
              </h3>
            </div>
            <div className="p-8 space-y-4 max-h-[480px] overflow-y-auto">
              {transactionHistory.length > 0 ? transactionHistory.slice(0, 10).map(t => (
                <div key={t.id} className="flex justify-between items-center p-4 bg-background/40 rounded-2xl border border-white/5 hover:border-primary/20 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface-variant text-sm">confirmation_number</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-headline font-bold text-white text-sm">{t.date}</span>
                      <span className="font-mono text-[8px] uppercase tracking-widest text-on-surface-variant">Auth Confirmed</span>
                    </div>
                  </div>
                  <span className="font-headline font-bold text-secondary tabular-nums">${t.totalCost.toFixed(2)}</span>
                </div>
              )) : (
                <div className="py-20 text-center opacity-30">
                  <span className="material-symbols-outlined text-5xl mb-4">analytics</span>
                  <p className="font-mono text-[10px] uppercase tracking-widest">Waiting for sessions...</p>
                </div>
              )}
            </div>
            <div className="p-8 pt-0">
              <button className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all font-mono text-[10px] uppercase tracking-widest font-black text-on-surface-variant hover:text-white">
                View All Transaction Records
              </button>
            </div>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 w-full z-50 flex justify-center items-center gap-8 md:gap-16 px-8 bg-background/80 backdrop-blur-xl h-28 border-t border-white/5 shadow-premium">
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">inventory</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Tank Levels</span>
        </button>
        
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">construction</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Maintenance</span>
        </button>
        
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-accent transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-accent/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">emergency</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Master Stop</span>
        </button>
      </nav>
    </div>
  );
}
