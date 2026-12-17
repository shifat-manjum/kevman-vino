import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'kevman_vino.db');

export const db = new DatabaseSync(DB_PATH);

export function initDb() {
  db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS company_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      hotel_name TEXT NOT NULL DEFAULT 'Hotel Kevman',
      company_code TEXT NOT NULL DEFAULT '1001',
      vat_number TEXT DEFAULT '',
      address TEXT DEFAULT '',
      currency TEXT NOT NULL DEFAULT 'EUR'
    );

    CREATE TABLE IF NOT EXISTS warehouses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      location TEXT DEFAULT '',
      notes TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS producers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      region TEXT DEFAULT '',
      country TEXT DEFAULT 'Italia',
      notes TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS allergens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL UNIQUE,
      name_it TEXT NOT NULL,
      name_en TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS wines (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL UNIQUE,
      barcode TEXT DEFAULT '',
      name TEXT NOT NULL,
      producer_id INTEGER REFERENCES producers(id) ON DELETE SET NULL,
      vintage TEXT DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Rosso',
      format_ml INTEGER NOT NULL DEFAULT 750,
      region TEXT DEFAULT '',
      grape TEXT DEFAULT '',
      alcohol TEXT DEFAULT '13.5%',
      tasting_notes TEXT DEFAULT '',
      pairings TEXT DEFAULT '',
      image_url TEXT DEFAULT '',
      cost_price REAL NOT NULL DEFAULT 0,
      sell_price REAL NOT NULL DEFAULT 0,
      glass_price REAL NOT NULL DEFAULT 0,
      allergens TEXT DEFAULT 'Solfiti',
      min_stock INTEGER NOT NULL DEFAULT 3,
      active_on_list INTEGER NOT NULL DEFAULT 1,
      notes TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS inventory (
      warehouse_id INTEGER NOT NULL REFERENCES warehouses(id) ON DELETE CASCADE,
      wine_id INTEGER NOT NULL REFERENCES wines(id) ON DELETE CASCADE,
      quantity REAL NOT NULL DEFAULT 0,
      PRIMARY KEY (warehouse_id, wine_id)
    );

    CREATE TABLE IF NOT EXISTS movements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      number INTEGER NOT NULL,
      causale TEXT NOT NULL,
      warehouse_id INTEGER NOT NULL REFERENCES warehouses(id),
      date TEXT NOT NULL,
      note TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'draft',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS movement_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      movement_id INTEGER NOT NULL REFERENCES movements(id) ON DELETE CASCADE,
      line_no INTEGER NOT NULL,
      item_type TEXT NOT NULL DEFAULT 'Articolo',
      wine_id INTEGER REFERENCES wines(id) ON DELETE SET NULL,
      code TEXT NOT NULL,
      description TEXT NOT NULL,
      quantity REAL NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ts TEXT NOT NULL DEFAULT (datetime('now')),
      user TEXT NOT NULL DEFAULT 'Staff',
      method TEXT NOT NULL,
      path TEXT NOT NULL,
      summary TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      hotel_name TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      phone TEXT DEFAULT '',
      email TEXT DEFAULT '',
      wine_labels TEXT DEFAULT '500-1500',
      ipads_count TEXT DEFAULT '5-15',
      plan TEXT DEFAULT 'Riserva',
      lang TEXT DEFAULT 'de',
      notes TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Nuovo',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Safe migration for existing databases adding iPad fields
  const cols = db.prepare('PRAGMA table_info(wines)').all().map(c => c.name);
  if (!cols.includes('alcohol')) db.exec("ALTER TABLE wines ADD COLUMN alcohol TEXT DEFAULT '13.5%'");
  if (!cols.includes('tasting_notes')) db.exec("ALTER TABLE wines ADD COLUMN tasting_notes TEXT DEFAULT ''");
  if (!cols.includes('pairings')) db.exec("ALTER TABLE wines ADD COLUMN pairings TEXT DEFAULT ''");
  if (!cols.includes('image_url')) db.exec("ALTER TABLE wines ADD COLUMN image_url TEXT DEFAULT ''");

  // Populate rich tasting notes for seeded wines if empty
  const seedNotes = [
    ['VIN-001', '14.0%', 'Note intense di ciliegia matura, prugna, tabacco dolce e spezie balsamiche. Tannini setosi e finale lungo ed elegante.', 'Bistecca alla fiorentina, selvaggina, formaggi stagionati'],
    ['VIN-002', '12.5%', 'Perlage finissimo e persistente. Profumi di crosta di pane, agrumi freschi, pesca bianca e mandorla tostata.', 'Aperitivo, crudi di mare, risotti delicati'],
    ['VIN-003', '14.0%', 'Complesso e aristocratico: rosa appassita, lampone, liquirizia e tartufo. Struttura profonda e grande longevità.', 'Brasato, tartufo bianco d\'Alba, carni rosse importanti'],
    ['VIN-004', '13.5%', 'Chardonnay di montagna avvolgente: ananas, fiori bianchi, vaniglia delicata e vibrante mineralità alpina.', 'Pesce al forno, crostacei, primi piatti al tartufo'],
    ['VIN-005', '12.5%', 'Iconico Champagne millesimato: agrumi canditi, brioche calda, menta piperita e lunga scia salina e minerale.', 'Ostriche, caviale, aragosta, alta gastronomia'],
  ];
  const updNote = db.prepare("UPDATE wines SET alcohol=?, tasting_notes=?, pairings=? WHERE code=? AND (tasting_notes IS NULL OR tasting_notes = '')");
  for (const [code, alc, tn, pair] of seedNotes) {
    updNote.run(alc, tn, pair, code);
  }

  const hasCompany = db.prepare('SELECT COUNT(*) as c FROM company_settings').get().c;
  if (!hasCompany) {
    db.prepare(`INSERT INTO company_settings (id, hotel_name, company_code, vat_number, address) VALUES (1, ?, ?, ?, ?)`)
      .run('Hotel Kevman', '1001', 'IT00000000000', 'Italia');
  }

  const hasWarehouses = db.prepare('SELECT COUNT(*) as c FROM warehouses').get().c;
  if (!hasWarehouses) {
    const insertWh = db.prepare('INSERT INTO warehouses (code, name, location, notes) VALUES (?, ?, ?, ?)');
    insertWh.run('CANTINA', 'cantina', 'Piano -1', 'Cantina principale hotel');
    insertWh.run('BAR', 'bar', 'Hall / Lounge', 'Frigo bar e mescita');
    insertWh.run('SALA', 'ristorante', 'Sala Ristorante', 'Frigo servizio sala');
  }

  const hasAllergens = db.prepare('SELECT COUNT(*) as c FROM allergens').get().c;
  if (!hasAllergens) {
    const insertAl = db.prepare('INSERT INTO allergens (code, name_it, name_en) VALUES (?, ?, ?)');
    insertAl.run('SO2', 'Solfiti', 'Sulfites');
    insertAl.run('EGG', 'Uova e derivati (chiarifica)', 'Egg derivatives');
    insertAl.run('MILK', 'Latte e derivati (caseina)', 'Milk / Casein');
    insertAl.run('FISH', 'Pesce (colla di pesce)', 'Fish isinglass');
  }

  const hasProducers = db.prepare('SELECT COUNT(*) as c FROM producers').get().c;
  if (!hasProducers) {
    const insertPr = db.prepare('INSERT INTO producers (name, region, country) VALUES (?, ?, ?)');
    insertPr.run('Marchesi Antinori', 'Toscana', 'Italia');
    insertPr.run('Ca\' del Bosco', 'Lombardia (Franciacorta)', 'Italia');
    insertPr.run('Gaja', 'Piemonte', 'Italia');
    insertPr.run('Elena Walch', 'Alto Adige', 'Italia');
    insertPr.run('Dom Pérignon', 'Champagne', 'Francia');
  }

  const hasWines = db.prepare('SELECT COUNT(*) as c FROM wines').get().c;
  if (!hasWines) {
    const prodRows = db.prepare('SELECT id, name FROM producers').all();
    const pMap = Object.fromEntries(prodRows.map(p => [p.name, p.id]));
    const insertWine = db.prepare(`
      INSERT INTO wines (code, barcode, name, producer_id, vintage, category, format_ml, region, grape, cost_price, sell_price, glass_price, allergens, min_stock, active_on_list)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);

    const seedWines = [
      ['VIN-001', '8001234500011', 'Tignanello IGT', pMap['Marchesi Antinori'], '2020', 'Rosso', 750, 'Toscana', 'Sangiovese, Cabernet', 78, 165, 28, 'Solfiti', 6],
      ['VIN-002', '8001234500028', 'Franciacorta Cuvée Prestige', pMap['Ca\' del Bosco'], 'NV', 'Bollicine', 750, 'Lombardia', 'Chardonnay, Pinot Nero', 24, 58, 12, 'Solfiti', 12],
      ['VIN-003', '8001234500035', 'Barbaresco DOCG', pMap['Gaja'], '2019', 'Rosso', 750, 'Piemonte', 'Nebbiolo', 145, 310, 0, 'Solfiti', 3],
      ['VIN-004', '8001234500042', 'Beyond the Clouds', pMap['Elena Walch'], '2021', 'Bianco', 750, 'Alto Adige', 'Chardonnay, Cuvée', 38, 85, 16, 'Solfiti', 6],
      ['VIN-005', '3185370720011', 'Dom Pérignon Vintage', pMap['Dom Pérignon'], '2013', 'Bollicine', 750, 'Champagne', 'Chardonnay, Pinot Noir', 165, 360, 0, 'Solfiti', 4],
    ];

    for (const w of seedWines) {
      insertWine.run(...w);
    }

    const cantina = db.prepare("SELECT id FROM warehouses WHERE name = 'cantina'").get();
    const bar = db.prepare("SELECT id FROM warehouses WHERE name = 'bar'").get();
    const wines = db.prepare('SELECT id, code FROM wines').all();
    const insInv = db.prepare('INSERT INTO inventory (warehouse_id, wine_id, quantity) VALUES (?, ?, ?)');
    const stockCantina = { 'VIN-001': 18, 'VIN-002': 24, 'VIN-003': 6, 'VIN-004': 14, 'VIN-005': 8 };
    const stockBar = { 'VIN-002': 6, 'VIN-004': 4 };
    for (const w of wines) {
      if (stockCantina[w.code]) insInv.run(cantina.id, w.id, stockCantina[w.code]);
      if (stockBar[w.code]) insInv.run(bar.id, w.id, stockBar[w.code]);
    }

    // Seed sample movement matching user's screenshot style
    const mv = db.prepare(`INSERT INTO movements (number, causale, warehouse_id, date, note, status) VALUES (?, ?, ?, ?, ?, ?)`)
      .run(425, 'scarico mescita', cantina.id, '2026-12-03', 'Scarico mescita servizio serale', 'confirmed');
    const mvId = mv.lastInsertRowid;
    const vin2 = wines.find(w => w.code === 'VIN-002');
    const vin4 = wines.find(w => w.code === 'VIN-004');
    db.prepare(`INSERT INTO movement_items (movement_id, line_no, item_type, wine_id, code, description, quantity) VALUES (?, ?, ?, ?, ?, ?, ?)`)
      .run(mvId, 1, 'Articolo', vin2.id, 'VIN-002', 'Franciacorta Cuvée Prestige (NV)', 2);
    db.prepare(`INSERT INTO movement_items (movement_id, line_no, item_type, wine_id, code, description, quantity) VALUES (?, ?, ?, ?, ?, ?, ?)`)
      .run(mvId, 2, 'Articolo', vin4.id, 'VIN-004', 'Beyond the Clouds (2021)', 1);
  }
}
