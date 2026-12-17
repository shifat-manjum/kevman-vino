const TXT = {
  it: {
    coverCta: 'Fare clic per iniziare',
    carta: 'Carta dei vini',
    byGlass: 'Vini al calice',
    byType: 'Vini per tipologia',
    byRegion: 'Vini per zona di produzione',
    byProducer: 'Vini per produttore',
    byGrape: 'Vini per vitigno',
    largeFormats: 'Grandi formati',
    searchPh: 'Cerca vino, produttore, vitigno, regione...',
    searchTitle: 'Risultati ricerca',
    producer: 'Produttore',
    region: 'Zona di produzione',
    grape: 'Vitigno',
    alcohol: 'Gradazione',
    format: 'Formato',
    allergens: 'Allergeni',
    bottle: 'Bottiglia',
    glass: 'Al calice',
    addFav: '♥ Aggiungi ai Preferiti del Tavolo',
    addedFav: '♥ Nei Preferiti del Tavolo',
    favTitle: 'I tuoi Vini Selezionati',
    favEmpty: 'Nessun vino selezionato. Tocca ♥ su un vino per salvarlo qui.',
    favHint: 'Mostra questa lista al nostro Sommelier per ordinare.',
    noWines: 'Nessun vino disponibile in questa sezione.',
    groups: {
      Champagne: 'CHAMPAGNE',
      Spumanti: 'SPUMANTI',
      Bollicine: 'SPUMANTI',
      'Metodo Ancestrale': 'METODO ANCESTRALE',
      Bianco: 'VINI BIANCHI',
      Rosato: 'VINI ROSATI',
      Rosso: 'VINI ROSSI',
      Dolce: 'VINI DOLCI',
      Analcolici: 'VINI ANALCOLICI',
    }
  },
  en: {
    coverCta: 'Tap to begin',
    carta: 'Wine List',
    byGlass: 'Wines by the Glass',
    byType: 'Wines by Style',
    byRegion: 'Wines by Region',
    byProducer: 'Wines by Producer',
    byGrape: 'Wines by Grape Variety',
    largeFormats: 'Large Formats (Magnum)',
    searchPh: 'Search wine, producer, grape, region...',
    searchTitle: 'Search Results',
    producer: 'Producer',
    region: 'Region',
    grape: 'Grape Variety',
    alcohol: 'Alcohol',
    format: 'Bottle Size',
    allergens: 'Allergens',
    bottle: 'Bottle',
    glass: 'By the Glass',
    addFav: '♥ Add to Table Favorites',
    addedFav: '♥ In Table Favorites',
    favTitle: 'Your Selected Wines',
    favEmpty: 'No wines selected yet. Tap ♥ on any wine to save it here.',
    favHint: 'Show this list to our Sommelier to place your order.',
    noWines: 'No wines available in this section.',
    groups: {
      Champagne: 'CHAMPAGNE',
      Spumanti: 'SPARKLING WINES',
      Bollicine: 'SPARKLING WINES',
      'Metodo Ancestrale': 'ANCESTRAL METHOD',
      Bianco: 'WHITE WINES',
      Rosato: 'ROSÉ WINES',
      Rosso: 'RED WINES',
      Dolce: 'SWEET & DESSERT WINES',
      Analcolici: 'ALCOHOL-FREE WINES',
    }
  },
  de: {
    coverCta: 'Zum Starten tippen',
    carta: 'Weinkarte',
    byGlass: 'Weine im Glas',
    byType: 'Weine nach Typologie',
    byRegion: 'Weine nach Anbaugebiet',
    byProducer: 'Weine nach Produzent',
    byGrape: 'Weine nach Rebsorte',
    largeFormats: 'Großformate (Magnum)',
    searchPh: 'Wein, Produzent, Rebsorte, Region suchen...',
    searchTitle: 'Suchergebnisse',
    producer: 'Produzent',
    region: 'Anbaugebiet',
    grape: 'Rebsorte',
    alcohol: 'Alkoholgehalt',
    format: 'Flaschengröße',
    allergens: 'Allergene',
    bottle: 'Flasche',
    glass: 'Glasweise',
    addFav: '♥ Zu den Tisch-Favoriten hinzufügen',
    addedFav: '♥ In den Tisch-Favoriten',
    favTitle: 'Ihre ausgewählten Weine',
    favEmpty: 'Noch keine Weine ausgewählt. Tippen Sie auf ♥ zum Merken.',
    favHint: 'Zeigen Sie diese Liste unserem Sommelier zur Bestellung.',
    noWines: 'Keine Weine in dieser Kategorie verfügbar.',
    groups: {
      Champagne: 'CHAMPAGNER',
      Spumanti: 'SCHAUMWEINE',
      Bollicine: 'SCHAUMWEINE',
      'Metodo Ancestrale': 'METODO ANCESTRALE',
      Bianco: 'WEISSWEINE',
      Rosato: 'ROSÉWEINE',
      Rosso: 'ROTWEINE',
      Dolce: 'SÜSSWEINE',
      Analcolici: 'ALKOHOLFREIE WEINE',
    }
  }
};

const GROUP_ORDER = ['Champagne', 'Spumanti', 'Bollicine', 'Metodo Ancestrale', 'Bianco', 'Rosato', 'Rosso', 'Dolce', 'Analcolici'];

const savedLang = localStorage.getItem('kevman_lang');
const state = {
  lang: TXT[savedLang] ? savedLang : 'it',
  history: [{ view: 'menu' }],
  search: '',
  favorites: [],
  wines: [],
  producers: [],
};

const $ = (s, r = document) => r.querySelector(s);
const t = k => (TXT[state.lang] && TXT[state.lang][k]) || TXT.it[k] || k;
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => `€ ${Number(n || 0).toFixed(2).replace('.', ',')}`;

function cur() { return state.history[state.history.length - 1]; }
function pushView(entry) { state.history.push(entry); render(); window.scrollTo(0, 0); }
function popView() {
  if (state.history.length > 1) { state.history.pop(); render(); }
  else $('#coverScreen').classList.remove('hidden');
}

function dotColor(cat) {
  if (cat === 'Rosso' || cat === 'Dolce') return '#6B1D2F';
  if (cat === 'Rosato') return '#D67B8E';
  if (cat === 'Champagne' || cat === 'Spumanti' || cat === 'Bollicine') return '#C9A227';
  return '#B8C46A';
}

function bottleSvg(wine) {
  const isRed = wine.category === 'Rosso';
  const fill = isRed ? '#3B0F1A' : (wine.category === 'Champagne' || wine.category === 'Spumanti' ? '#2E4332' : '#4C5B34');
  const foil = isRed ? '#6B1D2F' : '#C9A227';
  return `
    <svg viewBox="0 0 120 280" width="145" height="330" aria-hidden="true">
      <rect x="48" y="10" width="24" height="36" rx="4" fill="${foil}"/>
      <path d="M48 44 L48 78 C48 94 26 104 26 130 L26 254 C26 266 34 270 46 270 L74 270 C86 270 94 266 94 254 L94 130 C94 104 72 94 72 78 L72 44 Z" fill="${fill}"/>
      <rect x="33" y="138" width="54" height="80" rx="4" fill="#FAF6EE" stroke="#C9A227" stroke-width="1.5"/>
      <text x="60" y="164" text-anchor="middle" font-family="Georgia,serif" font-size="8.5" font-weight="bold" fill="#6B1D2F">${esc((wine.producer_name || 'MIRAMONTI').slice(0, 13))}</text>
      <line x1="42" y1="172" x2="78" y2="172" stroke="#C9A227" stroke-width="1"/>
      <text x="60" y="190" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#1F1B1D">${esc(wine.vintage || 's.a.')}</text>
      <text x="60" y="208" text-anchor="middle" font-family="sans-serif" font-size="7" fill="#6C6266">${esc((wine.region || '').slice(0, 14))}</text>
    </svg>`;
}

function renderWineRows(wines, byGlassMode = false) {
  if (!wines.length) return `<p style="text-align:center;color:var(--muted);padding:36px 0;">${esc(t('noWines'))}</p>`;

  const groups = {};
  for (const w of wines) {
    const key = w.category === 'Bollicine' ? 'Spumanti' : (w.category || 'Rosso');
    (groups[key] ||= []).push(w);
  }
  const ordered = GROUP_ORDER.filter(g => groups[g]?.length);
  for (const k of Object.keys(groups)) if (!ordered.includes(k)) ordered.push(k);

  return ordered.map(g => `
    <h2 class="group-heading">${esc(TXT[state.lang].groups[g] || g)}</h2>
    ${groups[g].map(w => {
      const isFav = state.favorites.some(f => f.id === w.id);
      const isBio = (w.notes || '').toUpperCase().includes('BIO');
      const pourMl = byGlassMode ? (w.category === 'Dolce' ? '60 ml' : '120 ml') : `${w.format_ml || 750} ml`;
      const displayPrice = byGlassMode ? w.glass_price : w.sell_price;
      return `
        <div class="wine-row" data-wine-id="${w.id}">
          <div class="wine-row-left">
            <div class="wine-row-title">
              <span class="glass-dot" style="background:${dotColor(w.category)}"></span>
              <span>${esc(w.name)} ${esc(w.vintage || '')}</span>
              ${isBio ? `<span class="bio-badge">BIO</span>` : ''}
            </div>
            <div class="wine-row-meta">${esc(w.producer_name || '')}${w.region ? ` · ${esc(w.region)}` : ''}, ${pourMl}</div>
            ${w.grape ? `<div class="wine-row-grape">${esc(w.grape)}</div>` : ''}
          </div>
          <div class="wine-row-right">
            <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-fav-id="${w.id}" aria-label="Favorite">♥</button>
            <div class="row-price">${money(displayPrice)}</div>
          </div>
        </div>
      `;
    }).join('')}
  `).join('');
}

function bindWineRowClicks() {
  for (const b of document.querySelectorAll('.fav-btn')) {
    b.onclick = e => {
      e.stopPropagation();
      toggleFav(Number(b.dataset.favId));
    };
  }
  for (const row of document.querySelectorAll('.wine-row')) {
    row.onclick = () => openWineDetail(state.wines.find(x => x.id === Number(row.dataset.wineId)));
  }
}

function toggleFav(wineId) {
  if (state.favorites.some(f => f.id === wineId)) {
    state.favorites = state.favorites.filter(f => f.id !== wineId);
  } else {
    const w = state.wines.find(x => x.id === wineId);
    if (w) state.favorites.push(w);
  }
  $('#favCount').textContent = state.favorites.length;
  render();
}

function openWineDetail(w) {
  if (!w) return;
  const isFav = state.favorites.some(f => f.id === w.id);
  $('#detailPhoto').innerHTML = w.image_url ? `<img src="${esc(w.image_url)}" alt="${esc(w.name)}" loading="lazy" decoding="async" />` : bottleSvg(w);
  $('#detailContent').innerHTML = `
    <button type="button" class="close-x" id="closeDetailBtn" aria-label="Close">×</button>
    <div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:var(--burgundy);font-weight:700;">${esc(w.category)} · ${esc(w.region || '')}</div>
    <h2 id="detailName" style="margin:6px 0 4px;font-size:26px;font-weight:500;">${esc(w.name)} ${esc(w.vintage || '')}</h2>
    <div style="font-size:16px;color:var(--muted);">${esc(w.producer_name || '')}</div>
    <div class="specs-grid">
      <div><div class="spec-lbl">${esc(t('producer'))}</div><div class="spec-val">${esc(w.producer_name || '-')}</div></div>
      <div><div class="spec-lbl">${esc(t('region'))}</div><div class="spec-val">${esc(w.region || '-')}</div></div>
      <div><div class="spec-lbl">${esc(t('grape'))}</div><div class="spec-val">${esc(w.grape || '-')}</div></div>
      <div><div class="spec-lbl">${esc(t('alcohol'))} / ${esc(t('format'))}</div><div class="spec-val">${esc(w.alcohol || '13.0%')} · ${w.format_ml || 750} ml</div></div>
      <div style="grid-column:span 2"><div class="spec-lbl">${esc(t('allergens'))}</div><div class="spec-val">${esc(w.allergens || 'Solfiti')}</div></div>
    </div>
    ${w.tasting_notes ? `<p style="font-size:14px;line-height:1.5;color:var(--ink);">${esc(w.tasting_notes)}</p>` : ''}
    ${w.pairings ? `<p style="font-size:13.5px;color:var(--muted);"><strong>Abbinamenti:</strong> ${esc(w.pairings)}</p>` : ''}
    <div class="price-cards">
      <div class="p-card main"><span>${esc(t('bottle'))} (${w.format_ml || 750} ml)</span><strong>${money(w.sell_price)}</strong></div>
      ${Number(w.glass_price) > 0 ? `<div class="p-card"><span>${esc(t('glass'))}</span><strong>${money(w.glass_price)}</strong></div>` : ''}
    </div>
    <button type="button" class="cta-btn" id="detailFavBtn">${isFav ? esc(t('addedFav')) : esc(t('addFav'))}</button>
  `;
  $('#closeDetailBtn').onclick = () => $('#wineDetailDialog').close();
  $('#detailFavBtn').onclick = () => { toggleFav(w.id); openWineDetail(w); };
  $('#wineDetailDialog').showModal();
}

function render() {
  document.documentElement.lang = state.lang;
  $('#coverCta').textContent = t('coverCta');
  $('#ipadSearch').placeholder = t('searchPh');
  $('#favCount').textContent = state.favorites.length;
  for (const b of document.querySelectorAll('.lang-link')) {
    b.classList.toggle('active', b.dataset.lang === state.lang);
  }

  const main = $('#ipadMain');

  // Active search overrides current view
  if (state.search.trim()) {
    const q = state.search.toLowerCase();
    const matches = state.wines.filter(w =>
      `${w.name} ${w.producer_name || ''} ${w.region || ''} ${w.grape || ''} ${w.vintage || ''}`.toLowerCase().includes(q)
    );
    $('#sectionTitle').textContent = `${t('searchTitle')} (${matches.length})`;
    main.innerHTML = renderWineRows(matches, false);
    bindWineRowClicks();
    return;
  }

  const v = cur();

  if (v.view === 'menu') {
    $('#sectionTitle').textContent = t('carta');
    main.innerHTML = `
      <ul class="menu-list">
        <li><button type="button" data-go="glass"><span>${esc(t('byGlass'))}</span><span class="menu-count">${state.wines.filter(w => Number(w.glass_price) > 0).length}</span></button></li>
        <li><button type="button" data-go="types"><span>${esc(t('byType'))}</span><span class="menu-count">›</span></button></li>
        <li><button type="button" data-go="regions"><span>${esc(t('byRegion'))}</span><span class="menu-count">›</span></button></li>
        <li><button type="button" data-go="producers"><span>${esc(t('byProducer'))}</span><span class="menu-count">${state.producers.length}</span></button></li>
        <li><button type="button" data-go="grapes"><span>${esc(t('byGrape'))}</span><span class="menu-count">›</span></button></li>
        <li><button type="button" data-go="large"><span>${esc(t('largeFormats'))}</span><span class="menu-count">${state.wines.filter(w => Number(w.format_ml) >= 1500).length}</span></button></li>
      </ul>
    `;
    for (const b of main.querySelectorAll('[data-go]')) {
      b.onclick = () => pushView({ view: b.dataset.go });
    }
    return;
  }

  if (v.view === 'glass') {
    $('#sectionTitle').textContent = t('byGlass');
    main.innerHTML = renderWineRows(state.wines.filter(w => Number(w.glass_price) > 0), true);
    bindWineRowClicks();
    return;
  }

  if (v.view === 'types') {
    $('#sectionTitle').textContent = t('byType');
    const types = ['Champagne', 'Spumanti', 'Metodo Ancestrale', 'Bianco', 'Rosato', 'Rosso', 'Dolce', 'Analcolici'];
    main.innerHTML = `
      <ul class="menu-list">
        ${types.map(tp => {
          const cnt = state.wines.filter(w => (tp === 'Spumanti' ? (w.category === 'Spumanti' || w.category === 'Bollicine') : w.category === tp)).length;
          return `<li><button type="button" data-type="${esc(tp)}"><span>${esc(TXT[state.lang].groups[tp] || tp)}</span><span class="menu-count">${cnt}</span></button></li>`;
        }).join('')}
      </ul>`;
    for (const b of main.querySelectorAll('[data-type]')) {
      b.onclick = () => pushView({ view: 'list', title: TXT[state.lang].groups[b.dataset.type] || b.dataset.type, filterType: b.dataset.type });
    }
    return;
  }

  if (v.view === 'regions') {
    $('#sectionTitle').textContent = t('byRegion');
    const regions = [...new Set(state.wines.map(w => w.region).filter(Boolean))].sort();
    main.innerHTML = `
      <ul class="menu-list">
        ${regions.map(r => `<li><button type="button" data-reg="${esc(r)}"><span>${esc(r)}</span><span class="menu-count">${state.wines.filter(w => w.region === r).length}</span></button></li>`).join('')}
      </ul>`;
    for (const b of main.querySelectorAll('[data-reg]')) {
      b.onclick = () => pushView({ view: 'list', title: b.dataset.reg, filterRegion: b.dataset.reg });
    }
    return;
  }

  if (v.view === 'producers') {
    $('#sectionTitle').textContent = t('byProducer');
    main.innerHTML = `
      <ul class="menu-list">
        ${state.producers.map(p => {
          const cnt = state.wines.filter(w => w.producer_name === p.name).length;
          return `<li><button type="button" data-prod="${esc(p.name)}"><span>${esc(p.name)}</span><span class="menu-count">${cnt || ''}</span></button></li>`;
        }).join('')}
      </ul>`;
    for (const b of main.querySelectorAll('[data-prod]')) {
      b.onclick = () => pushView({ view: 'list', title: b.dataset.prod, filterProducer: b.dataset.prod });
    }
    return;
  }

  if (v.view === 'grapes') {
    $('#sectionTitle').textContent = t('byGrape');
    const grapeSet = new Set();
    for (const w of state.wines) {
      for (const part of (w.grape || '').split(',')) {
        const clean = part.replace(/\(.*?\)/g, '').trim();
        if (clean) grapeSet.add(clean);
      }
    }
    const grapes = [...grapeSet].sort();
    main.innerHTML = `
      <ul class="menu-list">
        ${grapes.map(g => `<li><button type="button" data-grape="${esc(g)}"><span>${esc(g)}</span><span class="menu-count">›</span></button></li>`).join('')}
      </ul>`;
    for (const b of main.querySelectorAll('[data-grape]')) {
      b.onclick = () => pushView({ view: 'list', title: b.dataset.grape, filterGrape: b.dataset.grape });
    }
    return;
  }

  if (v.view === 'large') {
    $('#sectionTitle').textContent = t('largeFormats');
    main.innerHTML = renderWineRows(state.wines.filter(w => Number(w.format_ml) >= 1500), false);
    bindWineRowClicks();
    return;
  }

  if (v.view === 'list') {
    $('#sectionTitle').textContent = v.title || t('carta');
    let list = state.wines;
    if (v.filterType) list = list.filter(w => v.filterType === 'Spumanti' ? (w.category === 'Spumanti' || w.category === 'Bollicine') : w.category === v.filterType);
    if (v.filterRegion) list = list.filter(w => w.region === v.filterRegion);
    if (v.filterProducer) list = list.filter(w => w.producer_name === v.filterProducer);
    if (v.filterGrape) list = list.filter(w => (w.grape || '').toLowerCase().includes(v.filterGrape.toLowerCase()));
    main.innerHTML = renderWineRows(list, false);
    bindWineRowClicks();
  }
}

const IPAD_CACHE_KEY = 'kevman_ipad_cache_v1';
const IS_SANDBOX = new URLSearchParams(location.search).get('sandbox') === '1';

function applyMenuData(data) {
  state.wines = (data.wines || []).filter(w => w.active_on_list !== 0 && Number(w.total_stock) > 0);
  state.producers = (data.producers || []).sort((a, b) => a.name.localeCompare(b.name));
  if (IS_SANDBOX && data.company?.hotel_name) {
    document.title = `${data.company.hotel_name} — Kevman Vino`;
    document.querySelectorAll('svg text').forEach(el => { el.textContent = data.company.hotel_name.toUpperCase().slice(0, 18); });
  }
  render();
}

async function init() {
  if (IS_SANDBOX) {
    try {
      const sdb = JSON.parse(localStorage.getItem('kevman_sandbox_db_v1') || '{}');
      applyMenuData(sdb);
      return;
    } catch {}
  }

  // 1. Instant render from local cache (0ms wait on iPad)
  try {
    const cached = localStorage.getItem(IPAD_CACHE_KEY);
    if (cached) applyMenuData(JSON.parse(cached));
  } catch {}

  // 2. Fetch lightweight /api/ipad-menu in background and refresh if changed
  try {
    const data = await fetch('/api/ipad-menu').then(r => r.json());
    const raw = JSON.stringify(data);
    if (raw !== localStorage.getItem(IPAD_CACHE_KEY)) {
      try { localStorage.setItem(IPAD_CACHE_KEY, raw); } catch {}
      applyMenuData(data);
    }
  } catch {}
}

$('#coverScreen').onclick = () => $('#coverScreen').classList.add('hidden');
$('#backBtn').onclick = () => {
  if (state.search) { state.search = ''; $('#ipadSearch').value = ''; $('#searchDrawer').hidden = true; render(); return; }
  popView();
};
$('#brandHome').onclick = () => { state.search = ''; $('#ipadSearch').value = ''; state.history = [{ view: 'menu' }]; render(); };
$('#searchToggleBtn').onclick = () => {
  const d = $('#searchDrawer');
  d.hidden = !d.hidden;
  if (!d.hidden) $('#ipadSearch').focus();
};
let searchTimer;
$('#ipadSearch').oninput = e => {
  const val = e.target.value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { state.search = val; render(); }, 100);
};

for (const b of document.querySelectorAll('.lang-link')) {
  b.onclick = () => {
    state.lang = b.dataset.lang;
    localStorage.setItem('kevman_lang', state.lang);
    render();
  };
}

$('#openFavBtn').onclick = () => {
  $('#favTitle').textContent = t('favTitle');
  $('#favHint').textContent = t('favHint');
  $('#favList').innerHTML = state.favorites.length ? state.favorites.map(w => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--line);">
      <div><strong>${esc(w.name)} ${esc(w.vintage || '')}</strong><br><small style="color:var(--muted)">${esc(w.producer_name || '')} · ${money(w.sell_price)}${Number(w.glass_price) > 0 ? ` / ${esc(t('glass'))}: ${money(w.glass_price)}` : ''}</small></div>
      <button type="button" class="fav-btn active rem-fav" data-id="${w.id}">✕</button>
    </div>
  `).join('') : `<p style="color:var(--muted)">${esc(t('favEmpty'))}</p>`;
  for (const b of document.querySelectorAll('.rem-fav')) {
    b.onclick = () => { toggleFav(Number(b.dataset.id)); $('#openFavBtn').click(); };
  }
  $('#favDialog').showModal();
};
$('#closeFavBtn').onclick = () => $('#favDialog').close();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}

init();
