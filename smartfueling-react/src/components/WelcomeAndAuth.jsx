import { useState } from 'react';

export default function WelcomeAndAuth({ onAuthenticate }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleCardTap = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onAuthenticate();
    }, 1500);
  };

  const handlePinEntry = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onAuthenticate();
    }, 1500);
  };

  const handleBiometrics = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onAuthenticate();
    }, 1500);
  };

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary selection:text-on-primary-fixed min-h-screen flex flex-col overflow-hidden">
      <header className="fixed top-0 z-50 flex justify-between items-center w-full px-10 h-20 bg-[#0b1326] transition-all duration-300 ease-in-out">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-[#b2c5ff]">security</span>
          <h1 className="font-headline font-bold tracking-tight text-xl text-[#b2c5ff]">STATION ID: KM-0824</h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-surface-container-high px-4 py-2 rounded-full">
            <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse status-orb"></div>
            <span className="font-label text-[10px] uppercase tracking-widest font-bold text-tertiary">SECURE CONNECTION</span>
          </div>
          <span className="material-symbols-outlined text-[#b2c5ff]">wifi</span>
        </div>
      </header>

      <main className="flex-grow pt-20 pb-24 px-10 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img 
            alt="abstract network visualization" 
            className="w-full h-full object-cover grayscale" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCksibhsj3P3iEKX1kXoQRo9T8VxbZRgkrMubyVRUDYMpTNZYn6yVTCierb7HFghoivlf6pNhDJGKVJp9XMzyJ9ih8IuH4HvJnYc-Gm9Dcmk9pEsssgUrcsJsR6jZyfx4g5Z6xkRbYrmFVZh-6_9jzO-ClBT9qF2CfcPApdfz83rysCIb39PtESrZXLrBoG44wm18kq8NoCuGLwb4KLYL0C-cJs4gHCJp5B7fvhD8b-XKMd55k9T-eZilTWLo1b5PyHlD1gnyAbG8" 
          />
        </div>

        <div className="w-full max-w-6xl grid grid-cols-12 gap-10 items-center relative z-10">
          <div className="col-span-12 lg:col-span-7 flex flex-col space-y-8">
            <div className="space-y-2">
              <span className="font-label text-tertiary font-extrabold uppercase tracking-[0.2em] text-xs">AUTHORIZED ACCESS ONLY</span>
              <h2 className="font-headline text-[clamp(3.5rem,8vw,5rem)] leading-none font-bold text-primary">
                SECURE<br/>TERMINAL
              </h2>
            </div>
            <p className="font-body text-xl text-on-surface-variant max-w-lg leading-relaxed">
              Please authenticate your identity to access the smart city fiscal network. All transactions are monitored and encrypted.
            </p>

            <div className="flex items-center gap-4 bg-surface-container-high p-6 rounded-xl w-fit">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-tertiary to-tertiary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-on-tertiary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
              </div>
              <div>
                <div className="font-headline font-bold text-on-surface">Revenue Authority Verified</div>
                <div className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Protocol v4.2.8 // Encrypted Layer</div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 grid grid-cols-1 gap-6">
            <button 
              onClick={handleCardTap}
              disabled={isLoading}
              className="group relative flex items-center gap-6 p-8 bg-surface-container-low rounded-xl border-b-2 border-transparent hover:border-tertiary transition-all duration-300 kinetic-gradient disabled:opacity-50"
            >
              <div className="w-16 h-16 bg-white/10 rounded-lg flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-4xl">contactless</span>
              </div>
              <div className="text-left">
                <div className="font-headline text-2xl font-bold text-white">Insert/Tap Card</div>
                <div className="font-body text-sm text-white/80">Support for EMV, NFC & RFID</div>
              </div>
              <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-white">chevron_right</span>
              </div>
            </button>

            <button 
              onClick={handlePinEntry}
              disabled={isLoading}
              className="group relative flex items-center gap-6 p-8 bg-surface-container-high rounded-xl hover:bg-surface-bright transition-all duration-300 disabled:opacity-50"
            >
              <div className="w-16 h-16 bg-surface-container-highest rounded-lg flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-4xl">dialpad</span>
              </div>
              <div className="text-left">
                <div className="font-headline text-2xl font-bold text-on-surface">Enter PIN</div>
                <div className="font-body text-sm text-on-surface-variant">Manual identification entry</div>
              </div>
              <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-primary">chevron_right</span>
              </div>
            </button>

            <button 
              onClick={handleBiometrics}
              disabled={isLoading}
              className="group relative flex items-center gap-6 p-8 bg-surface-container-high rounded-xl hover:bg-surface-bright transition-all duration-300 disabled:opacity-50"
            >
              <div className="w-16 h-16 bg-surface-container-highest rounded-lg flex items-center justify-center text-tertiary">
                <span className="material-symbols-outlined text-4xl">fingerprint</span>
              </div>
              <div className="text-left">
                <div className="font-headline text-2xl font-bold text-on-surface">Use Biometrics</div>
                <div className="font-body text-sm text-on-surface-variant">Facial scan or fingerprint</div>
              </div>
              <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-tertiary">chevron_right</span>
              </div>
            </button>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-16 bg-[#0b1326] h-24 shadow-[0px_-24px_48px_rgba(0,0,0,0.4)]">
        <button className="flex flex-col items-center justify-center text-[#31394d] p-4 hover:text-[#b2c5ff] active:scale-95 duration-150 transition-all">
          <span className="material-symbols-outlined text-3xl">close</span>
          <span className="font-['Manrope'] uppercase tracking-widest text-[10px] font-bold mt-1">CANCEL</span>
        </button>
        <button className="flex flex-col items-center justify-center text-[#31394d] p-4 hover:text-[#b2c5ff] active:scale-95 duration-150 transition-all">
          <span className="material-symbols-outlined text-3xl">help_outline</span>
          <span className="font-['Manrope'] uppercase tracking-widest text-[10px] font-bold mt-1">HELP</span>
        </button>
        <button className="flex flex-col items-center justify-center text-[#31394d] p-4 hover:text-[#b2c5ff] active:scale-95 duration-150 transition-all">
          <span className="material-symbols-outlined text-3xl">emergency</span>
          <span className="font-['Manrope'] uppercase tracking-widest text-[10px] font-bold mt-1">EMERGENCY</span>
        </button>
      </nav>

      <div className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
    </div>
  );
}
