/**
 * SmartRetail AI - Full System Logic
 * Home View | Result View | Dashboard View
 */

document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const navHome = document.getElementById('navHome');
    const navDash = document.getElementById('navDash');
    const viewHome = document.getElementById('viewHome');
    const viewDash = document.getElementById('viewDash');
    
    const searchBtn = document.getElementById('searchBtn');
    const userInput = document.getElementById('userInput');
    const resultsArea = document.getElementById('resultsArea');
    
    const modeButtons = document.querySelectorAll('.mode-btn');

    let productData = [];
    let currentIntent = { budget: 1000000, category: 'all', preference: 'quality' };

    // 1. Initialize System
    fetch('data.json')
        .then(res => res.json())
        .then(data => {
            productData = data;
            renderDashboard(); // Initial dashboard load
        })
        .catch(err => console.error("Data error:", err));

    // 2. Navigation Control
    function switchView(viewName) {
        viewHome.style.display = viewName === 'home' ? 'block' : 'none';
        viewDash.style.display = viewName === 'dash' ? 'block' : 'none';
        
        navHome.classList.toggle('active', viewName === 'home');
        navDash.classList.toggle('active', viewName === 'dash');
    }

    navHome.addEventListener('click', () => switchView('home'));
    navDash.addEventListener('click', () => {
        renderDashboard();
        switchView('dash');
    });

    // 3. Mode Toggles
    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentIntent.preference = btn.dataset.mode;
            
            // Re-calculate if results are already showing
            if (resultsArea.innerHTML !== '') {
                solveIntent();
            }
        });
    });

    // 4. Search Handler
    searchBtn.addEventListener('click', solveIntent);

    function solveIntent() {
        const text = userInput.value.trim();
        if (!text && currentIntent.category === 'all') return;

        // Parse Intent
        if (text) {
            const lowText = text.toLowerCase();
            const budgetMatch = text.match(/\d+/);
            if (budgetMatch) currentIntent.budget = parseInt(budgetMatch[0]);
            
            if (lowText.includes('phone')) currentIntent.category = 'phone';
            else if (lowText.includes('headphone') || lowText.includes('audio')) currentIntent.category = 'headphones';
            
            if (lowText.includes('fast') || lowText.includes('quick')) currentIntent.preference = 'fast';
        }

        // Score and Rank
        const ranked = productData
            .filter(p => currentIntent.category === 'all' || p.category === currentIntent.category)
            .map(p => ({
                ...p,
                score: scoreProduct(p, currentIntent)
            }))
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);

        displayResults(ranked);
    }

    /**
     * Decision Logic (MANDATORY)
     */
    function scoreProduct(p, user) {
        let score = 0;
        if (p.price <= user.budget) score += 5;
        score += p.rating * 2;
        score -= p.price / 1000;

        if (user.preference === "fast") {
            score += (5 - p.deliveryDays);
        } else if (user.preference === "cheap") {
            score += (10 - (p.price / 2000));
        }

        return score;
    }

    function displayResults(ranked) {
        resultsArea.innerHTML = '';
        if (ranked.length === 0) {
            resultsArea.innerHTML = '<p class="error">No matches found in our retail matrix.</p>';
            return;
        }

        ranked.forEach((p, index) => {
            const isBest = index === 0;
            const confidence = Math.min(100, Math.max(0, p.score * 10)).toFixed(0);
            
            const card = document.createElement('div');
            card.className = `product-card ${isBest ? 'best' : ''}`;
            
            card.innerHTML = `
                ${isBest ? `<div class="ai-badge">🥇 Recommended AI Choice</div>` : ''}
                <div class="card-body">
                    <h3>${p.name}</h3>
                    <div class="main-stats">
                        <span class="price">₹${p.price.toLocaleString()}</span>
                        <span class="rating">${p.rating} ★</span>
                    </div>
                    <div class="sub-stats">
                        <p>Delivery: ${p.deliveryDays} Days</p>
                        <p>AI Score: ${p.score.toFixed(2)}</p>
                        <p class="confidence">AI Confidence: ${confidence}%</p>
                    </div>
                    ${isBest ? `
                        <div class="reasoning">
                            <strong>Reasoning:</strong> Selected because it has ${p.rating >= 4.5 ? 'superior rating' : 'good feedback'}, 
                            ${p.price < currentIntent.budget ? 'optimal affordability' : 'premium specs'}, 
                            and ${p.deliveryDays <= 2 ? 'ultra-fast delivery' : 'reliable shipping'}.
                        </div>
                    ` : ''}
                </div>
            `;
            resultsArea.appendChild(card);
        });
    }

    // 5. Dashboard Logic
    function renderDashboard() {
        if (productData.length === 0) return;
        
        const total = productData.length;
        const avgPrice = productData.reduce((s, p) => s + p.price, 0) / total;
        const topRated = [...productData].sort((a, b) => b.rating - a.rating)[0];
        const fastest = [...productData].sort((a, b) => a.deliveryDays - b.deliveryDays)[0];

        document.getElementById('dashTotal').innerText = total;
        document.getElementById('dashAvg').innerText = `₹${avgPrice.toFixed(0)}`;
        document.getElementById('dashBest').innerText = topRated.name;
        document.getElementById('dashFastest').innerText = fastest.name;

        // Simple Bar Chart Strategy
        const chart = document.getElementById('priceChart');
        chart.innerHTML = '';
        productData.slice(0, 5).forEach(p => {
            const bar = document.createElement('div');
            bar.className = 'chart-bar-container';
            const percentage = (p.price / 30000) * 100; // Normalized to 30k
            bar.innerHTML = `
                <div class="bar-label">${p.name}</div>
                <div class="bar-track"><div class="bar-fill" style="width: ${percentage}%"></div></div>
                <div class="bar-value">₹${p.price}</div>
            `;
            chart.appendChild(bar);
        });
    }
});
