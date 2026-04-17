import React, { useState } from 'react';
import { Zap, Trophy, Shield, LayoutGrid, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Intent } from '../App';

interface EngineProps {
  setView: (v: any) => void;
  intent: Intent;
  setIntent: (i: Intent) => void;
  solveIntent: (q: string) => void;
  isThinking: boolean;
}

const DecisionEngine: React.FC<EngineProps> = ({ setView, intent, setIntent, solveIntent, isThinking }) => {
  const [query, setQuery] = useState(intent.query);
  const [isListening, setIsListening] = useState(false);

  const startListening = () => {
    // @ts-ignore
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US';
    recognition.start();
    setIsListening(true);
    
    recognition.onresult = (event: any) => {
      const speechToText = event.results[0][0].transcript;
      setQuery(speechToText);
      setIsListening(false);
      solveIntent(speechToText);
    };
    
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  const handleSolve = () => {
    solveIntent(query);
  };

  return (
    <div className="flex-1 min-h-screen p-6 md:p-12 overflow-x-hidden">
      <header className="flex justify-between items-center mb-16 px-4">
        <div className="flex items-center gap-2 text-xs text-[--on-surface-variant] opacity-60">
           <Zap className="w-3 h-3 text-[--primary]" />
           <span className="font-medium">Active Personalization: Mode - {intent.preference.toUpperCase()}</span>
        </div>
      </header>

      <section className="max-w-4xl mx-auto text-center mb-20">
         <motion.h1 
           initial={{ y: 20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           className="text-6xl mb-4 text-[--on-surface] font-bold tracking-tighter"
         >
            {isThinking ? 'Neural Matrix' : 'The Curator'} <br />
            <span className="gradient-text">{isThinking ? 'Thinking...' : 'Neural Solver'}</span>
         </motion.h1>
         <p className="text-[--on-surface-variant] text-md opacity-60 mb-10 leading-relaxed">
            {isThinking ? 'Reading 1,400+ consumer reports and verifying logistics...' : 'Specify your intent. Our engine will rank the best product for your specific profile.'}
         </p>

         <div className="relative max-w-2xl mx-auto mb-10">
            <div className={`bg-[--surface-highest] p-1 rounded-full border border-white/5 flex items-center pr-1 transition-all focus-within:ring-1 ring-[--primary]/50 shadow-2xl ${isThinking ? 'opacity-50 animate-pulse' : ''}`}>
               <div className="pl-6 opacity-40"><Search className="w-4 h-4 text-[--primary]" /></div>
               <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Describe what you need..."
                  disabled={isThinking}
                  className="flex-1 bg-transparent border-none py-4 px-4 text-[--on-surface] outline-none font-medium"
               />
               <button onClick={handleSolve} disabled={isThinking} className="bg-[--primary] p-3 rounded-full text-black hover:scale-105 transition-all shadow-xl shadow-[--primary]/20">
                  <Zap className={`w-5 h-5 ${isThinking ? 'animate-spin' : ''}`} />
               </button>
            </div>
            
            <div className="mt-6 flex flex-wrap justify-center gap-3">
               <span className="text-[10px] uppercase font-black tracking-widest opacity-20 mr-2 self-center">Related:</span>
               {['Gaming Phone', 'Longest Battery', 'Under 15k', 'Studio Audio'].map(s => (
                  <button 
                    key={s} 
                    onClick={() => setQuery(`Best ${s}`)}
                    className="text-[10px] font-bold px-4 py-2 rounded-full border border-white/5 bg-white/5 hover:bg-white/10 transition-smooth opacity-60 hover:opacity-100"
                  >
                    {s}
                  </button>
               ))}
            </div>
         </div>

         <div className="flex flex-col items-center gap-4">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[--on-surface-variant] opacity-40">Choose Optimization Priority</span>
            <div className="flex gap-4">
               <PriorityChip 
                 label="Save Money" 
                 active={intent.preference === 'cheap'} 
                 onClick={() => setIntent({...intent, preference: 'cheap'})} 
               />
               <PriorityChip 
                 label="Fast Delivery" 
                 active={intent.preference === 'fast'} 
                 onClick={() => setIntent({...intent, preference: 'fast'})} 
               />
               <PriorityChip 
                 label="Best Quality" 
                 active={intent.preference === 'quality'} 
                 onClick={() => setIntent({...intent, preference: 'quality'})} 
               />
            </div>
         </div>
      </section>

      <section className="grid grid-cols-12 gap-8 max-w-6xl mx-auto">
         <div className="col-span-12 lg:col-span-8 group cursor-pointer" onClick={handleSolve}>
            <div className="relative h-[400px] rounded-[40px] overflow-hidden bg-[--surface] border border-white/5 transition-all hover:border-[--primary]/30 shadow-2xl">
               <img src="/mw75_headphones_hero.png" alt="MW75" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700 opacity-40" />
               <div className="absolute inset-0 bg-gradient-to-t from-[--background] via-transparent to-transparent" />
               <div className="absolute inset-x-0 bottom-0 p-12">
                  <span className="text-[10px] uppercase tracking-widest text-[--primary] font-black mb-4 block">Personalized Recommendation Early Result</span>
                  <h2 className="text-4xl mb-4 font-bold tracking-tight">Master & Dynamic MW75</h2>
                  <p className="max-w-sm text-[--on-surface-variant] text-sm opacity-60">High-fidelity choice matching your current profile.</p>
               </div>
            </div>
         </div>

         <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
            <div className="flex-1 rounded-[40px] bg-[--surface] border border-white/5 p-10 group relative hover:border-[--secondary]/30 transition-all">
               <LayoutGrid className="text-[--secondary] w-6 h-6 mb-8" />
               <h3 className="text-xl mb-4 font-bold">Elite Accessories</h3>
               <p className="text-[--on-surface-variant] text-xs opacity-60">Synced for your Mac setup.</p>
            </div>
            <div className="flex-1 rounded-[40px] bg-[--surface] border border-white/5 p-10 group hover:border-[--primary]/30 transition-all">
               <Shield className="text-[--primary] w-6 h-6 mb-8" />
               <h3 className="text-xl mb-4 font-bold">Safe Decision</h3>
               <p className="text-[--on-surface-variant] text-xs opacity-60">Verified durability metrics.</p>
            </div>
         </div>
      </section>
    </div>
  );
};

const PriorityChip = ({ label, active, onClick }: any) => (
  <button onClick={onClick} className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${active ? 'bg-[--primary] text-black' : 'bg-[--surface-highest] text-[--on-surface-variant] opacity-40 hover:opacity-100 border border-white/5'}`}>
    {label}
  </button>
);

export default DecisionEngine;
