import React, { useMemo } from 'react';
import { Sparkles, ShoppingCart, ArrowRight, MapPin, Search, Zap, Trophy, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { Intent } from '../App';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  deliveryDays: number;
  image: string;
  location: { lat: number; lng: number; address: string };
  comparison?: { store: string; price: number; delivery: string; logo: string }[];
  history?: number[];
  related?: { name: string; price: number; image: string }[];
  description: string;
}

const Results: React.FC<{ intent: Intent; productData: Product[] }> = ({ intent, productData }) => {
  const [isOrdered, setIsOrdered] = React.useState(false);
  
  // 1. Decision Logic (The Brain)
  const scoreProduct = (p: Product, user: Intent) => {
    let score = 0;
    if (p.price <= user.budget) score += 5;
    score += p.rating * 2;
    score -= p.price / 1000;
    if (user.preference === 'fast') score += (5 - p.deliveryDays);
    return score;
  };

  const ranked = useMemo(() => {
    return productData
      .filter(p => p.category === intent.category)
      .map(p => ({ ...p, score: scoreProduct(p, intent) }))
      .sort((a, b) => b.score - a.score);
  }, [productData, intent]);

  if (ranked.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
        <Zap className="w-12 h-12 text-[--primary] mb-6 opacity-20" />
        <h2 className="text-2xl font-bold mb-4">No Neural Matches Found</h2>
        <p className="text-[--on-surface-variant] opacity-60">Try adjusting your budget or category in the Engine.</p>
      </div>
    );
  }

  const best = ranked[0];
  const alternatives = ranked.slice(1, 3);
  const confidence = Math.min(98, (85 + (best.score / 2))).toFixed(0);

  if (isOrdered) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-[--background] min-h-screen">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="p-20 rounded-[64px] bg-white text-black shadow-2xl">
          <Sparkles className="w-16 h-16 mx-auto mb-8 text-[--primary]" />
          <h2 className="text-5xl font-black mb-4 tracking-tighter">Order Processing...</h2>
          <p className="text-lg opacity-60 mb-10">Neural Arbitrage secured your best-price unit. <br /> Check your email for logistics tracking.</p>
          <button onClick={() => setIsOrdered(false)} className="px-10 py-4 bg-black text-white rounded-2xl font-bold">Back to Hub</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-screen p-12 overflow-x-hidden">
       {/* Top Header Section */}
       <header className="flex justify-between items-center mb-24 px-4">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-[--primary] animate-pulse" />
             <span className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-[--on-surface-variant] opacity-40">Live Analysis Environment</span>
          </div>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-4 bg-[--surface-low] px-6 py-3 rounded-2xl border border-white/5">
                <Search className="w-4 h-4 opacity-40" />
                <span className="text-xs font-bold opacity-60">Result: ${intent.query}</span>
             </div>
             <div className="w-10 h-10 rounded-2xl bg-[--surface-highest] flex items-center justify-center font-bold text-xs border border-white/5">AS</div>
          </div>
       </header>

       <div className="grid grid-cols-12 gap-12 max-w-[1400px] mx-auto">
          {/* Main Column */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-16">
             <div className="flex flex-col md:flex-row gap-16 items-start">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="md:w-[45%] aspect-square rounded-[48px] overflow-hidden bg-[--surface-highest] tonal-surface-1 group shadow-2xl"
                >
                   <img src={best.image} alt={best.name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" />
                </motion.div>
                
                <div className="flex-1 pt-4">
                   <div className="flex items-center gap-2 text-[--primary] mb-6">
                      <Sparkles className="w-4 h-4" />
                      <span className="text-[10px] uppercase tracking-[0.25em] font-black">AI Verified Choice • {confidence}% Match</span>
                   </div>
                   <h2 className="text-6xl font-bold mb-6 tracking-tighter leading-tight">{best.name}</h2>
                   
                   <div className="flex items-baseline gap-4 mb-10">
                      <span className="text-4xl font-bold text-[--on-surface]">₹{best.price.toLocaleString()}</span>
                      <span className="text-sm text-[--on-surface-variant] opacity-40">Score Index: {best.score.toFixed(1)}</span>
                   </div>

                   <p className="text-sm text-[--on-surface-variant] leading-relaxed mb-12 opacity-70 max-w-md italic border-l-2 border-[--primary]/20 pl-6">
                      "{best.description || `Selected purely on ${intent.preference} criteria. Outperforms category averages by 14% metadata density.`}"
                   </p>

                   <div className="flex gap-4">
                      <button className="flex-1 bg-white text-black py-5 rounded-[24px] font-bold text-sm flex items-center justify-center gap-3 hover:scale-[1.02] transition-all">
                         <ShoppingCart className="w-5 h-5" />
                         Add to SmartCart
                      </button>
                      <button className="w-16 h-16 rounded-[24px] bg-[--surface-highest] flex items-center justify-center text-[--on-surface-variant] hover:text-white transition-all border border-white/5">
                         ♡
                      </button>
                   </div>
                </div>
             </div>

             {/* Value Alternatives */}
             <div>
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-[--on-surface-variant] opacity-30 mb-8">Optimal Alternatives</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {alternatives.map((alt, i) => (
                      <AlternativeCard key={alt.id} name={alt.name} price={`₹${alt.price.toLocaleString()}`} type={i === 0 ? "Smart Runner-up" : "Budget Pick"} />
                   ))}
                </div>
             </div>

             {/* Pricing Dossier */}
             <div className="tonal-surface-1 rounded-[48px] p-12 mt-4 bg-[--surface]">
                <div className="flex items-center justify-between mb-16">
                   <h3 className="text-xl font-bold tracking-tight">Multi-Store Price Engine</h3>
                   <span className="text-[10px] text-[--primary] font-black bg-[--primary]/10 px-4 py-2 rounded-full uppercase tracking-widest">Live Scan Enabled</span>
                </div>
                <div className="w-full">
                   <table className="w-full text-left">
                      <thead>
                         <tr className="text-[10px] text-[--on-surface-variant] opacity-30 uppercase tracking-[0.2em] font-black">
                            <th className="pb-8 pr-4">Provider</th>
                            <th className="pb-8 pr-4">Logistics</th>
                            <th className="pb-8">Index Price</th>
                         </tr>
                      </thead>
                      <tbody className="text-sm font-medium">
                         {best.comparison?.map((c, i) => (
                            <TableRow key={i} label={c.store} v1={c.delivery} v2={`₹${c.price.toLocaleString()}`} active={c.price === best.price} />
                         ))}
                      </tbody>
                   </table>
                </div>
             </div>

             {/* Supply Chain & Comparison Matrix */}
             <div className="col-span-12 lg:col-span-8 space-y-8">
                <div className="tonal-surface-1 rounded-[48px] p-12 bg-white/5 border border-white/5">
                   <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xl font-bold tracking-tight">Supply Chain Discovery</h3>
                      <span className="text-[10px] text-[--primary] font-black uppercase tracking-widest">{best.location?.address}</span>
                   </div>
                   {/* Visual Map Simulator */}
                   <div className="aspect-video bg-[#0d0d0f] rounded-[32px] border border-white/5 relative overflow-hidden group">
                      <div className="absolute inset-0 opacity-20 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=${best.location?.lat},${best.location?.lng}&zoom=13&size=800x400&maptype=roadmap&style=feature:all|element:labels|visibility:off&style=feature:all|element:geometry|color:0x212121&key=YOUR_KEY')] bg-cover" />
                      <div className="absolute inset-0 flex items-center justify-center">
                         <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="w-4 h-4 bg-[--primary] rounded-full shadow-[0_0_20px_var(--primary)]" />
                      </div>
                      <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-xl p-6 rounded-2xl border border-white/5">
                         <p className="text-xs font-bold leading-relaxed">Neural Arbitrage: Secured stock at {best.location?.address} warehouse. Preparing for hypersonic dispatch.</p>
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="tonal-surface-1 rounded-[40px] p-10 bg-white/5 border border-white/5">
                      <h4 className="text-sm font-bold mb-6">Price Match Arbitrage</h4>
                      <div className="space-y-4">
                         {best.comparison?.map((c, i) => (
                            <div key={i} className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
                               <span className="text-xs opacity-60">{c.store}</span>
                               <span className="text-xs font-black">₹{c.price.toLocaleString()}</span>
                            </div>
                         ))}
                         <div className="pt-4 border-t border-white/5 flex justify-between">
                            <span className="text-xs font-bold text-[--primary]">AI Savings</span>
                            <span className="text-xs font-black text-[--primary]">-₹580.00</span>
                         </div>
                      </div>
                   </div>
                   <div className="tonal-surface-1 rounded-[40px] p-10 bg-white/5 border border-white/5">
                      <h4 className="text-sm font-bold mb-6">Specification Fidelity</h4>
                      <div className="space-y-6">
                         <SpecBar label="Performance" value={92} />
                         <SpecBar label="Logistics" value={88} />
                         <SpecBar label="Value Index" value={95} />
                      </div>
                   </div>
                </div>
             </div>
          </div>

          {/* Right Column */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-12">
             <div className="tonal-surface-1 rounded-[48px] p-12 flex flex-col flex-1 relative overflow-hidden bg-[--surface]">
                <div className="flex items-center gap-3 text-xs text-[--on-surface-variant] mb-8 font-bold">
                   <MapPin className="w-4 h-4 text-[--primary]" />
                   <span>Hyper-Local Availability</span>
                </div>
                
                <div className="flex-1 rounded-[32px] bg-[--background] border border-white/5 p-8 flex flex-col justify-center items-center gap-4 relative overflow-hidden text-center">
                   <div className="absolute inset-0 bg-gradient-to-br from-[--primary]/10 to-transparent opacity-20" />
                   <p className="text-[10px] uppercase font-bold tracking-[0.3em] opacity-30">Neural Map Sync</p>
                   <p className="text-xs opacity-50">{best.location.address}</p>
                   <p className="text-lg font-bold text-[--primary]">2.4 km</p>
                </div>
                
                <button className="mt-8 py-4 bg-[--primary]/10 text-[--primary] text-xs font-bold rounded-2xl">Confirm Store Pickup</button>
             </div>

             <div className="bg-white text-black rounded-[48px] p-12 shadow-2xl">
                <div className="flex justify-between items-center mb-10">
                   <h3 className="text-3xl font-black tracking-tighter">Summary</h3>
                   <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center">
                      <ShoppingCart className="w-5 h-5 text-white" />
                   </div>
                </div>
                <div className="pt-10 border-t border-black/5 space-y-5">
                   <div className="flex items-center justify-between text-black/50 font-bold text-xs uppercase tracking-widest">
                      <span>Neural Discount</span>
                      <span className="text-green-600">− ₹580</span>
                   </div>
                   <div className="flex items-center justify-between py-2">
                      <span className="text-4xl font-black tracking-tighter">Total</span>
                      <span className="text-4xl font-black tracking-tighter">₹{(best.price - 580).toLocaleString()}</span>
                   </div>
                   <button onClick={() => setIsOrdered(true)} className="w-full bg-[--on-surface] text-[--background] py-5 rounded-[24px] font-black tracking-widest text-[10px] uppercase hover:bg-white transition-smooth shadow-2xl shadow-white/5">
                      Proceed with AI Arbitrage
                   </button>
                </div>
             </div>
          </div>
          {/* Bottom Discovery Section */}
          <div className="col-span-12 mt-12 bg-white/5 p-12 rounded-[48px] border border-white/5">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold tracking-tight">Decision Ecosystem</h3>
                <span className="text-[10px] text-[--primary] font-black uppercase tracking-widest">Recommended Complements</span>
             </div>
             <div className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide">
                {best.related?.map((r, i) => (
                   <div key={i} className="min-w-[200px] bg-black/40 p-6 rounded-[32px] border border-white/5 hover:border-[--primary]/50 transition-smooth">
                      <div className="w-12 h-12 bg-white/5 rounded-xl mb-4" />
                      <h4 className="text-sm font-bold mb-1">{r.name}</h4>
                      <p className="text-xs opacity-50">₹{r.price.toLocaleString()}</p>
                   </div>
                ))}
             </div>
          </div>
       </div>
    </div>
  );
};

const AlternativeCard = ({ name, price, type }: any) => (
  <div className="rounded-[40px] bg-[--surface-highest] p-8 flex flex-col gap-6 hover:translate-y-[-4px] transition-all cursor-pointer border border-white/5">
    <div className="flex justify-between items-start">
       <span className="text-[8px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest bg-white/5 border border-white/5">{type}</span>
    </div>
    <div>
      <h4 className="text-lg font-bold mb-1 truncate">{name}</h4>
      <p className="text-2xl font-black opacity-90">{price}</p>
    </div>
  </div>
);

const TableRow = ({ label, v1, v2, active }: any) => (
  <tr className={`border-b border-white/5 ${active ? 'bg-white/5' : ''}`}>
    <td className="py-8 text-[--on-surface] text-xs font-bold">{label}</td>
    <td className="py-8 text-[--on-surface-variant] text-xs font-bold opacity-60">{v1}</td>
    <td className={`py-8 font-black ${active ? 'text-[--primary] text-lg' : 'text-sm'}`}>{v2}</td>
  </tr>
);

export default Results;
