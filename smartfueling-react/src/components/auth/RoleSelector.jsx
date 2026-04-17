import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function RoleSelector({ onComplete }) {
  const { setRole } = useAuth();
  const [selectedRole, setSelectedRole] = useState(null);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setTimeout(() => {
      setRole(role);
      onComplete(role);
    }, 500);
  };

  const roles = [
    {
      id: 'owner',
      name: 'Vehicle Owner',
      desc: 'Access smart fueling services',
      icon: 'directions_car',
      color: 'bg-primary',
      text: 'text-primary'
    },
    {
      id: 'operator',
      name: 'Station Operator',
      desc: 'Manage pumps & transactions',
      icon: 'local_gas_station',
      color: 'bg-accent',
      text: 'text-accent'
    },
    {
      id: 'admin',
      name: 'System Admin',
      desc: 'Monitoring & fiscal oversight',
      icon: 'admin_panel_settings',
      color: 'bg-secondary',
      text: 'text-secondary'
    }
  ];

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <header className="fixed top-0 z-50 flex justify-between items-center w-full px-8 md:px-12 h-24 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/20 shadow-glow">
            <span className="material-symbols-outlined text-primary text-xl">token</span>
          </div>
          <h1 className="font-headline font-bold tracking-tight text-lg uppercase tracking-widest">Monolith Systems</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse shadow-glow-success"></div>
            <span className="font-mono text-[10px] uppercase tracking-widest font-bold text-secondary">Terminal Active</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-xl text-on-surface-variant">terminal</span>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-24 pb-32 px-8 md:px-12 max-w-7xl mx-auto w-full flex flex-col items-center justify-center z-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 flex flex-col gap-8 animate-float">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-[0.3em] font-bold">
                <span className="w-8 h-px bg-primary/30"></span>
                Node Authorization
              </div>
              <h2 className="font-headline text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter text-white">
                CHOOSE<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-400 to-secondary-400">YOUR ROLE</span>
              </h2>
            </div>
            <p className="font-body text-xl text-on-surface-variant max-w-lg leading-relaxed">
              Identify your clearance level to access the smart city fiscal network and fueling infrastructure.
            </p>
            
            <div className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/5 w-fit backdrop-blur-sm">
              <div className="flex -space-x-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-surface-container-high flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
              </div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                Clearance Levels <br/>
                <span className="text-white">Validated Node</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            {roles.map((role) => (
              <button 
                key={role.id}
                onClick={() => handleRoleSelect(role.id)}
                disabled={selectedRole !== null}
                className={`
                  group relative flex items-center gap-6 p-6 md:p-8 
                  bg-surface-container rounded-[2rem] border border-white/5 
                  transition-all duration-500 hover:translate-x-2 hover:bg-surface-container-high
                  hover:shadow-premium disabled:opacity-50
                  ${selectedRole === role.id ? 'ring-2 ring-primary animate-pulse' : ''}
                `}
              >
                <div className={`
                  w-16 h-16 rounded-2xl ${role.color}/10 
                  flex items-center justify-center transition-all duration-500 
                  group-hover:scale-110 group-hover:shadow-glow
                  border border-${role.id === 'owner' ? 'primary' : role.id === 'operator' ? 'accent' : 'secondary'}/20
                `}>
                  <span className={`material-symbols-outlined text-4xl ${role.text}`}>
                    {role.icon}
                  </span>
                </div>
                <div className="text-left">
                  <div className="font-headline text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{role.name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">{role.desc}</div>
                </div>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:translate-x-1">
                  <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
                </div>

                {selectedRole === role.id && (
                  <div className="absolute inset-0 bg-background/60 backdrop-blur-sm rounded-[2rem] flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="fixed bottom-0 w-full z-50 flex justify-center items-center h-24 border-t border-white/5 bg-background/50 backdrop-blur-sm">
        <div className="flex items-center gap-3 grayscale opacity-30">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] font-bold">Secured by Monolith Protocol v4.2</span>
        </div>
      </footer>
    </div>
  );
}
