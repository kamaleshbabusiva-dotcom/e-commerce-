import React, { useMemo } from 'react';
import { LayoutGrid, TrendingUp, Star, Zap, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard: React.FC<{ productData: any[] }> = ({ productData }) => {
  const [dashMode, setDashMode] = React.useState<'consumer' | 'strategic'>('strategic');
  
  const stats = useMemo(() => {
    if (productData.length === 0) return { total: 0, avgPrice: 0, top: '-', fast: '-', saved: 12450 };
    const total = productData.length;
    const avg = productData.reduce((s, p) => s + p.price, 0) / total;
    const top = [...productData].sort((a, b) => b.rating - a.rating)[0];
    const fast = [...productData].sort((a, b) => a.deliveryDays - b.deliveryDays)[0];
    
    return {
      total,
      avgPrice: avg.toFixed(0),
      top: top.name,
      fast: fast.name
    };
  }, [productData]);

  return (
    <div className="p-12 min-h-screen bg-[--background]">
       <header className="mb-16 flex justify-between items-end">
          <div>
            <h1 className="text-5xl font-black tracking-tighter mb-4">Retail <span className="gradient-text">Intelligence</span></h1>
            <p className="text-[--on-surface-variant] opacity-60">High-fidelity marketplace analytics and inventory distribution.</p>
          </div>
          <div className="flex gap-4">
             <div className="bg-white/5 p-1 rounded-xl flex">
                <button onClick={() => setDashMode('consumer')} className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-smooth ${dashMode === 'consumer' ? 'bg-[--primary] text-black shadow-lg shadow-[--primary]/20' : 'opacity-40 hover:opacity-100'}`}>Consumer</button>
                <button onClick={() => setDashMode('strategic')} className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-smooth ${dashMode === 'strategic' ? 'bg-[--primary] text-black shadow-lg shadow-[--primary]/20' : 'opacity-40 hover:opacity-100'}`}>Strategic</button>
             </div>
             <div className="bg-white/5 px-6 py-3 rounded-2xl border border-white/5 flex items-center gap-4 overflow-hidden max-w-[300px]">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <div className="whitespace-nowrap flex gap-4 animate-scroll-x">
                   <span className="text-[10px] font-black uppercase opacity-60">Nova-X: +2.4%</span>
                   <span className="text-[10px] font-black uppercase opacity-60">Titan-Buds: Low Stock</span>
                </div>
             </div>
          </div>
       </header>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {dashMode === 'consumer' ? (
             <>
               <StatCard icon={<TrendingUp />} label="Total Savings" value={`₹${stats.saved}`} />
               <StatCard icon={<Star />} label="Best Overall Deal" value="Nova-X 12" />
               <StatCard icon={<Zap />} label="Market Sentiment" value="Optimized" />
               <StatCard icon={<LayoutGrid />} label="Verified Orders" value="12" />
             </>
          ) : (
             <>
               <StatCard icon={<LayoutGrid />} label="Total Inventory" value={stats.total} />
               <StatCard icon={<TrendingUp />} label="Average Category Price" value={`₹${stats.avgPrice}`} />
               <StatCard icon={<Star />} label="Top Consumer Rated" value={stats.top} isSmall />
               <StatCard icon={<Zap />} label="Supply Chain Leader" value={stats.fast} isSmall />
             </>
          )}
       </div>

       <div className="tonal-surface-1 rounded-[48px] p-12 bg-[--surface] border border-white/5">
          <div className="flex items-center gap-4 mb-12">
             <BarChart3 className="text-[--primary]" />
             <h3 className="text-xl font-bold">Category Price Distribution</h3>
          </div>

          <div className="space-y-8">
             {productData.slice(0, 6).map((p, i) => (
                <div key={i} className="group">
                   <div className="flex justify-between text-[10px] uppercase font-black tracking-widest opacity-40 mb-3 group-hover:opacity-100 transition-smooth">
                      <span>{p.name}</span>
                      <span>₹{p.price.toLocaleString()}</span>
                   </div>
                   <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(p.price / 30000) * 100}%` }}
                        transition={{ delay: i * 0.1, duration: 1 }}
                        className="h-full bg-[--primary]"
                      />
                   </div>
                </div>
             ))}
          </div>
       </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, isSmall = false }: any) => (
  <div className="tonal-surface-1 rounded-[40px] p-10 bg-[--surface] border border-white/5 group hover:border-[--primary]/30 transition-smooth">
     <div className="mb-8 text-[--primary] group-hover:scale-110 transition-smooth origin-left">{icon}</div>
     <p className="text-[10px] uppercase font-black tracking-widest opacity-30 mb-2">{label}</p>
     <h2 className={`font-black tracking-tighter ${isSmall ? 'text-lg leading-tight' : 'text-5xl'}`}>{value}</h2>
  </div>
);

export default Dashboard;
