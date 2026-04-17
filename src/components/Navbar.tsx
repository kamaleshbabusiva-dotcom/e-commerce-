import React from 'react';
import { Search, Sparkles, User, ShoppingBag, Menu } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-6 px-12 flex items-center justify-between text-[--on-surface] mix-blend-difference">
      <div className="flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-[--primary]" />
        <span className="font-[--font-display] font-bold text-xl tracking-tight">SmartRetail AI</span>
      </div>
      
      <div className="hidden md:flex items-center gap-12 font-[--font-label] text-sm opacity-60">
        <a href="#" className="hover:opacity-100 transition-smooth">Curated</a>
        <a href="#" className="hover:opacity-100 transition-smooth">Discover</a>
        <a href="#" className="hover:opacity-100 transition-smooth">Savings</a>
      </div>

      <div className="flex items-center gap-6">
        <button className="p-2 opacity-60 hover:opacity-100 transition-smooth">
          <Search className="w-5 h-5" />
        </button>
        <button className="p-2 opacity-60 hover:opacity-100 transition-smooth">
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
