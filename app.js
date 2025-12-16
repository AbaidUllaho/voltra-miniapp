async function fetchMarkets() {
    const marketsDiv = document.getElementById('markets');
    marketsDiv.innerHTML = "<p>Loading markets...</p>";

    // Placeholder markets (Phase 1 MVP)
    const markets = [
        {id: 1, asset: 'BTC', question: 'BTC > $30k?'},
        {id: 2, asset: 'ETH', question: 'ETH > $2k?'}
    ];

    marketsDiv.innerHTML = '';
    markets.forEach(m => {
        const div = document.createElement('div');
        div.className = 'market-card';
        div.innerHTML = `<strong>${m.asset}</strong><p>${m.question}</p>
        <button onclick="alert('Trade YES')">YES</button>
        <button onclick="alert('Trade NO')">NO</button>`;
        marketsDiv.appendChild(div);
    });
}

fetchMarkets(); 