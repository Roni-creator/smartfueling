import { useState } from 'react';
import { useFueling } from '../../context/FuelingContext';

export default function AdminDashboard({ onLogout }) {
  const { transactionHistory } = useFueling();
  const [alerts] = useState([
    { id: 1, type: 'warning', message: 'Unusual transaction pattern detected at Pump 2', time: '2 mins ago' },
    { id: 2, type: 'info', message: 'Monthly tax report ready for review', time: '1 hour ago' },
    { id: 3, type: 'error', message: 'Pump 3 calibration overdue', time: '3 hours ago' },
  ]);

  const totalSales = transactionHistory.reduce((sum, t) => sum + t.totalCost, 0);
  const totalTax = totalSales * 0.08;
  const totalLiters = transactionHistory.reduce((sum, t) => sum + t.liters, 0);

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <header className="fixed top-0 z-50 flex justify-between items-center w-full px-8 md:px-12 h-24 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/20 shadow-glow">
            <span className="material-symbols-outlined text-primary text-xl">admin_panel_settings</span>
          </div>
          <div>
            <h1 className="font-headline font-bold tracking-tight text-lg uppercase leading-none">Admin Console</h1>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-on-surface-variant mt-1 block">Revenue Authority Node</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20 shadow-glow-success">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></div>
            <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-secondary">Fiscal Link Active</span>
          </div>
          <button 
            onClick={onLogout} 
            className="flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-xl hover:bg-white/10 border border-white/5 transition-all text-on-surface-variant hover:text-white"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            <span className="font-mono text-[10px] uppercase tracking-widest font-bold">Terminate Session</span>
          </button>
        </div>
      </header>

      <main className="flex-grow pt-32 pb-32 px-8 md:px-12 max-w-7xl mx-auto w-full z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-[0.3em] font-bold">
              <span className="w-8 h-px bg-primary/30"></span>
              Fiscal Oversight
            </div>
            <h2 className="font-headline text-5xl md:text-6xl font-black leading-none tracking-tighter text-white">
              GOVERNMENT <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-300">DASHBOARD</span>
            </h2>
          </div>
          <div className="bg-white/5 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">Station ID: <span className="text-white font-bold">KM-0824</span></span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-surface-container p-8 rounded-[2rem] border border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
              <span className="material-symbols-outlined text-7xl text-secondary">account_balance</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-secondary font-bold mb-6">Total Tax Collected</p>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-xl text-secondary font-bold">$</span>
              <span className="font-headline text-4xl font-black text-white tracking-tighter tabular-nums">{totalTax.toFixed(2)}</span>
            </div>
            <div className="mt-6 flex items-center gap-2 bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20 w-fit">
              <span className="font-mono text-[8px] uppercase tracking-widest font-bold text-secondary">8.0% Rate Applied</span>
            </div>
          </div>

          <div className="bg-surface-container p-8 rounded-[2rem] border border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
              <span className="material-symbols-outlined text-7xl text-primary">payments</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-primary font-bold mb-6">Gross Revenue</p>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-xl text-primary font-bold">$</span>
              <span className="font-headline text-4xl font-black text-white tracking-tighter tabular-nums">{totalSales.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-surface-container p-8 rounded-[2rem] border border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
              <span className="material-symbols-outlined text-7xl text-on-surface-variant">water_drop</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant font-bold mb-6">Volume Dispensed</p>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-4xl font-black text-white tracking-tighter tabular-nums">{totalLiters.toFixed(2)}</span>
              <span className="font-headline text-xl text-on-surface-variant font-medium">L</span>
            </div>
          </div>

          <div className="bg-surface-container p-8 rounded-[2rem] border border-white/5 shadow-premium relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
              <span className="material-symbols-outlined text-7xl text-on-surface-variant">receipt_long</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant font-bold mb-6">Transactions</p>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-4xl font-black text-white tracking-tighter tabular-nums">{transactionHistory.length}</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold ml-1">SESSIONS</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Recent Transactions */}
          <div className="lg:col-span-7 bg-surface-container rounded-[2.5rem] border border-white/5 shadow-premium overflow-hidden">
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
              <h3 className="font-headline text-xl font-bold text-white tracking-tight flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">history</span>
                Fiscal Ledger
              </h3>
              <button className="font-mono text-[9px] uppercase tracking-widest text-primary font-bold hover:underline">View All</button>
            </div>
            <div className="p-8 space-y-4 max-h-[500px] overflow-y-auto">
              {transactionHistory.length > 0 ? transactionHistory.map(t => {
                const tax = t.totalCost * 0.08;
                return (
                  <div key={t.id} className="group flex justify-between items-center p-5 bg-background/40 hover:bg-background/80 rounded-2xl border border-white/5 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-primary/30 group-hover:bg-primary/5 transition-all">
                        <span className="material-symbols-outlined text-on-surface-variant text-xl">receipt</span>
                      </div>
                      <div className="space-y-1">
                        <span className="font-headline font-bold text-white tracking-tight block">{t.date}</span>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant font-bold">{t.liters.toFixed(2)} LITERS DISPENSED</span>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <span className="font-headline text-xl font-black text-white tracking-tighter block">${t.totalCost.toFixed(2)}</span>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-secondary font-bold">TAX: ${tax.toFixed(2)}</span>
                    </div>
                  </div>
                );
              }) : (
                <div className="py-20 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white/5 mx-auto flex items-center justify-center opacity-30">
                    <span className="material-symbols-outlined text-4xl">inbox</span>
                  </div>
                  <p className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">No transaction records found</p>
                </div>
              )}
            </div>
          </div>

          {/* System Alerts */}
          <div className="lg:col-span-5 bg-surface-container rounded-[2.5rem] border border-white/5 shadow-premium overflow-hidden">
            <div className="p-8 border-b border-white/5 flex justify-between items-center bg-background/20">
              <h3 className="font-headline text-xl font-bold text-white tracking-tight flex items-center gap-3">
                <span className="material-symbols-outlined text-error">notification_important</span>
                System Alerts
              </h3>
              <div className="bg-error/10 px-3 py-1 rounded-full border border-error/20">
                <span className="font-mono text-[9px] uppercase tracking-widest font-black text-error">{alerts.length} CRITICAL</span>
              </div>
            </div>
            <div className="p-8 space-y-5">
              {alerts.map(alert => (
                <div key={alert.id} className={`group relative p-6 rounded-3xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-glow ${
                  alert.type === 'error' ? 'bg-error/5 border-error/20 hover:border-error/40' : 
                  alert.type === 'warning' ? 'bg-accent/5 border-accent/20 hover:border-accent/40' : 
                  'bg-primary/5 border-primary/20 hover:border-primary/40'
                }`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                      alert.type === 'error' ? 'bg-error/10 border-error/30 text-error' : 
                      alert.type === 'warning' ? 'bg-accent/10 border-accent/30 text-accent' : 
                      'bg-primary/10 border-primary/30 text-primary'
                    }`}>
                      <span className="material-symbols-outlined text-xl">
                        {alert.type === 'error' ? 'dangerous' : alert.type === 'warning' ? 'warning' : 'info'}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <p className="font-body text-sm font-bold text-white leading-tight">{alert.message}</p>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-xs text-on-surface-variant">schedule</span>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant font-bold">{alert.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-8 pt-0">
              <button className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all font-mono text-[10px] uppercase tracking-widest font-black text-on-surface-variant hover:text-white">
                Review All Security Protocols
              </button>
            </div>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 w-full z-50 flex justify-center items-center gap-8 md:gap-16 px-8 bg-background/80 backdrop-blur-xl h-28 border-t border-white/5 shadow-premium">
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">analytics</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Tax Analytics</span>
        </button>
        
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">settings_ethernet</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Network Config</span>
        </button>
        
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-accent transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-accent/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">emergency</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Emergency Override</span>
        </button>
      </nav>
    </div>
  );
}
