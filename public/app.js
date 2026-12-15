const I18N = {
  it: {
    quickPour: 'Scarico Rapido',
    secAzienda: 'AZIENDA',
    secAttivita: 'ATTIVITÀ',
    navAzienda: "Dati dell'azienda",
    navProduttori: 'Elenco produttori',
    navMagazzini: 'Magazzini',
    navInventario: 'Inventario',
    navElencoMag: 'Elenco dei magazzini',
    navMovimenti: 'Movimenti di magazzino',
    navArticoli: 'Elenco articoli',
    navStatistiche: 'Statistiche',
    navCodici: 'Codici articolo',
    navAllergeni: 'Gestione allergeni',
    navListino: 'Listino',
    navCarte: 'Carte Vini',
    navImporta: 'Importa da EnoWeb',
    // Dialogs
    dlgNewWine: 'Nuovo Articolo (Vino)',
    dlgEditWine: 'Modifica',
    dlgNewDetail: 'Nuovo dettaglio movimento',
    lblCode: 'Codice *',
    errCode: 'Inserisci un codice articolo.',
    lblWineName: 'Nome Vino / Descrizione *',
    errWineName: 'Inserisci il nome del vino.',
    lblProducer: 'Produttore',
    lblVintage: 'Annata',
    lblCategory: 'Categoria',
    lblFormat: 'Formato (ml)',
    lblRegion: 'Regione',
    lblGrape: 'Uvaggio',
    lblCost: 'Costo (€)',
    lblSell: 'Prezzo Carta (€)',
    lblGlass: 'Prezzo Calice / Mescita (€)',
    lblMinStock: 'Scorta Minima',
    lblAllergens: 'Allergeni',
    lblInitQty: 'Giacenza Iniziale (Cantina)',
    lblSelectWine: 'Seleziona Vino / Articolo *',
    lblType: 'Tipo',
    lblQty: 'Quantità *',
    btnCancel: 'Annulla',
    btnSaveItem: 'Salva Articolo',
    btnAddDetail: '+ Aggiungi dettaglio',
    // Dashboard
    titleStats: 'Statistiche & Panoramica Cantina',
    btnNewWine: '+ Nuovo Vino',
    kpiBottles: 'Bottiglie in Cantina',
    kpiLabels: 'etichette attive',
    kpiWarehouses: 'magazzini',
    kpiCostVal: 'Valore Acquisto',
    kpiCostSub: 'Valore cantina al costo',
    kpiSellVal: 'Valore Potenziale Carta',
    kpiMargin: 'Margine lordo:',
    kpiLow: 'Sotto Scorta Minima',
    kpiLowSub: 'Vini da riordinare',
    boxLowStock: 'Vini sotto scorta minima',
    noLowStock: 'Tutte le scorte sono sopra il livello minimo.',
    boxRecentMv: 'Ultimi Movimenti',
    // Movements
    mvTitlePrefix: 'Movimento n.',
    mvOf: 'del',
    btnNewMv: '+ Nuovo Movimento',
    noMv: 'Nessun movimento presente. Clicca "+ Nuovo Movimento".',
    mvHeader: 'INTESTAZIONE',
    statusConfirmed: 'Confermato (Giacenze aggiornate)',
    statusDraft: 'Bozza (Non ancora confermato)',
    statusConfirmedShort: 'Confermato',
    statusDraftShort: 'Bozza',
    causale: 'Causale',
    date: 'Data',
    warehouse: 'Magazzino',
    note: 'Note',
    btnSaveHeader: 'Salva Intestazione',
    btnConfirm: 'Conferma',
    btnConfirmed: '✓ Movimento Confermato',
    btnDelete: 'Elimina',
    tabDetails: 'Dettagli',
    tabQuickAdd: 'Articoli (Aggiunta Rapida)',
    btnNewDetail: '+ Nuovo dettaglio',
    search: 'Cerca:',
    searchPh: 'Codice o vino...',
    colLine: 'Riga',
    colType: 'Tipo',
    colCode: 'Codice',
    colDesc: 'Descrizione',
    colQty: 'Quantità',
    colActions: 'Azioni',
    colWine: 'Vino',
    colProducer: 'Produttore',
    colVintage: 'Annata',
    colCategory: 'Cat.',
    colStock: 'Giacenza',
    colMinStock: 'Scorta Min.',
    colValue: 'Valore',
    colPrice: 'Prezzo Carta',
    colStatus: 'Stato',
    colItems: 'Articoli',
    btnRemove: 'Rimuovi',
    btnEdit: 'Modifica',
    btnSave: 'Salva',
    emptyTable: 'Nessun dato presente nella tabella. Clicca "+ Nuovo dettaglio".',
    quickAddHint: 'Clicca un vino per aggiungerlo subito al movimento (Quantità: 1):',
    // Inventory & Catalog
    titleInv: 'Inventario Magazzini',
    allWarehouses: 'Tutti i magazzini',
    boxStockByWh: 'Giacenze per Magazzino',
    titleCodes: 'Codici Articolo & Barcode',
    titleItems: 'Elenco Articoli (Catalogo Vini)',
    btnNewItem: '+ Nuovo Articolo',
    labelsCount: 'Etichette',
    allCategories: 'Tutte le categorie',
    // Price list & Wine list
    titleListino: 'Listino Prezzi & Margini',
    boxListino: 'Listino Hotel (Costo vs Carta vs Calice)',
    colCost: 'Costo (€)',
    colBottlePrice: 'Prezzo Bottiglia (€)',
    colGlassPrice: 'Prezzo Calice (€)',
    colMarkup: 'Ricarico',
    titleCarte: 'Carte Vini (Stampa & Digitale)',
    hideOOS: 'Nascondi esauriti (Stock = 0)',
    btnPrint: '🖨️ Stampa / Salva PDF',
    wineListHeading: 'Carta dei Vini',
    byTheGlass: 'Calice:',
    allergensLabel: 'Allergeni:',
    // Import
    titleImport: 'Importa Dati da EnoWeb / Excel CSV',
    btnTemplate: '⬇ Scarica Template CSV',
    boxImport: 'Migrazione 1-Click da EnoWeb',
    importHint: 'Esporta Elenco articoli o Inventario da EnoWeb (CSV/Excel), oppure incolla qui sotto le righe:',
    destWh: 'Magazzino destinazione:',
    btnRunImport: 'Importa Vini in Kevman Vino',
    // CRUD
    hotelName: 'Nome Hotel / Ristorante',
    companyCode: 'Codice Azienda',
    vatNumber: 'Partita IVA',
    address: 'Indirizzo',
    btnSaveCompany: 'Salva Dati Azienda',
    btnAddProducer: '+ Aggiungi Produttore',
    btnAddWarehouse: '+ Aggiungi Magazzino',
    btnAddAllergen: '+ Aggiungi Allergene',
    colName: 'Nome',
    colRegion: 'Regione',
    colCountry: 'Paese',
    colLocation: 'Posizione',
  },
  en: {
    quickPour: 'Quick Pour Out',
    secAzienda: 'COMPANY',
    secAttivita: 'VENUE',
    navAzienda: 'Company details',
    navProduttori: 'Producers list',
    navMagazzini: 'Warehouses',
    navInventario: 'Inventory',
    navElencoMag: 'Warehouses list',
    navMovimenti: 'Stock movements',
    navArticoli: 'Wines & items',
    navStatistiche: 'Statistics',
    navCodici: 'Item codes / SKUs',
    navAllergeni: 'Allergens',
    navListino: 'Price list',
    navCarte: 'Wine lists',
    navImporta: 'Import from EnoWeb',
    // Dialogs
    dlgNewWine: 'New Wine / Item',
    dlgEditWine: 'Edit',
    dlgNewDetail: 'New movement line item',
    lblCode: 'Code / SKU *',
    errCode: 'Please enter an item code.',
    lblWineName: 'Wine Name / Description *',
    errWineName: 'Please enter the wine name.',
    lblProducer: 'Producer / Winery',
    lblVintage: 'Vintage',
    lblCategory: 'Category',
    lblFormat: 'Bottle Size (ml)',
    lblRegion: 'Region',
    lblGrape: 'Grape Variety',
    lblCost: 'Cost (€)',
    lblSell: 'Menu Bottle Price (€)',
    lblGlass: 'By-the-Glass Price (€)',
    lblMinStock: 'Minimum Stock',
    lblAllergens: 'Allergens',
    lblInitQty: 'Initial Stock (Cellar)',
    lblSelectWine: 'Select Wine / Item *',
    lblType: 'Type',
    lblQty: 'Quantity *',
    btnCancel: 'Cancel',
    btnSaveItem: 'Save Item',
    btnAddDetail: '+ Add line item',
    // Dashboard
    titleStats: 'Statistics & Cellar Overview',
    btnNewWine: '+ New Wine',
    kpiBottles: 'Total Bottles in Cellar',
    kpiLabels: 'active labels',
    kpiWarehouses: 'warehouses',
    kpiCostVal: 'Purchase Cost Value',
    kpiCostSub: 'Total cellar cost value',
    kpiSellVal: 'Potential Menu Value',
    kpiMargin: 'Gross margin:',
    kpiLow: 'Low Stock Alerts',
    kpiLowSub: 'Wines to reorder',
    boxLowStock: 'Wines Below Minimum Stock',
    noLowStock: 'All wines are above minimum stock levels.',
    boxRecentMv: 'Recent Movements',
    // Movements
    mvTitlePrefix: 'Movement #',
    mvOf: 'on',
    btnNewMv: '+ New Movement',
    noMv: 'No movements yet. Click "+ New Movement".',
    mvHeader: 'HEADER',
    statusConfirmed: 'Confirmed (Stock updated)',
    statusDraft: 'Draft (Not confirmed yet)',
    statusConfirmedShort: 'Confirmed',
    statusDraftShort: 'Draft',
    causale: 'Reason',
    date: 'Date',
    warehouse: 'Warehouse',
    note: 'Notes',
    btnSaveHeader: 'Save Header',
    btnConfirm: 'Confirm',
    btnConfirmed: '✓ Confirmed',
    btnDelete: 'Delete',
    tabDetails: 'Details',
    tabQuickAdd: 'Items (Quick Add)',
    btnNewDetail: '+ New line item',
    search: 'Search:',
    searchPh: 'Code or wine...',
    colLine: 'Line',
    colType: 'Type',
    colCode: 'Code',
    colDesc: 'Description',
    colQty: 'Quantity',
    colActions: 'Actions',
    colWine: 'Wine',
    colProducer: 'Producer',
    colVintage: 'Vintage',
    colCategory: 'Cat.',
    colStock: 'Stock',
    colMinStock: 'Min. Stock',
    colValue: 'Value',
    colPrice: 'Menu Price',
    colStatus: 'Status',
    colItems: 'Items',
    btnRemove: 'Remove',
    btnEdit: 'Edit',
    btnSave: 'Save',
    emptyTable: 'No items in this movement yet. Click "+ New line item".',
    quickAddHint: 'Click a wine to add it immediately to this movement (Qty: 1):',
    // Inventory & Catalog
    titleInv: 'Warehouse Inventory',
    allWarehouses: 'All warehouses',
    boxStockByWh: 'Stock by Warehouse',
    titleCodes: 'Item Codes & Barcodes',
    titleItems: 'Wine Catalog (Items)',
    btnNewItem: '+ New Wine',
    labelsCount: 'Labels',
    allCategories: 'All categories',
    // Price list & Wine list
    titleListino: 'Price List & Margins',
    boxListino: 'Hotel Price List (Cost vs Bottle vs Glass)',
    colCost: 'Cost (€)',
    colBottlePrice: 'Bottle Price (€)',
    colGlassPrice: 'Glass Price (€)',
    colMarkup: 'Markup',
    titleCarte: 'Wine Lists (Print & Digital)',
    hideOOS: 'Hide out-of-stock (Stock = 0)',
    btnPrint: '🖨️ Print / Save PDF',
    wineListHeading: 'Wine List',
    byTheGlass: 'Glass:',
    allergensLabel: 'Allergens:',
    // Import
    titleImport: 'Import Data from EnoWeb / Excel CSV',
    btnTemplate: '⬇ Download CSV Template',
    boxImport: '1-Click Migration from EnoWeb',
    importHint: 'Export Items or Inventory from EnoWeb (CSV/Excel), or paste rows below:',
    destWh: 'Destination warehouse:',
    btnRunImport: 'Import Wines into Kevman Vino',
    // CRUD
    hotelName: 'Hotel / Restaurant Name',
    companyCode: 'Company Code',
    vatNumber: 'VAT Number',
    address: 'Address',
    btnSaveCompany: 'Save Company Details',
    btnAddProducer: '+ Add Producer',
    btnAddWarehouse: '+ Add Warehouse',
    btnAddAllergen: '+ Add Allergen',
    colName: 'Name',
    colRegion: 'Region',
    colCountry: 'Country',
    colLocation: 'Location',
  },
  de: {
    quickPour: 'Schnell-Ausschank',
    secAzienda: 'UNTERNEHMEN',
    secAttivita: 'BETRIEB',
    navAzienda: 'Firmendaten',
    navProduttori: 'Produzentenliste',
    navMagazzini: 'Lager / Keller',
    navInventario: 'Inventar',
    navElencoMag: 'Lagerliste',
    navMovimenti: 'Lagerbewegungen',
    navArticoli: 'Artikelliste (Weine)',
    navStatistiche: 'Statistiken',
    navCodici: 'Artikelcodes / EAN',
    navAllergeni: 'Allergene',
    navListino: 'Preisliste',
    navCarte: 'Weinkarten',
    navImporta: 'Import aus EnoWeb',
    // Dialogs
    dlgNewWine: 'Neuer Artikel (Wein)',
    dlgEditWine: 'Bearbeiten',
    dlgNewDetail: 'Neue Bewegungsposition',
    lblCode: 'Artikelcode *',
    errCode: 'Bitte Artikelcode eingeben.',
    lblWineName: 'Weinname / Beschreibung *',
    errWineName: 'Bitte Weinname eingeben.',
    lblProducer: 'Weingut / Produzent',
    lblVintage: 'Jahrgang',
    lblCategory: 'Kategorie',
    lblFormat: 'Flaschengröße (ml)',
    lblRegion: 'Region',
    lblGrape: 'Rebsorte',
    lblCost: 'Einkaufspreis (€)',
    lblSell: 'Kartenpreis (€)',
    lblGlass: 'Glaspreis / Ausschank (€)',
    lblMinStock: 'Mindestbestand',
    lblAllergens: 'Allergene',
    lblInitQty: 'Anfangsbestand (Keller)',
    lblSelectWine: 'Wein / Artikel wählen *',
    lblType: 'Typ',
    lblQty: 'Menge *',
    btnCancel: 'Abbrechen',
    btnSaveItem: 'Artikel speichern',
    btnAddDetail: '+ Position hinzufügen',
    // Dashboard
    titleStats: 'Statistiken & Kellerübersicht',
    btnNewWine: '+ Neuer Wein',
    kpiBottles: 'Flaschen im Keller',
    kpiLabels: 'aktive Weine',
    kpiWarehouses: 'Lagerorte',
    kpiCostVal: 'Einkaufswert',
    kpiCostSub: 'Gesamter Kellerwert (EK)',
    kpiSellVal: 'Verkaufswert (Karte)',
    kpiMargin: 'Bruttomarge:',
    kpiLow: 'Unter Mindestbestand',
    kpiLowSub: 'Weine nachbestellen',
    boxLowStock: 'Weine unter Mindestbestand',
    noLowStock: 'Alle Bestände liegen über dem Mindestbestand.',
    boxRecentMv: 'Letzte Bewegungen',
    // Movements
    mvTitlePrefix: 'Bewegung Nr.',
    mvOf: 'vom',
    btnNewMv: '+ Neue Bewegung',
    noMv: 'Keine Bewegungen vorhanden. Klicke "+ Neue Bewegung".',
    mvHeader: 'KOPFDATEN',
    statusConfirmed: 'Bestätigt (Bestand aktualisiert)',
    statusDraft: 'Entwurf (Noch nicht bestätigt)',
    statusConfirmedShort: 'Bestätigt',
    statusDraftShort: 'Entwurf',
    causale: 'Grund / Vorgang',
    date: 'Datum',
    warehouse: 'Lager',
    note: 'Notizen',
    btnSaveHeader: 'Kopfdaten speichern',
    btnConfirm: 'Bestätigen',
    btnConfirmed: '✓ Bestätigt',
    btnDelete: 'Löschen',
    tabDetails: 'Positionen',
    tabQuickAdd: 'Artikel (Schnellauswahl)',
    btnNewDetail: '+ Neue Position',
    search: 'Suche:',
    searchPh: 'Code oder Wein...',
    colLine: 'Pos.',
    colType: 'Typ',
    colCode: 'Code',
    colDesc: 'Beschreibung',
    colQty: 'Menge',
    colActions: 'Aktionen',
    colWine: 'Wein',
    colProducer: 'Produzent',
    colVintage: 'Jahrgang',
    colCategory: 'Kat.',
    colStock: 'Bestand',
    colMinStock: 'Min.',
    colValue: 'Wert',
    colPrice: 'Kartenpreis',
    colStatus: 'Status',
    colItems: 'Artikel',
    btnRemove: 'Entfernen',
    btnEdit: 'Bearbeiten',
    btnSave: 'Speichern',
    emptyTable: 'Keine Positionen vorhanden. Klicke "+ Neue Position".',
    quickAddHint: 'Wein anklicken, um ihn direkt hinzuzufügen (Menge: 1):',
    // Inventory & Catalog
    titleInv: 'Lagerinventar',
    allWarehouses: 'Alle Lagerorte',
    boxStockByWh: 'Bestände nach Lagerort',
    titleCodes: 'Artikelcodes & Barcodes',
    titleItems: 'Weinkatalog (Artikelliste)',
    btnNewItem: '+ Neuer Artikel',
    labelsCount: 'Weine',
    allCategories: 'Alle Kategorien',
    // Price list & Wine list
    titleListino: 'Preisliste & Margen',
    boxListino: 'Hotel-Preisliste (EK vs. Flasche vs. Glas)',
    colCost: 'Einkauf (€)',
    colBottlePrice: 'Flaschenpreis (€)',
    colGlassPrice: 'Glaspreis (€)',
    colMarkup: 'Aufschlag',
    titleCarte: 'Weinkarten (Druck & Digital)',
    hideOOS: 'Ausverkaufte ausblenden (Bestand = 0)',
    btnPrint: '🖨️ Drucken / PDF speichern',
    wineListHeading: 'Weinkarte',
    byTheGlass: 'Glas:',
    allergensLabel: 'Allergene:',
    // Import
    titleImport: 'Daten aus EnoWeb / Excel CSV importieren',
    btnTemplate: '⬇ CSV-Vorlage herunterladen',
    boxImport: '1-Klick-Migration aus EnoWeb',
    importHint: 'Exportiere die Artikelliste oder das Inventar aus EnoWeb (CSV/Excel) oder füge die Zeilen hier ein:',
    destWh: 'Ziellager:',
    btnRunImport: 'Weine in Kevman Vino importieren',
    // CRUD
    hotelName: 'Hotel- / Restaurantname',
    companyCode: 'Firmencode',
    vatNumber: 'USt-IdNr.',
    address: 'Adresse',
    btnSaveCompany: 'Firmendaten speichern',
    btnAddProducer: '+ Produzent hinzufügen',
    btnAddWarehouse: '+ Lager hinzufügen',
    btnAddAllergen: '+ Allergen hinzufügen',
    colName: 'Name',
    colRegion: 'Region',
    colCountry: 'Land',
    colLocation: 'Standort',
  }
};

const savedLang = localStorage.getItem('kevman_lang');
const state = {
  lang: I18N[savedLang] ? savedLang : 'it',
  route: 'movimenti',
  selectedMovementId: null,
  movementTab: 'dettagli',
  search: '',
  warehouseFilter: 'all',
  categoryFilter: 'all',
  hideOutOfStock: true,
  data: null,
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const t = key => (I18N[state.lang] && I18N[state.lang][key]) || I18N.it[key] || key;

function esc(val) {
  return String(val ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function money(n) {
  return `€ ${Number(n || 0).toFixed(2)}`;
}

async function api(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

function flash(msg) {
  const el = $('#flashBanner');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(flash._t);
  flash._t = setTimeout(() => { el.hidden = true; }, 4000);
}

const ADMIN_CACHE_KEY = 'kevman_admin_cache_v1';

function applyBootstrap(data) {
  state.data = data;
  if (!state.selectedMovementId && state.data.movements.length) {
    state.selectedMovementId = state.data.movements[0].id;
  }
  updateBadges();
  render();
}

async function loadData(isInitial = false) {
  if (isInitial) {
    try {
      const cached = localStorage.getItem(ADMIN_CACHE_KEY);
      if (cached) applyBootstrap(JSON.parse(cached));
    } catch {}
  }
  const fresh = await api('/api/bootstrap');
  try { localStorage.setItem(ADMIN_CACHE_KEY, JSON.stringify(fresh)); } catch {}
  applyBootstrap(fresh);
}

function updateBadges() {
  const low = state.data.wines.filter(w => Number(w.total_stock) <= Number(w.min_stock)).length;
  $('#lowStockCount').textContent = low;
  $('#producerDatalist').innerHTML = state.data.producers.map(p => `<option value="${esc(p.name)}">`).join('');
}

function applyLang() {
  document.documentElement.lang = state.lang;
  $('#langSelect').value = state.lang;
  for (const el of $$('[data-i18n]')) {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  }
}

function setRoute(route) {
  state.route = route;
  state.search = '';
  for (const el of $$('.nav-item, .nav-subitem')) {
    el.classList.toggle('active', el.dataset.route === route);
  }
  render();
}

// --- Views ---
function renderDashboard() {
  const { wines, inventory, movements, warehouses } = state.data;
  const totalBottles = inventory.reduce((s, r) => s + Number(r.quantity), 0);
  const costVal = inventory.reduce((s, r) => s + Number(r.quantity) * Number(r.cost_price), 0);
  const sellVal = inventory.reduce((s, r) => s + Number(r.quantity) * Number(r.sell_price), 0);
  const lowWines = wines.filter(w => Number(w.total_stock) <= Number(w.min_stock));

  $('#pageTitle').textContent = t('titleStats');
  $('#breadcrumb').textContent = `Home > ${t('navStatistiche')}`;
  $('#pageActions').innerHTML = `<button type="button" class="btn btn-wine" id="dashNewWine">${esc(t('btnNewWine'))}</button>`;
  $('#dashNewWine').onclick = () => openWineModal();

  $('#viewRoot').innerHTML = `
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">${esc(t('kpiBottles'))}</div>
        <div class="kpi-value">${totalBottles}</div>
        <div class="kpi-sub">${wines.length} ${esc(t('kpiLabels'))} • ${warehouses.length} ${esc(t('kpiWarehouses'))}</div>
      </div>
      <div class="kpi-card gold">
        <div class="kpi-label">${esc(t('kpiCostVal'))}</div>
        <div class="kpi-value">${money(costVal)}</div>
        <div class="kpi-sub">${esc(t('kpiCostSub'))}</div>
      </div>
      <div class="kpi-card green">
        <div class="kpi-label">${esc(t('kpiSellVal'))}</div>
        <div class="kpi-value">${money(sellVal)}</div>
        <div class="kpi-sub">${esc(t('kpiMargin'))} ${money(sellVal - costVal)}</div>
      </div>
      <div class="kpi-card blue">
        <div class="kpi-label">${esc(t('kpiLow'))}</div>
        <div class="kpi-value">${lowWines.length}</div>
        <div class="kpi-sub">${esc(t('kpiLowSub'))}</div>
      </div>
    </div>

    <div class="box">
      <div class="box-header"><h2 class="box-title">${esc(t('boxLowStock'))}</h2></div>
      <div class="box-body">
        <div class="table-wrapper" tabindex="0" role="region" aria-label="${esc(t('boxLowStock'))}">
          <table class="data-table">
            <thead><tr><th>${esc(t('colCode'))}</th><th>${esc(t('colWine'))}</th><th>${esc(t('colProducer'))}</th><th>${esc(t('colStock'))}</th><th>${esc(t('colMinStock'))}</th></tr></thead>
            <tbody>
              ${lowWines.length ? lowWines.map(w => `
                <tr>
                  <td data-label="${esc(t('colCode'))}"><strong>${esc(w.code)}</strong></td>
                  <td data-label="${esc(t('colWine'))}">${esc(w.name)} ${esc(w.vintage)}</td>
                  <td data-label="${esc(t('colProducer'))}">${esc(w.producer_name || '-')}</td>
                  <td data-label="${esc(t('colStock'))}"><span class="pill pill-red">${w.total_stock}</span></td>
                  <td data-label="${esc(t('colMinStock'))}">${w.min_stock}</td>
                </tr>`).join('') : `<tr><td colspan="5">${esc(t('noLowStock'))}</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="box">
      <div class="box-header"><h2 class="box-title">${esc(t('boxRecentMv'))}</h2></div>
      <div class="box-body">
        <div class="table-wrapper" tabindex="0" role="region" aria-label="${esc(t('boxRecentMv'))}">
          <table class="data-table">
            <thead><tr><th>N.</th><th>${esc(t('date'))}</th><th>${esc(t('causale'))}</th><th>${esc(t('warehouse'))}</th><th>${esc(t('colStatus'))}</th><th>${esc(t('colItems'))}</th></tr></thead>
            <tbody>
              ${movements.slice(0, 8).map(m => `
                <tr>
                  <td data-label="N."><button type="button" class="btn btn-sm btn-secondary open-mv" data-id="${m.id}">#${m.number}</button></td>
                  <td data-label="${esc(t('date'))}">${esc(m.date)}</td>
                  <td data-label="${esc(t('causale'))}">${esc(m.causale)}</td>
                  <td data-label="${esc(t('warehouse'))}">${esc(m.warehouse_name)}</td>
                  <td data-label="${esc(t('colStatus'))}"><span class="pill ${m.status === 'confirmed' ? 'pill-green' : 'pill-amber'}">${m.status === 'confirmed' ? esc(t('statusConfirmedShort')) : esc(t('statusDraftShort'))}</span></td>
                  <td data-label="${esc(t('colItems'))}">${m.items_count} (${m.total_qty} bt)</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
  for (const b of $$('.open-mv')) {
    b.onclick = () => { state.selectedMovementId = Number(b.dataset.id); setRoute('movimenti'); };
  }
}

function renderMovimenti() {
  const { movements, warehouses, wines } = state.data;
  const mv = movements.find(m => m.id === state.selectedMovementId) || movements[0];

  $('#pageTitle').textContent = mv
    ? `${t('mvTitlePrefix')} ${mv.number} ${t('mvOf')} ${mv.date.split('-').reverse().join('/')}`
    : t('navMovimenti');
  $('#breadcrumb').textContent = `Home > ${t('navMagazzini')} > ${t('navMovimenti')}${mv ? ` > #${mv.number}` : ''}`;
  $('#pageActions').innerHTML = `
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <select id="mvSwitcher" aria-label="Select movement">
        ${movements.map(m => `<option value="${m.id}" ${mv && m.id === mv.id ? 'selected' : ''}>#${m.number} — ${esc(m.causale)} (${m.date})</option>`).join('')}
      </select>
      <button type="button" class="btn btn-wine" id="newMovementBtn">${esc(t('btnNewMv'))}</button>
    </div>
  `;

  $('#mvSwitcher').onchange = e => { state.selectedMovementId = Number(e.target.value); render(); };
  $('#newMovementBtn').onclick = async () => {
    const whId = warehouses[0]?.id;
    const res = await api('/api/movements', {
      method: 'POST',
      body: JSON.stringify({ causale: 'scarico mescita', warehouse_id: whId, date: new Date().toISOString().slice(0, 10), note: '' })
    });
    state.selectedMovementId = res.id;
    await loadData();
    flash(`#${res.number} — ${t('statusDraftShort')}`);
  };

  if (!mv) {
    $('#viewRoot').innerHTML = `<div class="box"><div class="box-body">${esc(t('noMv'))}</div></div>`;
    return;
  }

  const filteredItems = mv.items.filter(it =>
    !state.search || it.code.toLowerCase().includes(state.search) || it.description.toLowerCase().includes(state.search)
  );

  $('#viewRoot').innerHTML = `
    <div class="box">
      <div class="box-header">
        <h2 class="box-title">${esc(t('mvHeader'))}</h2>
        <span class="pill ${mv.status === 'confirmed' ? 'pill-green' : 'pill-amber'}">
          ${mv.status === 'confirmed' ? esc(t('statusConfirmed')) : esc(t('statusDraft'))}
        </span>
      </div>
      <div class="box-body">
        <form id="mvHeaderForm" class="form-grid">
          <div class="field">
            <label for="mvCausale">${esc(t('causale'))}</label>
            <select id="mvCausale" name="causale">
              ${['scarico mescita', 'scarico tavolo', 'carico fornitore', 'trasferimento', 'rettifica inventario', 'rottura / omaggio']
                .map(c => `<option value="${c}" ${mv.causale === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="mvData">${esc(t('date'))}</label>
            <input id="mvData" name="date" type="date" value="${esc(mv.date)}" />
          </div>
          <div class="field">
            <label for="mvMag">${esc(t('warehouse'))}</label>
            <select id="mvMag" name="warehouse_id">
              ${warehouses.map(w => `<option value="${w.id}" ${w.id === mv.warehouse_id ? 'selected' : ''}>${esc(w.name)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="mvNote">${esc(t('note'))}</label>
            <input id="mvNote" name="note" value="${esc(mv.note)}" />
          </div>
          <div class="field span-2" style="flex-direction:row;justify-content:center;gap:10px;margin-top:6px;">
            <button type="submit" class="btn btn-secondary">${esc(t('btnSaveHeader'))}</button>
            <button type="button" class="btn btn-success" id="confirmMvBtn">
              ${mv.status === 'confirmed' ? esc(t('btnConfirmed')) : esc(t('btnConfirm'))}
            </button>
            <button type="button" class="btn btn-danger btn-sm" id="deleteMvBtn">${esc(t('btnDelete'))}</button>
          </div>
        </form>
      </div>
    </div>

    <div class="box">
      <div class="tabs">
        <button type="button" class="tab-btn ${state.movementTab === 'dettagli' ? 'active' : ''}" data-tab="dettagli">${esc(t('tabDetails'))}</button>
        <button type="button" class="tab-btn ${state.movementTab === 'articoli' ? 'active' : ''}" data-tab="articoli">${esc(t('tabQuickAdd'))}</button>
      </div>
      <div class="box-body">
        ${state.movementTab === 'dettagli' ? `
          <div class="table-toolbar">
            <button type="button" class="btn btn-primary" id="openDetailModalBtn">${esc(t('btnNewDetail'))}</button>
            <div>
              <label>${esc(t('search'))} <input type="search" id="mvSearch" value="${esc(state.search)}" placeholder="${esc(t('searchPh'))}" /></label>
            </div>
          </div>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="${esc(t('tabDetails'))}">
            <table class="data-table">
              <thead>
                <tr><th>${esc(t('colLine'))}</th><th>${esc(t('colType'))}</th><th>${esc(t('colCode'))}</th><th>${esc(t('colDesc'))}</th><th>${esc(t('colQty'))}</th><th>${esc(t('colActions'))}</th></tr>
              </thead>
              <tbody>
                ${filteredItems.length ? filteredItems.map(it => `
                  <tr>
                    <td data-label="${esc(t('colLine'))}">${it.line_no}</td>
                    <td data-label="${esc(t('colType'))}">${esc(it.item_type)}</td>
                    <td data-label="${esc(t('colCode'))}"><strong>${esc(it.code)}</strong></td>
                    <td data-label="${esc(t('colDesc'))}">${esc(it.description)}</td>
                    <td data-label="${esc(t('colQty'))}"><strong>${it.quantity}</strong></td>
                    <td data-label="${esc(t('colActions'))}"><button type="button" class="btn btn-danger btn-sm del-item" data-item-id="${it.id}">${esc(t('btnRemove'))}</button></td>
                  </tr>`).join('') : `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:20px;">${esc(t('emptyTable'))}</td></tr>`}
              </tbody>
            </table>
          </div>
        ` : `
          <p style="margin-top:0;color:var(--text-muted);">${esc(t('quickAddHint'))}</p>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="${esc(t('tabQuickAdd'))}">
            <table class="data-table">
              <thead><tr><th>${esc(t('colCode'))}</th><th>${esc(t('colWine'))}</th><th>${esc(t('colCategory'))}</th><th>${esc(t('colStock'))}</th><th>+</th></tr></thead>
              <tbody>
                ${wines.map(w => `
                  <tr>
                    <td data-label="${esc(t('colCode'))}">${esc(w.code)}</td>
                    <td data-label="${esc(t('colWine'))}">${esc(w.name)} (${esc(w.vintage || 'NV')})</td>
                    <td data-label="${esc(t('colCategory'))}">${esc(w.category)}</td>
                    <td data-label="${esc(t('colStock'))}">${w.total_stock}</td>
                    <td data-label="+"><button type="button" class="btn btn-primary btn-sm quick-add-item" data-wine-id="${w.id}">+1</button></td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    </div>
  `;

  $('#mvHeaderForm').onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    await api(`/api/movements/${mv.id}`, { method: 'PUT', body: JSON.stringify(Object.fromEntries(fd)) });
    await loadData();
    flash('OK');
  };

  $('#confirmMvBtn').onclick = async () => {
    await api(`/api/movements/${mv.id}/confirm`, { method: 'POST' });
    await loadData();
    flash(`#${mv.number} — ${t('statusConfirmed')}`);
  };

  $('#deleteMvBtn').onclick = async () => {
    await api(`/api/movements/${mv.id}`, { method: 'DELETE' });
    state.selectedMovementId = null;
    await loadData();
  };

  for (const tBtn of $$('.tab-btn')) {
    tBtn.onclick = () => { state.movementTab = tBtn.dataset.tab; render(); };
  }

  const openBtn = $('#openDetailModalBtn');
  if (openBtn) {
    openBtn.onclick = () => {
      $('#dWine').innerHTML = wines.map(w =>
        `<option value="${w.id}">${esc(w.code)} — ${esc(w.name)} (${esc(w.vintage || 'NV')}) [${w.total_stock}]</option>`
      ).join('');
      $('#detailDialog').showModal();
    };
  }

  const mvSearch = $('#mvSearch');
  if (mvSearch) {
    mvSearch.oninput = e => { state.search = e.target.value.toLowerCase(); render(); $('#mvSearch')?.focus(); };
  }

  for (const b of $$('.del-item')) {
    b.onclick = async () => {
      await api(`/api/movements/${mv.id}/items/${b.dataset.itemId}`, { method: 'DELETE' });
      await loadData();
    };
  }

  for (const b of $$('.quick-add-item')) {
    b.onclick = async () => {
      await api(`/api/movements/${mv.id}/items`, { method: 'POST', body: JSON.stringify({ wine_id: Number(b.dataset.wineId), quantity: 1 }) });
      await loadData();
    };
  }
}

function renderInventario() {
  const { inventory, warehouses } = state.data;
  $('#pageTitle').textContent = t('titleInv');
  $('#breadcrumb').textContent = `Home > ${t('navMagazzini')} > ${t('navInventario')}`;
  $('#pageActions').innerHTML = `
    <select id="whFilter">
      <option value="all">${esc(t('allWarehouses'))}</option>
      ${warehouses.map(w => `<option value="${w.id}" ${String(w.id) === String(state.warehouseFilter) ? 'selected' : ''}>${esc(w.name)}</option>`).join('')}
    </select>
  `;
  $('#whFilter').onchange = e => { state.warehouseFilter = e.target.value; render(); };

  const rows = inventory.filter(r =>
    (state.warehouseFilter === 'all' || String(r.warehouse_id) === String(state.warehouseFilter)) &&
    (!state.search || r.wine_name.toLowerCase().includes(state.search) || r.code.toLowerCase().includes(state.search) || (r.rack_number || '').toLowerCase().includes(state.search))
  );

  $('#viewRoot').innerHTML = `
    <div class="box">
      <div class="box-header">
        <h2 class="box-title">${esc(t('boxStockByWh'))}</h2>
        <input type="search" id="invSearch" value="${esc(state.search)}" placeholder="${esc(t('searchPh'))}" />
      </div>
      <div class="box-body">
        <div class="table-wrapper" tabindex="0" role="region" aria-label="${esc(t('navInventario'))}">
          <table class="data-table">
            <thead><tr><th>${esc(t('warehouse'))}</th><th>${esc(t('colCode'))}</th><th>Rack #</th><th>${esc(t('colWine'))}</th><th>${esc(t('colProducer'))}</th><th>${esc(t('colVintage'))}</th><th>${esc(t('colQty'))}</th><th>${esc(t('colValue'))}</th><th>${esc(t('colActions'))}</th></tr></thead>
            <tbody>
              ${rows.map(r => `
                <tr>
                  <td data-label="${esc(t('warehouse'))}"><span class="pill pill-wine">${esc(r.warehouse_name)}</span></td>
                  <td data-label="${esc(t('colCode'))}">${esc(r.code)}</td>
                  <td data-label="Rack #"><span class="pill">${esc(r.rack_number || '-')}</span></td>
                  <td data-label="${esc(t('colWine'))}"><strong>${esc(r.wine_name)}</strong></td>
                  <td data-label="${esc(t('colProducer'))}">${esc(r.producer_name || '-')}</td>
                  <td data-label="${esc(t('colVintage'))}">${esc(r.vintage || 'NV')}</td>
                  <td data-label="${esc(t('colQty'))}"><span class="pill ${r.quantity <= r.min_stock ? 'pill-red' : 'pill-green'}">${r.quantity}</span></td>
                  <td data-label="${esc(t('colValue'))}">${money(r.quantity * r.cost_price)}</td>
                  <td data-label="${esc(t('colActions'))}">
                    <button type="button" class="btn btn-sm btn-secondary adj-btn" data-wh="${r.warehouse_id}" data-w="${r.wine_id}" data-d="-1">-1</button>
                    <button type="button" class="btn btn-sm btn-primary adj-btn" data-wh="${r.warehouse_id}" data-w="${r.wine_id}" data-d="1">+1</button>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
  let invSearchTimer;
  $('#invSearch').oninput = e => {
    const val = e.target.value.toLowerCase();
    clearTimeout(invSearchTimer);
    invSearchTimer = setTimeout(() => { state.search = val; render(); const el = $('#invSearch'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 120);
  };
  for (const b of $$('.adj-btn')) {
    b.onclick = async () => {
      const whId = Number(b.dataset.wh);
      const wineId = Number(b.dataset.w);
      const delta = Number(b.dataset.d);
      // Optimistic UI update for instant cellar tapping
      const row = state.data.inventory.find(x => x.warehouse_id === whId && x.wine_id === wineId);
      if (row) row.quantity = Math.max(0, Number(row.quantity) + delta);
      const wine = state.data.wines.find(x => x.id === wineId);
      if (wine) wine.total_stock = Math.max(0, Number(wine.total_stock) + delta);
      updateBadges();
      render();
      try {
        await api('/api/inventory/adjust', { method: 'POST', body: JSON.stringify({ warehouse_id: whId, wine_id: wineId, delta }) });
        localStorage.setItem(ADMIN_CACHE_KEY, JSON.stringify(state.data));
      } catch {
        await loadData();
      }
    };
  }
}

function renderArticoli(showCodesOnly = false) {
  const { wines } = state.data;
  $('#pageTitle').textContent = showCodesOnly ? t('titleCodes') : t('titleItems');
  $('#breadcrumb').textContent = `Home > ${t('navMagazzini')} > ${showCodesOnly ? t('navCodici') : t('navArticoli')}`;
  $('#pageActions').innerHTML = `<button type="button" class="btn btn-wine" id="addWineBtn">${esc(t('btnNewItem'))}</button>`;
  $('#addWineBtn').onclick = () => openWineModal();

  const rows = wines.filter(w =>
    (!state.search || w.name.toLowerCase().includes(state.search) || w.code.toLowerCase().includes(state.search) || (w.barcode || '').includes(state.search) || (w.rack_number || '').toLowerCase().includes(state.search)) &&
    (state.categoryFilter === 'all' || w.category === state.categoryFilter)
  );

  $('#viewRoot').innerHTML = `
    <div class="box">
      <div class="box-header">
        <h2 class="box-title">${rows.length} ${esc(t('labelsCount'))}</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <select id="catFilter">
            <option value="all">${esc(t('allCategories'))}</option>
            ${['Rosso', 'Bianco', 'Bollicine', 'Rosato', 'Dolce', 'Distillati'].map(c => `<option value="${c}" ${state.categoryFilter === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
          <input type="search" id="artSearch" value="${esc(state.search)}" placeholder="${esc(t('searchPh'))}" />
        </div>
      </div>
      <div class="box-body">
        <div class="table-wrapper" tabindex="0" role="region" aria-label="${esc(t('navArticoli'))}">
          <table class="data-table">
            <thead>
              <tr><th>${esc(t('colCode'))}</th><th>Rack #</th><th>Barcode</th><th>${esc(t('colWine'))}</th><th>${esc(t('colProducer'))}</th><th>${esc(t('colVintage'))}</th><th>${esc(t('colCategory'))}</th><th>${esc(t('colStock'))}</th><th>${esc(t('colPrice'))}</th><th>${esc(t('colActions'))}</th></tr>
            </thead>
            <tbody>
              ${rows.map(w => `
                <tr>
                  <td data-label="${esc(t('colCode'))}"><strong>${esc(w.code)}</strong></td>
                  <td data-label="Rack #"><span class="pill">${esc(w.rack_number || '-')}</span></td>
                  <td data-label="Barcode">${esc(w.barcode || '-')}</td>
                  <td data-label="${esc(t('colWine'))}"><strong>${esc(w.name)}</strong><br><small style="color:var(--text-muted)">${esc(w.region)} ${w.grape ? '• ' + esc(w.grape) : ''}</small></td>
                  <td data-label="${esc(t('colProducer'))}">${esc(w.producer_name || '-')}</td>
                  <td data-label="${esc(t('colVintage'))}">${esc(w.vintage || 'NV')}</td>
                  <td data-label="${esc(t('colCategory'))}"><span class="pill pill-wine">${esc(w.category)}</span></td>
                  <td data-label="${esc(t('colStock'))}"><span class="pill ${w.total_stock <= w.min_stock ? 'pill-red' : 'pill-green'}">${w.total_stock}</span></td>
                  <td data-label="${esc(t('colPrice'))}">${money(w.sell_price)}</td>
                  <td data-label="${esc(t('colActions'))}">
                    <button type="button" class="btn btn-sm btn-secondary edit-wine" data-id="${w.id}">${esc(t('btnEdit'))}</button>
                    <button type="button" class="btn btn-sm btn-danger del-wine" data-id="${w.id}">${esc(t('btnDelete'))}</button>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
  $('#catFilter').onchange = e => { state.categoryFilter = e.target.value; render(); };
  $('#artSearch').oninput = e => { state.search = e.target.value.toLowerCase(); render(); $('#artSearch')?.focus(); };
  for (const b of $$('.edit-wine')) b.onclick = () => openWineModal(wines.find(x => x.id === Number(b.dataset.id)));
  for (const b of $$('.del-wine')) {
    b.onclick = async () => { await api(`/api/wines/${b.dataset.id}`, { method: 'DELETE' }); await loadData(); };
  }
}

function renderListino() {
  const { wines } = state.data;
  $('#pageTitle').textContent = t('titleListino');
  $('#breadcrumb').textContent = `Home > ${t('secAttivita')} > ${t('navListino')}`;
  $('#pageActions').innerHTML = '';

  $('#viewRoot').innerHTML = `
    <div class="box">
      <div class="box-header"><h2 class="box-title">${esc(t('boxListino'))}</h2></div>
      <div class="box-body">
        <div class="table-wrapper" tabindex="0" role="region" aria-label="${esc(t('navListino'))}">
          <table class="data-table">
            <thead><tr><th>${esc(t('colWine'))}</th><th>${esc(t('colCost'))}</th><th>${esc(t('colBottlePrice'))}</th><th>${esc(t('colGlassPrice'))}</th><th>${esc(t('colMarkup'))}</th><th>${esc(t('btnSave'))}</th></tr></thead>
            <tbody>
              ${wines.map(w => {
                const margin = w.cost_price > 0 ? Math.round(((w.sell_price - w.cost_price) / w.cost_price) * 100) : 0;
                return `
                  <tr>
                    <td data-label="${esc(t('colWine'))}"><strong>${esc(w.name)}</strong> (${esc(w.vintage || 'NV')})</td>
                    <td data-label="${esc(t('colCost'))}"><input type="number" step="0.5" class="p-cost" data-id="${w.id}" value="${w.cost_price}" style="width:90px" /></td>
                    <td data-label="${esc(t('colBottlePrice'))}"><input type="number" step="0.5" class="p-sell" data-id="${w.id}" value="${w.sell_price}" style="width:90px" /></td>
                    <td data-label="${esc(t('colGlassPrice'))}"><input type="number" step="0.5" class="p-glass" data-id="${w.id}" value="${w.glass_price}" style="width:90px" /></td>
                    <td data-label="${esc(t('colMarkup'))}"><span class="pill pill-green">+${margin}%</span></td>
                    <td data-label="${esc(t('btnSave'))}"><button type="button" class="btn btn-sm btn-success save-price" data-id="${w.id}">${esc(t('btnSave'))}</button></td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  for (const b of $$('.save-price')) {
    b.onclick = async () => {
      const id = Number(b.dataset.id);
      const w = wines.find(x => x.id === id);
      const cost = Number($(`.p-cost[data-id="${id}"]`).value);
      const sell = Number($(`.p-sell[data-id="${id}"]`).value);
      const glass = Number($(`.p-glass[data-id="${id}"]`).value);
      await api(`/api/wines/${id}`, { method: 'PUT', body: JSON.stringify({ ...w, cost_price: cost, sell_price: sell, glass_price: glass }) });
      await loadData();
      flash(`${w.name} — OK`);
    };
  }
}

function renderCarte() {
  const { wines, company } = state.data;
  $('#pageTitle').textContent = t('titleCarte');
  $('#breadcrumb').textContent = `Home > ${t('secAttivita')} > ${t('navCarte')}`;
  $('#pageActions').innerHTML = `
    <div style="display:flex;gap:10px;align-items:center;" class="no-print">
      <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
        <input type="checkbox" id="hideOOS" ${state.hideOutOfStock ? 'checked' : ''} /> ${esc(t('hideOOS'))}
      </label>
      <button type="button" class="btn btn-wine" onclick="window.print()">${esc(t('btnPrint'))}</button>
    </div>
  `;
  $('#hideOOS').onchange = e => { state.hideOutOfStock = e.target.checked; render(); };

  const listWines = wines.filter(w => w.active_on_list && (!state.hideOutOfStock || w.total_stock > 0));
  const groups = {};
  for (const w of listWines) (groups[w.category] ||= []).push(w);

  $('#viewRoot').innerHTML = `
    <div class="carta-sheet">
      <div style="text-align:center;margin-bottom:20px;">
        <h2 style="margin:0;color:var(--brand-primary);font-size:26px;letter-spacing:1px;">${esc(company.hotel_name)} — ${esc(t('wineListHeading'))}</h2>
        <div style="color:var(--text-muted);font-size:13px;">Powered by Kevman Vino</div>
      </div>
      ${Object.entries(groups).map(([cat, items]) => `
        <h3 class="carta-category">${esc(cat)}</h3>
        ${items.map(w => `
          <div class="carta-row">
            <div>
              <strong>${esc(w.name)}</strong> ${w.vintage ? `<span>(${esc(w.vintage)})</span>` : ''}
              <div style="font-size:12.5px;color:var(--text-muted)">
                ${esc(w.producer_name || '')} ${w.region ? `• ${esc(w.region)}` : ''} ${w.grape ? `• ${esc(w.grape)}` : ''}
                ${w.allergens ? `• <em>${esc(t('allergensLabel'))} ${esc(w.allergens)}</em>` : ''}
              </div>
            </div>
            <div class="carta-prices">
              <div>${money(w.sell_price)}</div>
              ${w.glass_price > 0 ? `<div style="font-size:12px;color:var(--text-muted);font-weight:500">${esc(t('byTheGlass'))} ${money(w.glass_price)}</div>` : ''}
            </div>
          </div>
        `).join('')}
      `).join('')}
    </div>
  `;
}

function renderSimpleCrud(type) {
  const { producers, warehouses, allergens, company } = state.data;

  if (type === 'azienda') {
    $('#pageTitle').textContent = t('navAzienda');
    $('#breadcrumb').textContent = `Home > ${t('secAzienda')} > ${t('navAzienda')}`;
    $('#pageActions').innerHTML = '';
    $('#viewRoot').innerHTML = `
      <div class="box"><div class="box-body">
        <form id="compForm" class="form-grid">
          <div class="field"><label>${esc(t('hotelName'))}</label><input name="hotel_name" value="${esc(company.hotel_name)}" required /></div>
          <div class="field"><label>${esc(t('companyCode'))}</label><input name="company_code" value="${esc(company.company_code)}" /></div>
          <div class="field"><label>${esc(t('vatNumber'))}</label><input name="vat_number" value="${esc(company.vat_number)}" /></div>
          <div class="field"><label>${esc(t('address'))}</label><input name="address" value="${esc(company.address)}" /></div>
          <div class="field span-2"><button type="submit" class="btn btn-success" style="width:fit-content;">${esc(t('btnSaveCompany'))}</button></div>
        </form>
      </div></div>`;
    $('#compForm').onsubmit = async e => {
      e.preventDefault();
      await api('/api/company', { method: 'PUT', body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
      await loadData();
      flash('OK');
    };
    return;
  }

  if (type === 'produttori') {
    $('#pageTitle').textContent = t('navProduttori');
    $('#breadcrumb').textContent = `Home > ${t('secAzienda')} > ${t('navProduttori')}`;
    $('#pageActions').innerHTML = '';
    $('#viewRoot').innerHTML = `
      <div class="box"><div class="box-body">
        <form id="addProdForm" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <input name="name" placeholder="${esc(t('colName'))} *" required />
          <input name="region" placeholder="${esc(t('colRegion'))}" />
          <input name="country" value="Italia" placeholder="${esc(t('colCountry'))}" />
          <button type="submit" class="btn btn-primary">${esc(t('btnAddProducer'))}</button>
        </form>
        <div class="table-wrapper" tabindex="0" role="region" aria-label="${esc(t('navProduttori'))}">
          <table class="data-table"><thead><tr><th>${esc(t('colName'))}</th><th>${esc(t('colRegion'))}</th><th>${esc(t('colCountry'))}</th><th>${esc(t('colActions'))}</th></tr></thead>
          <tbody>${producers.map(p => `<tr><td data-label="${esc(t('colName'))}"><strong>${esc(p.name)}</strong></td><td data-label="${esc(t('colRegion'))}">${esc(p.region)}</td><td data-label="${esc(t('colCountry'))}">${esc(p.country)}</td><td data-label="${esc(t('colActions'))}"><button type="button" class="btn btn-sm btn-danger del-p" data-id="${p.id}">${esc(t('btnDelete'))}</button></td></tr>`).join('')}</tbody></table>
        </div>
      </div></div>`;
    $('#addProdForm').onsubmit = async e => { e.preventDefault(); await api('/api/producers', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(e.target))) }); await loadData(); };
    for (const b of $$('.del-p')) b.onclick = async () => { await api(`/api/producers/${b.dataset.id}`, { method: 'DELETE' }); await loadData(); };
    return;
  }

  if (type === 'magazzini') {
    $('#pageTitle').textContent = t('navElencoMag');
    $('#breadcrumb').textContent = `Home > ${t('navMagazzini')} > ${t('navElencoMag')}`;
    $('#pageActions').innerHTML = '';
    $('#viewRoot').innerHTML = `
      <div class="box"><div class="box-body">
        <form id="addWhForm" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <input name="name" placeholder="${esc(t('colName'))} *" required />
          <input name="location" placeholder="${esc(t('colLocation'))}" />
          <button type="submit" class="btn btn-primary">${esc(t('btnAddWarehouse'))}</button>
        </form>
        <div class="table-wrapper" tabindex="0" role="region" aria-label="${esc(t('navElencoMag'))}">
          <table class="data-table"><thead><tr><th>${esc(t('colCode'))}</th><th>${esc(t('colName'))}</th><th>${esc(t('colLocation'))}</th><th>${esc(t('colActions'))}</th></tr></thead>
          <tbody>${warehouses.map(w => `<tr><td data-label="${esc(t('colCode'))}">${esc(w.code)}</td><td data-label="${esc(t('colName'))}"><strong>${esc(w.name)}</strong></td><td data-label="${esc(t('colLocation'))}">${esc(w.location)}</td><td data-label="${esc(t('colActions'))}"><button type="button" class="btn btn-sm btn-danger del-w" data-id="${w.id}">${esc(t('btnDelete'))}</button></td></tr>`).join('')}</tbody></table>
        </div>
      </div></div>`;
    $('#addWhForm').onsubmit = async e => { e.preventDefault(); await api('/api/warehouses', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(e.target))) }); await loadData(); };
    for (const b of $$('.del-w')) b.onclick = async () => { await api(`/api/warehouses/${b.dataset.id}`, { method: 'DELETE' }); await loadData(); };
    return;
  }

  if (type === 'allergeni') {
    $('#pageTitle').textContent = t('navAllergeni');
    $('#breadcrumb').textContent = `Home > ${t('secAzienda')} > ${t('navAllergeni')}`;
    $('#pageActions').innerHTML = '';
    $('#viewRoot').innerHTML = `
      <div class="box"><div class="box-body">
        <form id="addAlForm" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <input name="code" placeholder="SO2 *" required style="width:120px" />
          <input name="name_it" placeholder="Italiano *" required />
          <input name="name_en" placeholder="English / Deutsch" />
          <button type="submit" class="btn btn-primary">${esc(t('btnAddAllergen'))}</button>
        </form>
        <div class="table-wrapper" tabindex="0" role="region" aria-label="${esc(t('navAllergeni'))}">
          <table class="data-table"><thead><tr><th>${esc(t('colCode'))}</th><th>IT</th><th>EN / DE</th><th>${esc(t('colActions'))}</th></tr></thead>
          <tbody>${allergens.map(a => `<tr><td data-label="${esc(t('colCode'))}"><strong>${esc(a.code)}</strong></td><td data-label="IT">${esc(a.name_it)}</td><td data-label="EN">${esc(a.name_en)}</td><td data-label="${esc(t('colActions'))}"><button type="button" class="btn btn-sm btn-danger del-a" data-id="${a.id}">${esc(t('btnDelete'))}</button></td></tr>`).join('')}</tbody></table>
        </div>
      </div></div>`;
    $('#addAlForm').onsubmit = async e => { e.preventDefault(); await api('/api/allergens', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(e.target))) }); await loadData(); };
    for (const b of $$('.del-a')) b.onclick = async () => { await api(`/api/allergens/${b.dataset.id}`, { method: 'DELETE' }); await loadData(); };
  }
}

function renderImporta() {
  const { warehouses } = state.data;
  $('#pageTitle').textContent = t('titleImport');
  $('#breadcrumb').textContent = `Home > ${t('secAttivita')} > ${t('navImporta')}`;
  $('#pageActions').innerHTML = `<button type="button" class="btn btn-secondary" id="dlTemplateBtn">${esc(t('btnTemplate'))}</button>`;

  $('#dlTemplateBtn').onclick = () => {
    const csv = 'codice,nome,produttore,annata,categoria,regione,uvaggio,costo,prezzo,mescita,quantita\nVIN-101,Amarone della Valpolicella,Allegrini,2018,Rosso,Veneto,Corvina,45,110,22,12\n';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'kevman_vino_template.csv';
    a.click();
  };

  $('#viewRoot').innerHTML = `
    <div class="box">
      <div class="box-header"><h2 class="box-title">${esc(t('boxImport'))}</h2></div>
      <div class="box-body">
        <p style="margin-top:0;">${esc(t('importHint'))}</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px;align-items:center;">
          <label>${esc(t('destWh'))}
            <select id="impWh">${warehouses.map(w => `<option value="${w.id}">${esc(w.name)}</option>`).join('')}</select>
          </label>
          <input type="file" id="csvFile" accept=".csv,.txt,.tsv" />
        </div>
        <textarea id="csvText" rows="8" style="width:100%;font-family:monospace;" placeholder="codice,nome,produttore,annata,categoria,regione,uvaggio,costo,prezzo,mescita,quantita&#10;VIN-101,Amarone della Valpolicella,Allegrini,2018,Rosso,Veneto,Corvina,45,110,22,12"></textarea>
        <div style="margin-top:12px;">
          <button type="button" class="btn btn-success" id="runImportBtn">${esc(t('btnRunImport'))}</button>
        </div>
      </div>
    </div>
  `;

  $('#csvFile').onchange = async e => {
    const file = e.target.files[0];
    if (file) $('#csvText').value = await file.text();
  };

  $('#runImportBtn').onclick = async () => {
    const text = $('#csvText').value.trim();
    if (!text) return;
    const lines = text.split(/\r?\n/).filter(Boolean);
    const sep = lines[0].includes('\t') ? '\t' : (lines[0].includes(';') ? ';' : ',');
    const headers = lines[0].split(sep).map(h => h.trim().toLowerCase());
    const rows = lines.slice(1).map(line => {
      const cols = line.split(sep).map(c => c.trim().replace(/^"|"$/g, ''));
      const obj = {};
      headers.forEach((h, idx) => { obj[h] = cols[idx] ?? ''; });
      return obj;
    });
    const res = await api('/api/import', { method: 'POST', body: JSON.stringify({ warehouse_id: Number($('#impWh').value), rows }) });
    await loadData();
    flash(`${res.imported} imported!`);
  };
}

function render() {
  if (!state.data) return;
  applyLang();
  switch (state.route) {
    case 'dashboard': return renderDashboard();
    case 'movimenti': return renderMovimenti();
    case 'inventario': return renderInventario();
    case 'articoli': return renderArticoli(false);
    case 'codici': return renderArticoli(true);
    case 'listino': return renderListino();
    case 'carte': return renderCarte();
    case 'importa': return renderImporta();
    case 'azienda':
    case 'produttori':
    case 'magazzini':
    case 'allergeni':
      return renderSimpleCrud(state.route);
    default: return renderMovimenti();
  }
}

// --- Modals ---
function openWineModal(wine = null) {
  const form = $('#wineForm');
  form.reset();
  form.id.value = wine ? wine.id : '';
  $('#wineDialogTitle').textContent = wine ? `${t('dlgEditWine')}: ${wine.name}` : t('dlgNewWine');
  $('#wInitQtyWrap').style.display = wine ? 'none' : 'flex';
  if (wine) {
    form.code.value = wine.code;
    form.barcode.value = wine.barcode || '';
    form.name.value = wine.name;
    form.producer_name.value = wine.producer_name || '';
    form.vintage.value = wine.vintage || '';
    form.rack_number.value = wine.rack_number || '';
    form.category.value = wine.category;
    form.format_ml.value = wine.format_ml;
    form.region.value = wine.region || '';
    form.grape.value = wine.grape || '';
    form.cost_price.value = wine.cost_price;
    form.sell_price.value = wine.sell_price;
    form.glass_price.value = wine.glass_price;
    form.min_stock.value = wine.min_stock;
    form.allergens.value = wine.allergens || 'Solfiti';
    form.alcohol.value = wine.alcohol || '13.5%';
    form.image_url.value = wine.image_url || '';
    form.tasting_notes.value = wine.tasting_notes || '';
    form.pairings.value = wine.pairings || '';
  }
  $('#wineDialog').showModal();
}

$('#wineForm').onsubmit = async e => {
  e.preventDefault();
  const fd = Object.fromEntries(new FormData(e.target));
  const id = fd.id;
  delete fd.id;
  if (id) {
    const existing = state.data.wines.find(w => w.id === Number(id));
    await api(`/api/wines/${id}`, { method: 'PUT', body: JSON.stringify({ ...existing, ...fd }) });
  } else {
    fd.warehouse_id = state.data.warehouses[0]?.id;
    await api('/api/wines', { method: 'POST', body: JSON.stringify(fd) });
  }
  $('#wineDialog').close();
  await loadData();
};

$('#detailForm').onsubmit = async e => {
  e.preventDefault();
  const fd = Object.fromEntries(new FormData(e.target));
  await api(`/api/movements/${state.selectedMovementId}/items`, { method: 'POST', body: JSON.stringify(fd) });
  $('#detailDialog').close();
  await loadData();
};

for (const btn of $$('[data-close-dialog]')) {
  btn.onclick = () => document.getElementById(btn.dataset.closeDialog).close();
}

// --- Global Navigation & Controls ---
for (const el of $$('[data-route]')) {
  el.onclick = () => setRoute(el.dataset.route);
}
$('#magazziniToggle').onclick = () => $('#magazziniToggle').closest('.nav-group').classList.toggle('open');
$('#sidebarToggle').onclick = () => {
  const shell = $('#appShell');
  if (window.innerWidth <= 820) shell.classList.toggle('sidebar-open');
  else shell.classList.toggle('sidebar-collapsed');
};
$('#langSelect').onchange = e => {
  state.lang = e.target.value;
  localStorage.setItem('kevman_lang', state.lang);
  render();
};
$('#quickPourBtn').onclick = async () => {
  const whId = state.data.warehouses[0]?.id;
  const res = await api('/api/movements', {
    method: 'POST',
    body: JSON.stringify({ causale: 'scarico mescita', warehouse_id: whId, date: new Date().toISOString().slice(0, 10), note: t('quickPour') })
  });
  state.selectedMovementId = res.id;
  setRoute('movimenti');
  await loadData();
};

loadData(true);
