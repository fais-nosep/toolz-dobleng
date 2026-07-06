/* === KONFIGURASI === */
const DEV_NAME = "faisdobleng";
const VERSION = "1.0";
const API_BASE = "https://api.synoxcloud.xyz";

/* === STATE & ROUTER === */
const appContent = document.getElementById('app-content');

const routes = {
    'home': renderHome,
    'berita': () => renderToolPage('Berita API', 'fa-newspaper', buildBeritaUI),
    'komik': () => renderToolPage('Komik', 'fa-book-open', buildKomikUI),
    'random': () => renderToolPage('Random Tools', 'fa-shuffle', buildRandomUI),
    'search': () => renderToolPage('Search Tools', 'fa-magnifying-glass', buildSearchUI),
    'ai-video': () => renderToolPage('AI Text to Video', 'fa-video', buildAiVideoUI),
    'fake-wafat': () => renderToolPage('Fake Wafat', 'fa-skull', buildFakeWafatUI),
    'fake-dev': () => renderToolPage('Fake Dev', 'fa-code', buildFakeDevUI),
    'quotes': () => renderToolPage('Quotes Generator', 'fa-quote-left', buildQuotesUI),
    'fake-ml': () => renderToolPage('Fake ML', 'fa-gamepad', buildFakeMlUI),
    'cek-pajak': () => renderToolPage('Cek Pajak', 'fa-file-invoice-dollar', buildCekPajakUI),
    'cek-pln': () => renderToolPage('Cek Tagihan PLN', 'fa-bolt', buildCekPlnUI),
    'pengaturan': renderPengaturan,
    'story': renderStory
};

const categories = [
    { id: 'berita', name: 'Berita', icon: 'fa-newspaper' },
    { id: 'komik', name: 'Komik', icon: 'fa-book-open' },
    { id: 'random', name: 'Random', icon: 'fa-shuffle' },
    { id: 'search', name: 'Search', icon: 'fa-magnifying-glass' },
    { id: 'ai-video', name: 'AI Txt2Vid', icon: 'fa-video' },
    { id: 'fake-wafat', name: 'Fake Wafat', icon: 'fa-skull' },
    { id: 'fake-dev', name: 'Fake Dev', icon: 'fa-code' },
    { id: 'quotes', name: 'Quotes', icon: 'fa-quote-left' },
    { id: 'fake-ml', name: 'Fake ML', icon: 'fa-gamepad' },
    { id: 'cek-pajak', name: 'Cek Pajak', icon: 'fa-file-invoice-dollar' },
    { id: 'cek-pln', name: 'Cek PLN', icon: 'fa-bolt' }
];

/* === CORE SYSTEM === */
function initApp() {
    setupNavigation();
    setupRippleEffect();
    handleRoute();
    window.addEventListener('hashchange', handleRoute);
}

function handleRoute() {
    let hash = window.location.hash.replace('#', '') || 'home';
    if (!routes[hash]) hash = 'home';
    
    appContent.style.opacity = 0;
    setTimeout(() => {
        appContent.innerHTML = '';
        routes[hash]();
        appContent.style.opacity = 1;
        updateActiveNav(hash);
        setupRippleEffect();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 250);
}

function updateActiveNav(hash) {
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
        item.classList.remove('active');
        if(item.getAttribute('href') === `#${hash}`) item.classList.add('active');
    });
}

/* === UTILITIES & HELPER === */
function showToast(message) {
    const container = document.getElementById('toast-container') || createToastContainer();
    const toast = document.createElement('div');
    toast.className = 'toast glass-card';
    toast.style.padding = '10px 20px';
    toast.style.marginBottom = '10px';
    toast.innerHTML = `<i class="fa-solid fa-circle-info"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.style.position = 'fixed';
    container.style.top = '80px';
    container.style.right = '20px';
    container.style.zIndex = '9999';
    document.body.appendChild(container);
    return container;
}

function getLoadingHTML() {
    return `<div class="skeleton" style="height: 150px; width: 100%; border-radius: 12px; margin-bottom: 15px;"></div>`.repeat(3);
}

function handleApiError(container, error) {
    container.innerHTML = `<div class="glass-card" style="text-align:center; color: #ff5252;"><i class="fa-solid fa-triangle-exclamation"></i> Gagal menghubungi API: ${error.message}</div>`;
    showToast("Terjadi kesalahan jaringan atau API error.");
}

/* === LAYOUT BUILDERS === */
function renderHome() {
    const banner = `
        <div class="hero-banner">
            <video src="https://j.top4top.io/m_38388sh0t0.mp4" autoplay muted loop playsinline></video>
            <div class="hero-overlay">
                <div>
                    <h2 style="font-size: 1.2rem; margin-bottom: 5px;">AllTools Premium</h2>
                    <p style="font-size: 0.8rem; color: #ccc;">Silakan pilih tools di bawah.</p>
                </div>
            </div>
        </div>
    `;
    let cards = `<div class="grid-container">`;
    categories.forEach(cat => {
        cards += `
            <a href="#${cat.id}" class="glass-card tool-card ripple">
                <i class="fa-solid ${cat.icon}"></i><span>${cat.name}</span>
            </a>`;
    });
    cards += `</div>`;
    appContent.innerHTML = banner + `<h3 class="page-title"><i class="fa-solid fa-layer-group"></i> Kategori Tools</h3>` + cards;
}

function renderToolPage(title, icon, builderFunc) {
    appContent.innerHTML = `<h2 class="page-title"><i class="fa-solid ${icon}"></i> ${title}</h2><div id="tool-container"></div>`;
    builderFunc(document.getElementById('tool-container'));
}

/* === FITUR: BERITA === */
function buildBeritaUI(container) {
    container.innerHTML = `
        <div class="glass-card" style="margin-bottom: 20px;">
            <select id="news-source" class="glass-input" style="margin-bottom: 10px;">
                <option value="/berita/antara">Antara News</option>
                <option value="/berita/cnbcindonesia">CNBC Indonesia</option>
            </select>
            <button class="glass-btn ripple" onclick="fetchBerita()"><i class="fa-solid fa-search"></i> Cari Berita</button>
        </div>
        <div id="news-result" class="grid-container"></div>
    `;

    window.fetchBerita = async () => {
        const resDiv = document.getElementById('news-result');
        const source = document.getElementById('news-source').value;
        resDiv.innerHTML = getLoadingHTML();
        try {
            const req = await fetch(API_BASE + source);
            const data = await req.json();
            let items = data.result || data.data || data; 
            if(!Array.isArray(items)) items = [items];

            resDiv.innerHTML = items.map(item => `
                <div class="glass-card">
                    ${item.image || item.thumbnail ? `<img src="${item.image || item.thumbnail}" style="width:100%; border-radius:8px; margin-bottom:10px;">` : ''}
                    <h4 style="font-size:0.9rem; margin-bottom:5px;">${item.title || item.judul || 'Berita'}</h4>
                    <p style="font-size:0.7rem; color:var(--text-secondary); margin-bottom:10px;">${item.date || item.tanggal || ''}</p>
                    <a href="${item.link || item.url || '#'}" target="_blank" class="glass-btn"><i class="fa-solid fa-book-open"></i> Baca</a>
                </div>
            `).join('');
            showToast("Berita berhasil dimuat.");
        } catch (e) { handleApiError(resDiv, e); }
    };
    window.fetchBerita();
}

/* === FITUR: KOMIK === */
function buildKomikUI(container) {
    container.innerHTML = `
        <div style="display:flex; gap:10px; margin-bottom:15px;">
            <button class="glass-btn ripple" onclick="fetchKomik('/komik/komiku/new-series?type=semua')">New Series</button>
            <button class="glass-btn ripple" onclick="fetchKomik('/komik/komiku/genre')">Genre</button>
        </div>
        <div id="komik-result" class="grid-container"></div>
    `;

    window.fetchKomik = async (endpoint) => {
        const resDiv = document.getElementById('komik-result');
        resDiv.innerHTML = getLoadingHTML();
        try {
            const req = await fetch(API_BASE + endpoint);
            const data = await req.json();
            let items = data.result || data.data || data;
            if(!Array.isArray(items)) items = [items];

            resDiv.innerHTML = items.map(item => `
                <div class="glass-card" onclick="detailKomik('${item.url || item.link}')" style="cursor:pointer;">
                    ${item.thumb || item.image ? `<img src="${item.thumb || item.image}" style="width:100%; border-radius:8px; margin-bottom:10px;">` : ''}
                    <h4 style="font-size:0.85rem; margin-bottom:5px;">${item.title || item.judul || item.name || 'Komik'}</h4>
                    ${item.chapter ? `<p style="font-size:0.75rem; color:var(--accent-color);">${item.chapter}</p>` : ''}
                </div>
            `).join('');
        } catch (e) { handleApiError(resDiv, e); }
    };
    
    // Fungsi Detail Komik
    window.detailKomik = async (url) => {
        if(!url) return showToast("URL Detail tidak ditemukan.");
        const resDiv = document.getElementById('komik-result');
        resDiv.innerHTML = getLoadingHTML();
        try {
            const req = await fetch(API_BASE + `/komik/komiku/detail?url=${encodeURIComponent(url)}`);
            const data = await req.json();
            resDiv.innerHTML = `<div class="glass-card"><pre style="font-size:0.75rem; white-space:pre-wrap; overflow-x:auto;">${JSON.stringify(data, null, 2)}</pre><button class="glass-btn ripple" onclick="fetchKomik('/komik/komiku/new-series?type=semua')" style="margin-top:15px;">Kembali</button></div>`;
        } catch (e) { handleApiError(resDiv, e); }
    };
    window.fetchKomik('/komik/komiku/new-series?type=semua');
}

/* === FITUR: RANDOM TOOLS === */
function buildRandomUI(container) {
    container.innerHTML = `
        <div class="glass-card" style="margin-bottom: 20px;">
            <select id="random-type" class="glass-input" style="margin-bottom: 10px;">
                <option value="/random/doraemon">Random Doraemon</option>
                <option value="/random/darkjoke">Random Dark Joke</option>
            </select>
            <button class="glass-btn ripple" onclick="fetchRandom()"><i class="fa-solid fa-shuffle"></i> Generate</button>
        </div>
        <div id="random-result" class="glass-card" style="text-align:center; min-height:100px; display:flex; align-items:center; justify-content:center;">
            Hasil akan muncul di sini
        </div>
    `;

    window.fetchRandom = async () => {
        const resDiv = document.getElementById('random-result');
        const type = document.getElementById('random-type').value;
        resDiv.innerHTML = `<div class="skeleton" style="height: 50px; width: 100%;"></div>`;
        try {
            const req = await fetch(API_BASE + type);
            const data = await req.json();
            let content = '';
            if(data.image || data.url) content += `<img src="${data.image || data.url}" style="max-width:100%; border-radius:12px; margin-bottom:15px;"><br>`;
            if(data.text || data.result) content += `<p style="font-size:1rem; font-style:italic;">"${data.text || data.result}"</p>`;
            resDiv.innerHTML = content || `<pre style="text-align:left; font-size:0.7rem; overflow-x:auto;">${JSON.stringify(data, null, 2)}</pre>`;
            showToast("Berhasil generate!");
        } catch (e) { handleApiError(resDiv, e); }
    };
}

/* === FITUR: SEARCH TOOLS === */
function buildSearchUI(container) {
    container.innerHTML = `
        <div class="glass-card" style="margin-bottom: 20px;">
            <select id="search-type" class="glass-input" style="margin-bottom: 10px;">
                <option value="/search/happymod" data-param="search">HappyMod</option>
                <option value="/search/wa-group" data-param="q">WA Group</option>
            </select>
            <input type="text" id="search-query" class="glass-input" placeholder="Masukkan kata kunci..." style="margin-bottom: 10px;">
            <button class="glass-btn ripple" onclick="doSearch()"><i class="fa-solid fa-magnifying-glass"></i> Cari</button>
        </div>
        <div id="search-result" class="grid-container"></div>
    `;

    window.doSearch = async () => {
        const resDiv = document.getElementById('search-result');
        const selectEl = document.getElementById('search-type');
        const endpoint = selectEl.value;
        const paramName = selectEl.options[selectEl.selectedIndex].getAttribute('data-param');
        const query = document.getElementById('search-query').value;
        
        if(!query) return showToast("Masukkan kata kunci pencarian!");
        
        resDiv.innerHTML = getLoadingHTML();
        try {
            const req = await fetch(`${API_BASE}${endpoint}?${paramName}=${encodeURIComponent(query)}`);
            const data = await req.json();
            let items = data.result || data.data || [];
            
            if(items.length === 0) return resDiv.innerHTML = `<p>Tidak ada hasil.</p>`;
            
            resDiv.innerHTML = items.map(item => `
                <div class="glass-card">
                    <h4 style="font-size:0.9rem;">${item.title || item.nama || 'Hasil'}</h4>
                    <p style="font-size:0.75rem; color:var(--text-secondary);">${item.desc || item.kategori || ''}</p>
                    <button class="glass-btn" style="margin-top:10px; padding:5px;" onclick="window.open('${item.link || item.url}', '_blank')">Buka Link</button>
                </div>
            `).join('');
        } catch (e) { handleApiError(resDiv, e); }
    };
}

/* === FITUR: KANVAS & GAMBAR === */
// Helper builder UI
function buildImageToolUI(container, endpoint, inputsConfig) {
    let formHTML = `<div class="glass-card"><div style="margin-bottom:15px;">`;
    inputsConfig.forEach(inp => {
        formHTML += `<label class="form-label">${inp.label}</label>
                     <input type="${inp.type}" id="${inp.id}" class="glass-input" placeholder="${inp.placeholder || ''}" style="margin-bottom:10px;">`;
    });
    formHTML += `</div><button class="glass-btn ripple" onclick="generateCanvas('${endpoint}', '${JSON.stringify(inputsConfig).replace(/"/g, '&quot;')}')"><i class="fa-solid fa-wand-magic-sparkles"></i> Generate</button></div>`;
    formHTML += `<div id="canvas-result" style="margin-top:20px; text-align:center;"></div>`;
    container.innerHTML = formHTML;
}

window.generateCanvas = (endpoint, inputsConfigStr) => {
    const inputsConfig = JSON.parse(inputsConfigStr.replace(/&quot;/g, '"'));
    let params = new URLSearchParams();
    
    inputsConfig.forEach(inp => {
        const val = document.getElementById(inp.id).value;
        params.append(inp.param, val);
    });

    const finalUrl = API_BASE + endpoint + '?' + params.toString();
    const resDiv = document.getElementById('canvas-result');
    
    resDiv.innerHTML = `<div class="skeleton" style="height: 250px; width: 100%; border-radius:12px;"></div><p style="font-size:0.8rem; margin-top:10px;">Memproses gambar...</p>`;
    
    const img = new Image();
    img.onload = () => {
        resDiv.innerHTML = `
            <img src="${finalUrl}" style="max-width:100%; border-radius:16px; box-shadow: var(--glass-shadow);">
            <a href="${finalUrl}" target="_blank" class="glass-btn ripple" style="margin-top:15px;"><i class="fa-solid fa-download"></i> Download Full Resolution</a>
        `;
        showToast("Gambar berhasil di-generate!");
    };
    img.onerror = () => {
        resDiv.innerHTML = `<div class="glass-card" style="color:#ff5252;">Gagal memproses gambar. Pastikan API mereturn gambar yang valid.</div>
        <p style="font-size:0.7rem; word-break:break-all;">URL yang diakses: <br><a href="${finalUrl}" target="_blank">${finalUrl}</a></p>`;
    };
    img.src = finalUrl;
};

// Implementasi Masing-masing Tools Sesuai Parameter Endpoint
function buildFakeWafatUI(container) {
    buildImageToolUI(container, '/canvas/fakewafat', [
        { label: 'URL Foto (Wajib URL Publik)', type: 'text', id: 'fw-foto', param: 'fotourl', placeholder: 'https://...' },
        { label: 'Nama', type: 'text', id: 'fw-nama', param: 'nama' },
        { label: 'Tahun Lahir', type: 'text', id: 'fw-lahir', param: 'lahir', placeholder: '2013' },
        { label: 'Tahun Wafat', type: 'text', id: 'fw-wafat', param: 'wafat', placeholder: '2022' }
    ]);
}

function buildFakeDevUI(container) {
    container.innerHTML = `
        <div class="glass-card" style="margin-bottom: 15px;">
            <select id="fdev-type" class="glass-input" onchange="toggleFakeDevForm()">
                <option value="1">Fake Dev 1 (@Username & Teks Bawah)</option>
                <option value="2">Fake Dev 2 (Satu Teks Saja)</option>
            </select>
        </div>
        <div id="fdev-form-container"></div>
        <div id="canvas-result" style="margin-top:20px; text-align:center;"></div>
    `;

    window.toggleFakeDevForm = () => {
        const type = document.getElementById('fdev-type').value;
        const formContainer = document.getElementById('fdev-form-container');
        if(type === "1") {
            formContainer.innerHTML = `
                <div class="glass-card">
                    <label class="form-label">URL Foto</label><input type="text" id="f1-foto" class="glass-input" style="margin-bottom:10px;">
                    <label class="form-label">Teks Atas (misal: @nama)</label><input type="text" id="f1-t1" class="glass-input" style="margin-bottom:10px;">
                    <label class="form-label">Teks Bawah</label><input type="text" id="f1-t2" class="glass-input" style="margin-bottom:15px;">
                    <button class="glass-btn ripple" onclick="runFakeDev1()"><i class="fa-solid fa-image"></i> Generate</button>
                </div>
            `;
        } else {
            formContainer.innerHTML = `
                <div class="glass-card">
                    <label class="form-label">URL Foto</label><input type="text" id="f2-foto" class="glass-input" style="margin-bottom:10px;">
                    <label class="form-label">Teks</label><input type="text" id="f2-teks" class="glass-input" style="margin-bottom:15px;">
                    <button class="glass-btn ripple" onclick="runFakeDev2()"><i class="fa-solid fa-image"></i> Generate</button>
                </div>
            `;
        }
    };

    window.runFakeDev1 = () => {
        const configStr = JSON.stringify([
            { id: 'f1-foto', param: 'urlfoto' },
            { id: 'f1-t1', param: 'text1' },
            { id: 'f1-t2', param: 'text2' }
        ]).replace(/"/g, '&quot;');
        window.generateCanvas('/canvas/fakedev', configStr);
    };

    window.runFakeDev2 = () => {
        const configStr = JSON.stringify([
            { id: 'f2-foto', param: 'urlfoto' },
            { id: 'f2-teks', param: 'teks' }
        ]).replace(/"/g, '&quot;');
        window.generateCanvas('/canvas/fakedev-2', configStr);
    };

    window.toggleFakeDevForm(); // Load default
}

function buildQuotesUI(container) {
    buildImageToolUI(container, '/canvas/quotes-v1', [
        { label: 'Quote / Kata-kata', type: 'text', id: 'qt-quote', param: 'quote' },
        { label: 'Author / Pembuat', type: 'text', id: 'qt-author', param: 'author' }
    ]);
}

function buildFakeMlUI(container) {
    buildImageToolUI(container, '/canvas/fakeml', [
        { label: 'URL Avatar', type: 'text', id: 'ml-avatar', param: 'avatar' },
        { label: 'Username', type: 'text', id: 'ml-user', param: 'username' },
        { label: 'Rank', type: 'text', id: 'ml-rank', param: 'rank', placeholder: 'imo' },
        { label: 'Border (Angka)', type: 'text', id: 'ml-border', param: 'border', placeholder: '16' }
    ]);
}

/* === FITUR: AI TEXT TO VIDEO === */
function buildAiVideoUI(container) {
    container.innerHTML = `
        <div class="glass-card">
            <label class="form-label">URL Gambar</label>
            <input type="text" id="ai-img" class=