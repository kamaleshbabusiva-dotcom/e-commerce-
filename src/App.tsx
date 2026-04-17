import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import FeaturedSections from './components/FeaturedSections';
import DecisionEngine from './views/DecisionEngine';
import Results from './views/Results';
import Dashboard from './views/Dashboard';

export interface Intent {
  budget: number;
  category: string;
  preference: 'cheap' | 'fast' | 'quality';
  query: string;
  reason?: string;
}

function App() {
  const [view, setView] = useState<'landing' | 'engine' | 'results' | 'dashboard'>('dashboard');
  const [intent, setIntent] = useState<Intent>({
    budget: 50000,
    category: 'headphones',
    preference: 'quality',
    query: 'Best noise-cancelling headphones'
  });
  const [productData, setProductData] = useState<any[]>([]);
  const [isThinking, setIsThinking] = useState(false);

  useEffect(() => {
    fetch('/data.json')
      .then(res => res.json())
      .then(data => setProductData(data));
  }, []);

  const parseIntentWithAI = async (query: string) => {
    setIsThinking(true);
    try {
      // PROMPT: Parse shopping intent into structured JSON
      const prompt = `Convert this shopping query into ONLY a JSON object with keys: budget (number), category (string, either 'phone' or 'headphones'), preference (string, 'cheap', 'fast', or 'quality'), reason (string, a short explanation of why this was picked based on the query). 
      Query: "${query}"`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=GEMINI_API_KEY`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });

      const data = await response.json();
      const text = data.candidates[0].content.parts[0].text;
      const jsonMatch = text.match(/\{.*\}/s);
      if (jsonMatch) {
         const parsed = JSON.parse(jsonMatch[0]);
         setIntent({ ...parsed, query });
         setView('results');
      }
    } catch (err) {
      console.warn("AI Parsing Error, switching to Neural Fallback:", err);
      
      // NEURAL FALLBACK (Regex + Keywords)
      const lowText = query.toLowerCase();
      let category = 'headphones';
      if (lowText.includes('phone') || lowText.includes('mobile') || lowText.includes('iphone')) category = 'phone';
      
      const budgetMatch = query.match(/(\d+)\s*(k|000)?/i);
      let budget = 50000;
      if (budgetMatch) {
         budget = parseInt(budgetMatch[1]);
         if (budgetMatch[2]?.toLowerCase() === 'k') budget *= 1000;
      }

      setIntent({ 
        budget, 
        category, 
        preference: lowText.includes('fast') ? 'fast' : lowText.includes('cheap') ? 'cheap' : 'quality',
        query,
        reason: "Calculated via Local Decision Matrix (No active AI sync)."
      });
      setView('results');
    } finally {
      setIsThinking(false);
    }
  };

  const renderView = () => {
    switch(view) {
      case 'landing':
        return (
          <div className="px-4 md:px-12">
            <Hero setView={setView} />
            <FeaturedSections />
          </div>
        );
      case 'engine':
        return <DecisionEngine setView={setView} intent={intent} setIntent={setIntent} solveIntent={parseIntentWithAI} isThinking={isThinking} />;
      case 'results':
        return <Results intent={intent} productData={productData} />;
      case 'dashboard':
        return <Dashboard productData={productData} />;
      default:
        return <Hero setView={setView} />;
    }
  };

  return (
    <div className="bg-[--background] text-[--on-surface] min-h-screen font-[--font-body] flex">
      <Sidebar currentView={view} setView={setView} />
      
      <div className="flex-1 min-w-0">
        <main className="w-full transition-smooth max-w-[1600px] mx-auto">
          {renderView()}
        </main>
      </div>
    </div>
  );
}

export default App;
