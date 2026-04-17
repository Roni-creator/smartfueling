import { useState } from 'react';
import { useFueling } from '../../context/FuelingContext';

export default function ReceiptHistory({ onBack }) {
  const { transactionHistory } = useFueling();
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const handleViewDetails = (transaction) => {
    setSelectedTransaction(transaction);
  };

  const handleCloseDetails = () => {
    setSelectedTransaction(null);
  };

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <header className="fixed top-0 z-50 flex justify-between items-center w-full px-8 md:px-12 h-24 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/20 shadow-glow">
            <span className="material-symbols-outlined text-primary text-xl">history</span>
          </div>
          <h1 className="font-headline font-bold tracking-tight text-lg uppercase tracking-widest">Transaction Vault</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20 shadow-glow-success">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></div>
            <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-secondary">History Synced</span>
          </div>
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all text-on-surface-variant hover:text-white"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
        </div>
      </header>

      <main className="flex-grow pt-32 pb-32 px-8 md:px-12 max-w-5xl mx-auto w-full z-10">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-[0.3em] font-bold">
                <span className="w-8 h-px bg-primary/30"></span>
                Past Transactions
              </div>
              <h2 className="font-headline text-5xl md:text-6xl font-black leading-none tracking-tighter text-white">
                RECEIPT <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-300">HISTORY</span>
              </h2>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10 flex items-center gap-6 shadow-premium">
              <div className="text-right">
                <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant mb-1">Total Lifetime Spend</p>
                <p className="font-headline text-3xl font-bold text-secondary tracking-tight">
                  ${transactionHistory.reduce((sum, t) => sum + t.totalCost, 0).toFixed(2)}
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-secondary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary text-2xl">account_balance_wallet</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container rounded-[2.5rem] border border-white/5 shadow-premium overflow-hidden">
            <div className="grid grid-cols-4 bg-background/40 px-8 py-5 border-b border-white/5 font-mono text-[10px] uppercase tracking-[0.2em] font-black text-on-surface-variant">
              <div>Date</div>
              <div>Volume</div>
              <div>Settled</div>
              <div className="text-right">Action</div>
            </div>
            
            <div className="divide-y divide-white/5">
              {transactionHistory.length > 0 ? transactionHistory.map((transaction) => (
                <div 
                  key={transaction.id} 
                  className="grid grid-cols-4 px-8 py-6 items-center hover:bg-white/5 transition-all group"
                >
                  <div className="font-headline font-bold text-white tracking-tight">{formatDate(transaction.date)}</div>
                  <div className="font-mono text-sm text-on-surface-variant font-bold">{transaction.liters.toFixed(2)} L</div>
                  <div className="font-headline text-xl font-black text-secondary tracking-tighter tabular-nums">
                    ${transaction.totalCost.toFixed(2)}
                  </div>
                  <div className="text-right">
                    <button 
                      onClick={() => handleViewDetails(transaction)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-xl transition-all font-mono text-[9px] uppercase tracking-widest font-black border border-primary/20"
                    >
                      <span className="material-symbols-outlined text-xs">visibility</span>
                      Details
                    </button>
                  </div>
                </div>
              )) : (
                <div className="py-24 text-center space-y-4 opacity-30">
                  <span className="material-symbols-outlined text-6xl">inventory_2</span>
                  <p className="font-mono text-xs uppercase tracking-[0.2em]">No transaction records discovered</p>
                </div>
              )}
            </div>
          </div>

          {transactionHistory.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-high p-8 rounded-3xl border border-white/5 flex justify-between items-center group">
                <div className="space-y-1">
                  <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant font-bold">Session Count</p>
                  <p className="font-headline text-3xl font-bold text-white tracking-tight">{transactionHistory.length}</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-primary/30 transition-all">
                  <span className="material-symbols-outlined text-on-surface-variant">leaderboard</span>
                </div>
              </div>
              
              <div className="bg-surface-container-high p-8 rounded-3xl border border-white/5 flex justify-between items-center group">
                <div className="space-y-1">
                  <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant font-bold">Avg. Transaction</p>
                  <p className="font-headline text-3xl font-bold text-white tracking-tight">
                    ${(transactionHistory.reduce((sum, t) => sum + t.totalCost, 0) / transactionHistory.length).toFixed(2)}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-secondary/30 transition-all">
                  <span className="material-symbols-outlined text-on-surface-variant">monitoring</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modal for details (Simulated) */}
      {selectedTransaction && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-background/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="w-full max-w-lg bg-surface-container rounded-[2.5rem] border border-white/10 shadow-premium overflow-hidden">
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
              <h3 className="font-headline text-xl font-bold text-white uppercase tracking-widest">Transaction Detail</h3>
              <button onClick={handleCloseDetails} className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-10 space-y-8">
              <div className="flex flex-col items-center gap-2 mb-4">
                <div className="w-20 h-20 rounded-3xl bg-secondary/10 flex items-center justify-center border border-secondary/20 mb-4">
                  <span className="material-symbols-outlined text-secondary text-4xl">check_circle</span>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-on-surface-variant font-bold">Final Settlement</p>
                <p className="font-headline text-6xl font-black text-white tracking-tighter tabular-nums">${selectedTransaction.totalCost.toFixed(2)}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-y-8 gap-x-4 border-t border-white/5 pt-10">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">Date</p>
                  <p className="font-headline font-bold text-white">{formatDate(selectedTransaction.date)}</p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">Quantity</p>
                  <p className="font-headline font-bold text-white">{selectedTransaction.liters.toFixed(2)} L</p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">Unit Price</p>
                  <p className="font-headline font-bold text-white">$1.965/L</p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">Station Node</p>
                  <p className="font-headline font-bold text-white">KM-0824</p>
                </div>
              </div>
              
              <button 
                onClick={handleCloseDetails}
                className="w-full py-5 bg-primary rounded-2xl font-headline font-black text-white uppercase tracking-widest shadow-glow mt-4"
              >
                Close Record
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 w-full z-50 flex justify-center items-center gap-8 md:gap-16 px-8 bg-background/80 backdrop-blur-xl h-28 border-t border-white/5 shadow-premium">
        <button 
          onClick={onBack}
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300 group"
        >
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">arrow_back</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Return</span>
        </button>
        
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-accent transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-accent/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">file_download</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Export CSV</span>
        </button>
      </nav>
    </div>
  );
}
