import React from 'react';
import { Search, Mic } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC<{ setView: (v: any) => void }> = ({ setView }) => {
  return (
    <section className="pt-40 pb-20 flex flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="font-[--font-label] text-[10px] uppercase tracking-[0.3em] text-[--on-surface-variant] mb-6 block">
          Intelligent Shopping Assistant
        </span>
        <h1 className="text-6xl md:text-7xl mb-4 text-[--on-surface] leading-tight">
          Find the Best Product, <br />
          <span className="gradient-text">Instantly</span>
        </h1>
        <p className="max-w-xl text-[--on-surface-variant] text-lg font-[--font-body] leading-relaxed mb-12 opacity-60">
          The curator that understands your intent. Powered by AI to filter the 
          noise and deliver precision recommendations tailored to your life.
        </p>
      </motion.div>

      <motion.div 
        className="w-full max-w-2xl relative"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <div className="glass-panel p-2 rounded-[--radius-lg] flex items-center gap-4 glow-primary border border-white/5 transition-smooth group focus-within:bg-[--surface-highest]/50">
          <div className="pl-4 opacity-40">
            <Search className="w-5 h-5" />
          </div>
          <input 
            type="text" 
            placeholder="Describe what you're looking for..."
            className="flex-1 bg-transparent border-none py-4 text-lg text-[--on-surface] placeholder:opacity-40 outline-none"
          />
          <div className="flex items-center gap-2 pr-2">
            <button className="p-3 opacity-40 hover:opacity-100 transition-smooth">
              <Mic className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setView('engine')}
              className="gradient-bg text-[--on-primary] px-8 py-3 rounded-[--radius-md] font-bold hover:scale-[1.02] transition-smooth active:scale-95 shadow-lg shadow-[--primary]/20"
            >
              Search
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {['Noise-cancelling headphones', 'Ergonomic chairs', '4K OLED Monitors'].map((tag) => (
            <button 
              key={tag}
              onClick={() => setView('engine')}
              className="px-6 py-2 rounded-full bg-[--surface-highest] text-[--on-surface-variant] text-[10px] font-bold uppercase tracking-widest hover:bg-[--outline-variant]/30 transition-smooth border border-white/5"
            >
              {tag}
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
