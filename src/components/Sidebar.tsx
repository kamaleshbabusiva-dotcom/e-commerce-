import React from 'react';
import { Home, Compass, MessageSquare, ShoppingCart, TrendingUp, Sparkles, Plus, Zap } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setView: (view: any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  return (
    <aside className="w-80 h-screen sticky top-0 bg-[--surface-low] p-10 flex flex-col z-50 shrink-0">
      <div className="flex items-center gap-3 mb-16 cursor-pointer group" onClick={() => setView('landing')}>
        <div className="w-10 h-10 rounded-2xl gradient-bg flex items-center justify-center shadow-lg shadow-[--primary]/20 group-hover:scale-110 transition-smooth">
           <Sparkles className="w-5 h-5 text-black" />
        </div>
        <span className="font-display font-bold text-2xl tracking-tight">SmartRetail AI</span>
      </div>

      <div className="flex-1">
        <div className="mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] mb-8 block font-extrabold text-[--on-surface-variant] opacity-30">Management</span>
          <nav className="space-y-3">
            <NavItem 
              icon={<Home className="w-4 h-4" />} 
              label="Curated Feed" 
              active={currentView === 'landing'} 
              onClick={() => setView('landing')}
            />
            <NavItem 
              icon={<TrendingUp className="w-4 h-4" />} 
              label="Retail Dashboard" 
              active={currentView === 'dashboard'} 
              onClick={() => setView('dashboard')}
            />
            <NavItem 
              icon={<ShoppingCart className="w-4 h-4" />} 
              label="Decision Engine" 
              active={currentView === 'engine'} 
              onClick={() => setView('engine')}
            />
            <NavItem 
              icon={<Compass className="w-4 h-4" />} 
              label="Curated Results" 
              active={currentView === 'results'} 
              onClick={() => setView('results')}
            />
          </nav>
        </div>
      </div>

      <div className="space-y-8">
        <div className="p-6 rounded-[24px] bg-gradient-to-br from-[--primary]/10 to-[--secondary]/10 border border-white/5 relative overflow-hidden group">
           <div className="relative z-10">
              <Zap className="w-5 h-5 text-[--primary] mb-4" />
              <p className="text-xs font-bold mb-2">Get Premium</p>
              <p className="text-[10px] text-[--on-surface-variant] leading-relaxed mb-4">Unlock advanced AI analysis & real-time arbitrage.</p>
              <button className="w-full bg-[--on-surface] text-[--background] py-2.5 rounded-xl text-[10px] font-bold hover:bg-white transition-smooth">Upgrade Now</button>
           </div>
           <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[--primary] opacity-[0.05] blur-[40px] rounded-full group-hover:scale-150 transition-smooth" />
        </div>

        <div className="flex items-center gap-4 px-2">
           <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[--surface-highest] to-[--surface] flex items-center justify-center font-bold text-xs ring-2 ring-white/5">AS</div>
           <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">Alex Sterling</p>
              <p className="text-[10px] text-[--on-surface-variant] uppercase tracking-widest font-bold opacity-30">Decision Maker</p>
           </div>
        </div>
      </div>
    </aside>
  );
};

const NavItem = ({ icon, label, active = false, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-smooth group ${active ? 'bg-[--surface-highest] text-[--primary] shadow-sm' : 'text-[--on-surface-variant] hover:text-[--on-surface] hover:bg-[--surface-highest]/30'}`}
  >
    <span className={`${active ? 'text-[--primary]' : 'opacity-40 group-hover:opacity-100 transition-smooth'}`}>
      {icon}
    </span>
    <span className="text-xs font-bold tracking-wide">{label}</span>
    {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[--primary] shadow-[0_0_10px_rgba(133,173,255,0.5)]" />}
  </button>
);

export default Sidebar;
