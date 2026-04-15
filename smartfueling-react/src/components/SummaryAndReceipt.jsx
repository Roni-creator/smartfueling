import { useState } from 'react';

export default function SummaryAndReceipt({ fuelingData = { litersDispensed: 42.50 }, onDone, onPrint }) {
  const { litersDispensed = 42.50 } = fuelingData;
  const pricePerLiter = 1.84;
  const [isPrinting, setIsPrinting] = useState(false);

  const grossFuelCost = (litersDispensed * pricePerLiter).toFixed(2);
  const taxDeduction = (grossFuelCost * 0.16).toFixed(2);
  const netPayment = (parseFloat(grossFuelCost) + parseFloat(taxDeduction)).toFixed(2);

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      setIsPrinting(false);
      if (onPrint) onPrint();
    }, 1500);
  };

  const handleDone = () => {
    if (onDone) onDone();
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col overflow-x-hidden">
      <header className="bg-[#0b1326] text-[#b2c5ff] font-['Space_Grotesk'] font-bold tracking-tight docked full-width top-0 flex justify-between items-center w-full px-10 h-20 z-50">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-2xl">security</span>
          <span className="text-xl font-bold text-[#b2c5ff]">STATION ID: KM-0824</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-tertiary">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-tertiary"></span>
            </span>
            <span className="font-label text-sm tracking-widest uppercase">Network Live</span>
          </div>
          <span className="material-symbols-outlined text-2xl">wifi</span>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-start pt-12 pb-32 px-6 max-w-7xl mx-auto w-full">
        <div className="w-full flex flex-col md:flex-row gap-12 items-start">
          <div className="w-full md:w-1/2 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-tertiary font-label text-sm font-bold tracking-[0.2em] uppercase">Transaction Complete</span>
              <h1 className="text-6xl md:text-8xl font-bold text-on-surface leading-none tracking-tighter">SUCCESSFUL<br/>TRANSFER</h1>
            </div>

            <div className="bg-surface-container-low p-8 rounded-xl flex flex-col gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="material-symbols-outlined text-9xl">check_circle</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-outline text-xs uppercase tracking-widest font-bold">Terminal Reference</span>
                <span className="text-primary font-headline text-2xl">#TXN-9920-X82-KINETIC</span>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between py-4 border-b border-outline-variant/20">
                  <span className="text-on-surface-variant">Fuel Quantity</span>
                  <span className="text-on-surface font-headline font-semibold text-xl">{litersDispensed.toFixed(2)} L</span>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-outline-variant/20">
                  <span className="text-on-surface-variant">Unit Price</span>
                  <span className="text-on-surface font-headline font-semibold text-xl">${pricePerLiter.toFixed(2)} / L</span>
                </div>
                <div className="flex items-center justify-between py-4">
                  <span className="text-on-surface-variant">Timestamp</span>
                  <span className="text-on-surface font-headline font-semibold text-xl">OCT 24, 2024 • 14:32:01</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-primary-container/10 p-8 rounded-xl border-l-4 border-primary flex items-center gap-6">
              <div className="flex-shrink-0 bg-white p-3 rounded-lg">
                <img 
                  alt="QR Code" 
                  className="w-24 h-24" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrmfH65pD4GOm7_Xn4p1-BaTYHg8lyFJBqhql1Ky2yuB2ZZgACgfix4AeGicjQUvKAyD7g4CioBhJoY3WGHmrr_RA1H-4Alil48b18xTiSRMV-WFJIbERE9QfoBDxVHBvNybKa9RFXp5ibVsWt4AONMH3yOuOF1vcT971qMQ46Ze8A6JMn5u113x4vBNpFajm3OmuysqQQaiN3b-Jui0r4GP8pQqZtYcaAiUPR9ue3_DOEnBCHDOEN9xecGxpekLkVMk3mUHoRJfs" 
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold text-primary">Digital Receipt Generated</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">Scan the monolith-encrypted QR code to instantly sync this transaction data to your mobile wallet and environmental credits ledger.</p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 flex flex-col gap-6">
            <div className="bg-surface-container-high rounded-xl overflow-hidden flex flex-col">
              <div className="p-8 bg-surface-container-highest flex justify-between items-center">
                <h2 className="text-2xl font-bold text-on-surface uppercase tracking-wide">Final Ledger</h2>
                <span className="material-symbols-outlined text-tertiary">account_balance_wallet</span>
              </div>
              <div className="p-8 space-y-8">
                <div className="flex justify-between items-end">
                  <div className="flex flex-col gap-1">
                    <span className="text-outline text-xs uppercase tracking-[0.15em] font-bold">Gross Fuel Cost</span>
                    <span className="text-on-surface font-headline text-3xl font-medium">${grossFuelCost}</span>
                  </div>
                  <div className="h-0.5 flex-grow mx-4 mb-2 bg-outline-variant/30 hidden lg:block"></div>
                  <span className="text-outline font-label text-sm">USD</span>
                </div>

                <div className="bg-tertiary-container/30 p-6 rounded-lg flex flex-col gap-4 border border-tertiary/20">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-tertiary" style={{fontVariationSettings: "'FILL' 1"}}>account_balance</span>
                      <span className="text-tertiary font-bold uppercase tracking-widest text-xs">Automated Tax Deduction</span>
                    </div>
                    <span className="text-tertiary font-headline font-bold text-xl">-${taxDeduction}</span>
                  </div>
                  <p className="text-on-tertiary-container text-xs leading-tight">Applied according to the 2024 Revenue Authority Carbon Protocol. Real-time settlement confirmed to central treasury.</p>
                </div>

                <div className="pt-6 border-t border-outline-variant">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-on-surface text-lg font-bold uppercase tracking-widest">Net Payment</span>
                    <span className="text-outline text-xs">Debit Verified</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-7xl font-bold text-primary tracking-tighter">${netPayment}</span>
                    <span className="text-primary-container font-headline text-2xl font-bold">TOTAL</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button 
                onClick={handlePrint}
                disabled={isPrinting}
                className="w-full h-20 rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline text-xl font-bold flex items-center justify-center gap-3 hover:scale-[1.01] transition-transform shadow-lg disabled:opacity-50"
              >
                <span className="material-symbols-outlined">print</span>
                PRINT PHYSICAL RECEIPT
              </button>
              <button 
                onClick={handleDone}
                className="w-full h-16 rounded-xl bg-secondary-container text-on-secondary-container font-headline text-lg font-bold flex items-center justify-center gap-3 hover:bg-surface-bright transition-colors"
              >
                <span className="material-symbols-outlined">check</span>
                DONE
              </button>
            </div>

            <div className="flex items-start gap-4 p-4 text-outline text-xs font-medium leading-relaxed">
              <span className="material-symbols-outlined text-lg">info</span>
              <p>All fuel transactions at this Kinetic Monolith station include mandatory automation of the local authority fuel tax. For dispute resolution, please use the terminal ID listed at the header of this interface.</p>
            </div>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-16 bg-[#0b1326] h-24 shadow-[0px_-24px_48px_rgba(0,0,0,0.4)]">
        <div className="flex flex-col items-center justify-center text-[#31394d] p-4 group cursor-pointer hover:text-[#b2c5ff] transition-all">
          <span className="material-symbols-outlined text-2xl">close</span>
          <span className="font-['Manrope'] uppercase tracking-widest text-[10px] font-bold mt-1">CANCEL</span>
        </div>
        <div className="flex flex-col items-center justify-center text-[#31394d] p-4 group cursor-pointer hover:text-[#b2c5ff] transition-all">
          <span className="material-symbols-outlined text-2xl">help_outline</span>
          <span className="font-['Manrope'] uppercase tracking-widest text-[10px] font-bold mt-1">HELP</span>
        </div>
        <div className="flex flex-col items-center justify-center text-[#31394d] p-4 group cursor-pointer hover:text-[#b2c5ff] transition-all">
          <span className="material-symbols-outlined text-2xl">emergency</span>
          <span className="font-['Manrope'] uppercase tracking-widest text-[10px] font-bold mt-1">EMERGENCY</span>
        </div>
      </nav>

      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_#131b2e_0%,_transparent_50%),radial-gradient(circle_at_80%_70%,_#0b1326_0%,_transparent_50%)]"></div>
      </div>
    </div>
  );
}
