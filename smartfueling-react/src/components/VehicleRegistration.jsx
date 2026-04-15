export default function VehicleRegistration({ onStartFueling }) {
  return (
    <div className="bg-background text-on-surface font-body min-h-screen flex flex-col">
      <header className="bg-[#0b1326] text-[#b2c5ff] font-['Space_Grotesk'] font-bold tracking-tight fixed top-0 w-full z-50 flex justify-between items-center px-10 h-20">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined">security</span>
          <span className="text-xl font-bold text-[#b2c5ff]">STATION ID: KM-0824</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">System Live</span>
          </div>
          <span className="material-symbols-outlined">wifi</span>
        </div>
      </header>

      <main className="flex-grow pt-32 pb-32 px-10 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h1 className="font-headline text-5xl md:text-7xl font-bold leading-none tracking-tighter text-primary mb-4">
              Welcome, Alex Carter
            </h1>
            <p className="font-body text-xl text-on-surface-variant leading-relaxed">
              Identity confirmed via biometric handshake. Vehicle telematics synced with regional fueling protocol KM-0824.
            </p>
          </div>
          <div className="bg-surface-container-high p-6 rounded-xl flex items-center gap-6 shadow-2xl">
            <div className="bg-tertiary-container text-tertiary p-3 rounded-full">
              <span className="material-symbols-outlined text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
            </div>
            <div>
              <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Auth Status</p>
              <p className="font-headline text-xl font-bold text-tertiary">Revenue Authority Status: Verified</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-full">
          <div className="md:col-span-7 bg-surface-container-low rounded-xl overflow-hidden flex flex-col">
            <div className="relative h-64 w-full">
              <img 
                alt="Sleek modern electric vehicle" 
                className="w-full h-full object-cover grayscale opacity-50" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4xxdEHyrl4JVrAarW1YRH3o9Sje_uO7GytLmQnSON7GMW3QwaQutU1EsAcVqMJEm3qUHO3EsPlLXctVPjtX6Cw6jFvo7nFE0a0-kYQMMY2Q45riZsIyrMjJVs5jmGvfP46plFugB2HhXj93MizNQLT8qcQH9eKh0DheoOwQhZMR1j405eWFwHtWV7FnO-P6GOSpmrglpFOii7JX_ITDjZZ4l1sqp1Ck1VzV-_3kqO12XzlyahQ6jGrowFnRkjVvYP4DdBtNrIeHY" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
              <div className="absolute bottom-6 left-8">
                <span className="bg-primary text-on-primary px-3 py-1 rounded-full text-xs font-bold font-label uppercase tracking-widest mb-2 inline-block">Active Vehicle</span>
                <h3 className="font-headline text-3xl font-bold">2024 VOLT-X PRIME</h3>
              </div>
            </div>
            <div className="p-8 grid grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">License Plate</p>
                <p className="font-headline text-2xl font-bold text-on-surface tracking-widest">KINETIC-824</p>
              </div>
              <div className="space-y-1">
                <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Make / Model</p>
                <p className="font-headline text-2xl font-bold text-on-surface">Volt-X / Prime-EV</p>
              </div>
              <div className="space-y-1">
                <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Fuel Type</p>
                <p className="font-headline text-2xl font-bold text-on-surface">High-Density Ion</p>
              </div>
              <div className="space-y-1">
                <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Link Status</p>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-tertiary" style={{fontVariationSettings: "'FILL' 1"}}>link</span>
                  <p className="font-headline text-2xl font-bold text-on-surface">Cloud Synced</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 space-y-8">
            <div className="bg-surface-container-high p-8 rounded-xl flex flex-col justify-between h-auto">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Linked Balance</p>
                  <h2 className="font-headline text-4xl font-bold text-on-surface">$1,428.50</h2>
                </div>
                <span className="material-symbols-outlined text-primary text-3xl">account_balance_wallet</span>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#2d3449] flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">credit_card</span>
                  </div>
                  <span className="font-label text-sm font-bold">•••• 8824</span>
                </div>
                <span className="text-xs font-bold text-on-surface-variant font-label uppercase">Primary</span>
              </div>
            </div>

            <button 
              onClick={onStartFueling}
              className="kinetic-gradient w-full py-12 rounded-xl group relative overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-2xl"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex flex-col items-center gap-4 relative z-10">
                <span className="font-headline text-4xl font-bold text-white tracking-widest uppercase">Start Fueling</span>
                <div className="flex items-center gap-2 text-white/80 font-label text-xs tracking-widest uppercase">
                  <span>Ready to dispense</span>
                  <span className="material-symbols-outlined animate-bounce">arrow_downward</span>
                </div>
              </div>
            </button>

            <div className="bg-surface-container-low p-6 rounded-xl border-l-4 border-primary">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary">info</span>
                <div>
                  <p className="font-label text-xs font-bold text-on-surface">Technical Protocol</p>
                  <p className="text-sm text-on-surface-variant">By proceeding, you agree to the automated billing handshake under Section 8.4 of the Smart City Transit Act.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-16 bg-[#0b1326] h-24 shadow-[0px_-24px_48px_rgba(0,0,0,0.4)]">
        <div className="flex flex-col items-center justify-center text-[#31394d] p-4 transition-all duration-300 hover:text-[#b2c5ff] cursor-pointer">
          <span className="material-symbols-outlined text-2xl">close</span>
          <span className="font-['Manrope'] uppercase tracking-widest text-[10px] font-bold mt-1">CANCEL</span>
        </div>
        <div className="flex flex-col items-center justify-center text-[#31394d] p-4 transition-all duration-300 hover:text-[#b2c5ff] cursor-pointer">
          <span className="material-symbols-outlined text-2xl">help_outline</span>
          <span className="font-['Manrope'] uppercase tracking-widest text-[10px] font-bold mt-1">HELP</span>
        </div>
        <div className="flex flex-col items-center justify-center text-[#31394d] p-4 transition-all duration-300 hover:text-[#b2c5ff] cursor-pointer">
          <span className="material-symbols-outlined text-2xl">emergency</span>
          <span className="font-['Manrope'] uppercase tracking-widest text-[10px] font-bold mt-1">EMERGENCY</span>
        </div>
      </nav>
    </div>
  );
}
