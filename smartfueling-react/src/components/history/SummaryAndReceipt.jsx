import { useState } from 'react';

export default function SummaryAndReceipt({ fuelingData = { litersDispensed: 42.50 }, onDone, onPrint }) {
  const { litersDispensed = 42.50, totalCost = 0 } = fuelingData;
  const pricePerLiter = 1.965;
  const taxRate = 0.08;
  const [isPrinting, setIsPrinting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const grossFuelCost = (totalCost > 0) ? totalCost : (litersDispensed * pricePerLiter);
  const taxAmount = (grossFuelCost * taxRate).toFixed(2);
  const totalCostCalc = (parseFloat(grossFuelCost) + parseFloat(taxAmount)).toFixed(2);

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      setIsPrinting(false);
      if (onPrint) onPrint();
    }, 1500);
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert('Receipt downloaded successfully!');
    }, 1500);
  };

  const handleDone = () => {
    if (onDone) onDone();
  };

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <header className="fixed top-0 z-50 flex justify-between items-center w-full px-8 md:px-12 h-24 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-secondary text-xl">receipt_long</span>
          </div>
          <h1 className="font-headline font-bold tracking-tight text-lg uppercase tracking-widest">Transaction Summary</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20 shadow-glow-success">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
            <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-secondary">Settled</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-xl text-on-surface-variant">check</span>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-32 pb-32 px-8 md:px-12 max-w-7xl mx-auto w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-10 animate-in fade-in slide-in-from-left duration-700">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-secondary font-mono text-xs uppercase tracking-[0.3em] font-bold mb-4">
                <span className="w-8 h-px bg-secondary/30"></span>
                Transaction Complete
              </div>
              <h2 className="font-headline text-5xl md:text-7xl font-black leading-none tracking-tighter text-white">
                SUCCESSFUL<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-secondary-300">TRANSFER</span>
              </h2>
            </div>

            <div className="bg-surface-container rounded-[2.5rem] border border-white/5 shadow-premium overflow-hidden">
              <div className="p-10 border-b border-white/5 flex justify-between items-start">
                <div className="space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Terminal Reference</p>
                  <p className="font-headline text-2xl font-bold text-white tracking-tight uppercase">#TXN-9920-X82-KINETIC</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                  <span className="material-symbols-outlined text-on-surface-variant">description</span>
                </div>
              </div>
              
              <div className="p-10 space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">Fuel Quantity</p>
                    <p className="font-headline text-2xl font-bold text-white">{litersDispensed.toFixed(2)} L</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">Unit Price</p>
                    <p className="font-headline text-2xl font-bold text-white">${pricePerLiter.toFixed(3)}/L</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">Fuel Cost</p>
                    <p className="font-headline text-2xl font-bold text-white">${grossFuelCost.toFixed(2)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant">Tax Amount (8%)</p>
                    <p className="font-headline text-2xl font-bold text-white">${taxAmount}</p>
                  </div>
                </div>
                
                <div className="pt-8 border-t border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface-variant text-sm">schedule</span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">OCT 24, 2024 • 14:32:01</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-secondary font-bold">Authenticated</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 flex items-center gap-8 shadow-premium group">
              <div className="flex-shrink-0 bg-white p-4 rounded-2xl transition-transform group-hover:scale-105 duration-300">
                <img 
                  alt="QR Code" 
                  className="w-24 h-24 mix-blend-multiply" 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=#TXN-9920-X82-KINETIC" 
                />
              </div>
              <div className="space-y-2">
                <h3 className="font-headline text-xl font-bold text-primary tracking-tight">Digital Vault Sync</h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  Scan to instantly sync this transaction to your mobile wallet and environmental credits ledger.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8 animate-in fade-in slide-in-from-right duration-700">
            <div className="bg-surface-container rounded-[2.5rem] border border-white/5 shadow-premium overflow-hidden">
              <div className="p-8 bg-surface-container-high flex justify-between items-center border-b border-white/5">
                <h2 className="font-headline text-xl font-bold text-white tracking-tight">Final Ledger</h2>
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
                </div>
              </div>
              
              <div className="p-10 space-y-10">
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">Fuel Subtotal</p>
                      <p className="font-headline text-3xl font-bold text-white">${grossFuelCost.toFixed(2)}</p>
                    </div>
                    <span className="font-mono text-xs text-on-surface-variant pb-1">USD</span>
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">Authority Tax (8%)</p>
                      <p className="font-headline text-2xl font-bold text-white/70">+${taxAmount}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-sm">info</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] font-black text-primary">Compliance Note</span>
                  </div>
                  <p className="text-[11px] font-body text-on-surface-variant leading-relaxed">
                    Automated local authority tax applied per Smart City Revenue Regulation 8.4.
                  </p>
                </div>

                <div className="pt-10 border-t border-white/10 space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="font-headline text-xl font-bold text-white uppercase tracking-widest">Total Settled</span>
                    <div className="flex items-center gap-2 bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
                      <span className="font-mono text-[9px] uppercase tracking-widest font-black text-secondary">Verified</span>
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-headline text-7xl font-black text-primary tracking-tighter tabular-nums leading-none">
                      ${totalCostCalc}
                    </span>
                    <span className="font-headline text-2xl text-primary/50 font-black">TOTAL</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="group h-20 rounded-3xl bg-surface-container-high border border-white/5 text-on-surface font-headline font-bold flex flex-col items-center justify-center transition-all hover:bg-surface-container-highest disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-2xl mb-1 group-hover:-translate-y-1 transition-transform">download</span>
                  <span className="text-[10px] uppercase tracking-widest">Save PDF</span>
                </button>
                <button 
                  onClick={handlePrint}
                  disabled={isPrinting}
                  className="group h-20 rounded-3xl bg-surface-container-high border border-white/5 text-on-surface font-headline font-bold flex flex-col items-center justify-center transition-all hover:bg-surface-container-highest disabled:opacity-50"
                >
                  {isPrinting ? (
                    <div className="w-6 h-6 rounded-full border-2 border-primary border-t-transparent animate-spin mb-1"></div>
                  ) : (
                    <span className="material-symbols-outlined text-2xl mb-1 group-hover:-translate-y-1 transition-transform">print</span>
                  )}
                  <span className="text-[10px] uppercase tracking-widest">Physical Print</span>
                </button>
              </div>
              
              <button 
                onClick={handleDone}
                className="group relative w-full h-20 bg-primary rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-glow hover:-translate-y-1 active:scale-[0.98]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-800"></div>
                <div className="relative z-10 flex items-center justify-center gap-3">
                  <span className="font-headline text-2xl font-black text-white tracking-[0.1em] uppercase">Finish Session</span>
                  <span className="material-symbols-outlined text-white transition-transform group-hover:translate-x-1">arrow_forward</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 w-full z-50 flex justify-center items-center gap-8 md:gap-16 px-8 bg-background/80 backdrop-blur-xl h-28 border-t border-white/5 shadow-premium">
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300 group">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors mb-1">
            <span className="material-symbols-outlined text-3xl">help_center</span>
          </div>
          <span className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold">Support</span>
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
