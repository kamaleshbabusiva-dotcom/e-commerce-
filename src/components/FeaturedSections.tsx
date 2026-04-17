import React from 'react';
import { Sparkles, TrendingUp, BarChart3, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const FeaturedSections: React.FC = () => {
  return (
    <section className="px-12 pb-40">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        {/* The Curator's Choice */}
        <div className="lg:col-span-7 group">
          <div className="relative h-[500px] rounded-[32px] overflow-hidden bg-[--surface] border border-[--outline-variant]/10 transition-smooth hover:border-[--primary]/20">
            <div className="absolute inset-0 z-0">
              <img 
                src="/premium_headphones_dark.png" 
                alt="Curator's Choice" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-smooth"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[--background] via-transparent to-transparent" />
            </div>
            
            <div className="absolute inset-0 z-10 p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[--primary] mb-6">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-[--font-label] text-[10px] uppercase tracking-[0.2em] font-semibold">The Curator's Choice</span>
                </div>
                <h2 className="text-4xl max-w-sm mb-6 leading-tight">
                  High-Fidelity <br /> Intelligence.
                </h2>
                <p className="max-w-xs text-[--on-surface-variant] text-sm leading-relaxed">
                  Our AI doesn't just list products; it evaluates materials, reviews, and longevity to select the absolute best for your specific needs.
                </p>
              </div>
              
              <div className="flex gap-4">
                <button className="px-8 py-3 bg-[--surface-highest] rounded-[--radius-md] text-sm hover:bg-[--outline-variant]/30 transition-smooth border border-[--outline-variant]/10">
                  View Dossier
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Real-time Savings */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex-1 rounded-[32px] p-10 bg-[--surface] border border-[--outline-variant]/10 hover:border-[--primary]/20 transition-smooth relative overflow-hidden group">
             <div className="flex items-center gap-2 text-[--secondary] mb-6">
                <TrendingUp className="w-5 h-5" />
                <span className="font-[--font-label] text-[10px] uppercase tracking-[0.2em] font-semibold">Real-time Savings</span>
             </div>
             <h3 className="text-2xl mb-4 leading-tight">Automatic price tracking ensures you never overpay for high-end gear.</h3>
             
             <div className="mt-12 space-y-6">
                <div className="p-6 rounded-2xl bg-[--surface-highest]/50 border border-[--outline-variant]/10">
                   <div className="flex justify-between items-center mb-4">
                      <span className="text-[--on-surface-variant] text-sm uppercase tracking-widest text-[10px]">Active Tracker</span>
                      <span className="text-[--tertiary] text-xs font-bold">-22%</span>
                   </div>
                   <div className="h-2 w-full bg-[--background] rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '65%' }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-[--secondary]" 
                      />
                   </div>
                </div>
             </div>
          </div>

          <div className="rounded-[32px] p-10 bg-gradient-to-br from-[--primary]/10 to-transparent border border-[--primary]/10 hover:border-[--primary]/30 transition-smooth">
             <div className="flex items-center gap-2 text-[--primary] mb-6">
                <ShieldCheck className="w-5 h-5" />
                <span className="font-[--font-label] text-[10px] uppercase tracking-[0.2em] font-semibold">Personal Discovery</span>
             </div>
             <p className="text-[--on-surface-variant] text-sm leading-relaxed mb-6">
                A feed that evolves with your tastes. No ads, just items you'll actually love.
             </p>
             <div className="flex gap-2">
                <div className="w-12 h-12 rounded-xl bg-[--surface-highest]" />
                <div className="w-12 h-12 rounded-xl bg-[--surface-highest]" />
                <div className="w-12 h-12 rounded-xl bg-[--surface-highest]" />
             </div>
          </div>
        </div>
      </div>
      
      {/* Experience AI Section */}
      <div className="mt-6 rounded-[32px] p-20 bg-[--surface] border border-[--outline-variant]/10 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[--primary] opacity-[0.03] blur-[120px] rounded-full -mr-40 -mt-40" />
         
         <div className="flex-1 relative z-10">
            <h2 className="text-5xl mb-8 leading-tight">Experience <br /> SmartRetail AI</h2>
            <p className="text-[--on-surface-variant] text-lg max-w-md mb-10 leading-relaxed">
               Join thousands of users who have traded endless scrolling for instant satisfaction. The future of retail is personal.
            </p>
            <button className="gradient-bg text-[--on-primary] px-10 py-4 rounded-[--radius-md] font-bold text-lg hover:scale-105 transition-smooth shadow-xl shadow-[--primary]/20">
               Get Started Free
            </button>
         </div>

         <div className="flex-1 w-full max-w-lg aspect-square glass-panel rounded-3xl border border-[--outline-variant]/10 p-8 flex flex-col justify-center">
            <div className="space-y-6">
               {[1, 2, 3].map(i => (
                 <div key={i} className={`h-4 bg-[--surface-highest] rounded-full w-${i === 1 ? 'full' : i === 2 ? '5/6' : '2/3'} opacity-${100 - (i * 20)}`} />
               ))}
               <div className="h-32 bg-gradient-to-r from-[--primary]/20 to-transparent rounded-2xl relative overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 p-4 border-t border-[--outline-variant]/10 flex justify-between items-center">
                     <div className="w-20 h-3 bg-[--surface-highest] rounded-full" />
                     <div className="w-12 h-3 bg-[--primary]/40 rounded-full" />
                  </div>
               </div>
            </div>
         </div>
      </div>
    </section>
  );
};

export default FeaturedSections;
