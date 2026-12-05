import { db, initDb } from './db.mjs';

initDb();

// Update company name to MIRAMONTI Boutique Hotel
db.prepare("UPDATE company_settings SET hotel_name = ?, address = ? WHERE id = 1")
  .run('MIRAMONTI Boutique Hotel', 'Hafling / Avelengo, Alto Adige, Italia');

const cantina = db.prepare("SELECT id FROM warehouses WHERE name = 'cantina'").get();
const bar = db.prepare("SELECT id FROM warehouses WHERE name = 'bar'").get();

const extraProducers = [
  ['Avignonesi - Capannelle', 'Toscana', 'Italia'],
  ['Baglio di Pianetto', 'Sicilia', 'Italia'],
  ['Baron Longo', 'Alto Adige', 'Italia'],
  ['Barraco', 'Sicilia', 'Italia'],
  ['Bellaria', 'Campania', 'Italia'],
  ['Bellavista', 'Lombardia', 'Italia'],
  ['Benoit Lahaye', 'Champagne', 'Francia'],
  ['Berlucchi', 'Lombardia', 'Italia'],
  ['Bernhard Ott', 'Wagram', 'Austria'],
  ['Bertani', 'Veneto', 'Italia'],
  ['Boffalora', 'Lombardia', 'Italia'],
  ['Bollinger', 'Champagne', 'Francia'],
  ['Borgogno - Rivata', 'Piemonte', 'Italia'],
  ['Brancaia', 'Toscana', 'Italia'],
  ['Bressan', 'Friuli Venezia Giulia', 'Italia'],
  ['Brunnenhof', 'Alto Adige', 'Italia'],
  ['Cecchi', 'Toscana', 'Italia'],
  ['Centopassi', 'Sicilia', 'Italia'],
  ['Cerbaiona', 'Toscana', 'Italia'],
  ['Ceretto', 'Piemonte', 'Italia'],
  ['Cesconi', 'Trentino', 'Italia'],
  ['Chioccioli', 'Toscana', 'Italia'],
  ['Colterenzio', 'Alto Adige', 'Italia'],
  ['Copenhagen Sparkling Tea', 'Hovedstaden', 'Danimarca'],
  ['Corte Pavone', 'Toscana', 'Italia'],
  ['Cos', 'Sicilia', 'Italia'],
  ['Costa di Bussia - Tenuta Arnulfo', 'Piemonte', 'Italia'],
  ['Daniele Piccinin', 'Veneto', 'Italia'],
  ['Davino Meroi', 'Friuli Venezia Giulia', 'Italia'],
  ['Denis Père & Fils', 'Borgogna', 'Francia'],
  ['Dipoli', 'Alto Adige', 'Italia'],
  ['Dolomytos Sacker', 'Alto Adige', 'Italia'],
  ['Giuseppe Roagna', 'Piemonte', 'Italia'],
  ['Gottardi', 'Alto Adige', 'Italia'],
  ['Graci', 'Sicilia', 'Italia'],
  ['Grawü', 'Alto Adige', 'Italia'],
  ['Guado al Tasso - Antinori', 'Toscana', 'Italia'],
  ['Gump Hof', 'Alto Adige', 'Italia'],
  ['Guy Amiot et Fils', 'Borgogna', 'Francia'],
  ['Hartmann Donà', 'Alto Adige', 'Italia'],
  ['Henri Boillot', 'Borgogna', 'Francia'],
  ['Henri Bourgeois', 'Loira', 'Francia'],
  ['Hochegg', 'Alto Adige', 'Italia'],
  ['Ignaz Niedrist', 'Alto Adige', 'Italia'],
  ['Il Colombaio di Santa Chiara', 'Toscana', 'Italia'],
  ['Il Marroneto', 'Toscana', 'Italia'],
  ['In der Eben', 'Alto Adige', 'Italia'],
  ['Innerleiterhof', 'Alto Adige', 'Italia'],
  ['J. Hofstätter', 'Alto Adige', 'Italia'],
  ['Jacquesson', 'Champagne', 'Francia'],
  ['Jean-Claude Mouzon', 'Champagne', 'Francia'],
  ['Jermann', 'Friuli Venezia Giulia', 'Italia'],
  ['Kellerei Girlan', 'Alto Adige', 'Italia'],
  ['Kellerei Meran', 'Alto Adige', 'Italia'],
  ['Kellerei Sankt Pauls', 'Alto Adige', 'Italia'],
  ['Köfererhof', 'Alto Adige', 'Italia'],
  ['Kornell', 'Alto Adige', 'Italia'],
  ['Kränzelhof', 'Alto Adige', 'Italia'],
  ['Krug', 'Champagne', 'Francia'],
  ['Kuenhof', 'Alto Adige', 'Italia'],
  ['La Meridiana', 'Piemonte', 'Italia'],
  ['La Palazzetta', 'Toscana', 'Italia'],
  ['Laporte Sancerre', 'Loira', 'Francia'],
  ['Larmandier-Bernier', 'Champagne', 'Francia'],
  ['Le Due Terre', 'Friuli Venezia Giulia', 'Italia'],
  ['Le Macchiole', 'Toscana', 'Italia'],
  ['Le Vigne di Silvia', 'Veneto', 'Italia'],
];

const insProd = db.prepare('INSERT OR IGNORE INTO producers (name, region, country) VALUES (?, ?, ?)');
for (const [name, region, country] of extraProducers) {
  insProd.run(name, region, country);
}

// 26 Real MIRAMONTI "Vini al calice" wines extracted from the iPad video
const miramontiWines = [
  // CHAMPAGNE
  { code: 'MIR-001', name: 'Special Cuvée Brut', producer: 'Bollinger', vintage: 's.a.', category: 'Champagne', region: 'Champagne', country: 'Francia', grape: 'Pinot nero (60%), Chardonnay (25%), Meunier (15%)', format_ml: 750, glass_price: 21, sell_price: 120, cost_price: 48, alcohol: '12.0%', notes: '120 ml al calice' },
  // SPUMANTI
  { code: 'MIR-002', name: 'Valdobbiadene Rive di Guia Aldaina al Mas', producer: 'Andreola', vintage: 's.a.', category: 'Spumanti', region: 'Veneto', country: 'Italia', grape: 'Glera (90%), Bianchetta Trevigiana (5%), Perera (5%)', format_ml: 750, glass_price: 10, sell_price: 52, cost_price: 16, alcohol: '11.5%', notes: '120 ml al calice' },
  { code: 'MIR-003', name: 'Sparkling Tea Lysegrøn Alcohol Free', producer: 'Copenhagen Sparkling Tea', vintage: 's.a.', category: 'Spumanti', region: 'Hovedstaden', country: 'Danimarca', grape: 'Organic Green Tea, White Tea, Lemongrass (0.0%)', format_ml: 750, glass_price: 11, sell_price: 55, cost_price: 18, alcohol: '0.0%', notes: 'BIO • 120 ml al calice' },
  { code: 'MIR-004', name: 'Excelsior Rosé Brut', producer: 'Arunda', vintage: 's.a.', category: 'Spumanti', region: 'Alto Adige', country: 'Italia', grape: 'Pinot nero (100%)', format_ml: 750, glass_price: 15, sell_price: 78, cost_price: 28, alcohol: '12.5%', notes: '120 ml al calice' },
  { code: 'MIR-005', name: 'Franciacorta Aligi Sassu Pas dosé', producer: 'Majolini', vintage: '2021', category: 'Spumanti', region: 'Lombardia', country: 'Italia', grape: 'Chardonnay (100%)', format_ml: 750, glass_price: 15, sell_price: 78, cost_price: 27, alcohol: '12.5%', notes: 'BIO • 120 ml al calice' },
  { code: 'MIR-006', name: 'Praeclarus Blanc de Blancs Pas dosé', producer: 'Kellerei Sankt Pauls', vintage: '2021', category: 'Spumanti', region: 'Alto Adige', country: 'Italia', grape: 'Chardonnay (100%)', format_ml: 750, glass_price: 15, sell_price: 78, cost_price: 28, alcohol: '12.5%', notes: '120 ml al calice' },
  // VINI BIANCHI
  { code: 'MIR-007', name: 'Durella Pietralava', producer: 'Casa Cecchin', vintage: '2024', category: 'Bianco', region: 'Veneto', country: 'Italia', grape: 'Durella (100%)', format_ml: 750, glass_price: 9, sell_price: 46, cost_price: 14, alcohol: '12.0%', notes: '120 ml al calice' },
  { code: 'MIR-008', name: 'Pinot bianco Vom Berg', producer: 'Rohregger', vintage: '2023', category: 'Bianco', region: 'Alto Adige', country: 'Italia', grape: 'Pinot bianco (100%)', format_ml: 750, glass_price: 13, sell_price: 66, cost_price: 22, alcohol: '13.5%', notes: 'BIO • 120 ml al calice' },
  { code: 'MIR-009', name: 'Chardonnay Riserva Solis', producer: 'Pratenberg', vintage: '2023', category: 'Bianco', region: 'Alto Adige', country: 'Italia', grape: 'Chardonnay (100%)', format_ml: 750, glass_price: 14, sell_price: 72, cost_price: 25, alcohol: '13.5%', notes: '120 ml al calice' },
  { code: 'MIR-010', name: 'Sauvignon Luma', producer: 'Romen', vintage: '2024', category: 'Bianco', region: 'Alto Adige', country: 'Italia', grape: 'Sauvignon (100%)', format_ml: 750, glass_price: 14, sell_price: 72, cost_price: 24, alcohol: '13.5%', notes: '120 ml al calice' },
  { code: 'MIR-011', name: 'Lootscher', producer: 'Calvenschlössl', vintage: '2025', category: 'Bianco', region: 'Alto Adige', country: 'Italia', grape: 'Solaris, Muscaris', format_ml: 750, glass_price: 15, sell_price: 78, cost_price: 26, alcohol: '13.0%', notes: 'BIO • 120 ml al calice' },
  { code: 'MIR-012', name: "Poggio alle Gazze dell'Ornellaia", producer: 'Ornellaia', vintage: '2024', category: 'Bianco', region: 'Toscana', country: 'Italia', grape: 'Sauvignon (68%), Vermentino (13%), Viognier (12%), Verdicchio (7%)', format_ml: 750, glass_price: 20, sell_price: 110, cost_price: 44, alcohol: '13.5%', notes: '120 ml al calice' },
  { code: 'MIR-013', name: 'Chardonnay Riserva Vigna Au', producer: 'Tiefenbrunner', vintage: '2020', category: 'Bianco', region: 'Alto Adige', country: 'Italia', grape: 'Chardonnay (100%)', format_ml: 750, glass_price: 24, sell_price: 130, cost_price: 54, alcohol: '14.0%', notes: '120 ml al calice' },
  // VINI ROSATI
  { code: 'MIR-014', name: 'Blauburgunder Rosé Rosèppi', producer: 'Seppi', vintage: '2024', category: 'Rosato', region: 'Alto Adige', country: 'Italia', grape: 'Pinot nero (100%)', format_ml: 750, glass_price: 11, sell_price: 56, cost_price: 18, alcohol: '13.0%', notes: 'BIO • 120 ml al calice' },
  // VINI ROSSI
  { code: 'MIR-015', name: 'Lago di Caldaro Classico Delia', producer: 'Morandell', vintage: '2025', category: 'Rosso', region: 'Alto Adige', country: 'Italia', grape: 'Schiava Grossa, Schiava Gentile, Schiava Grigia', format_ml: 750, glass_price: 9, sell_price: 46, cost_price: 14, alcohol: '12.5%', notes: '120 ml al calice' },
  { code: 'MIR-016', name: 'Langhe Nebbiolo Perbacco', producer: 'Vietti', vintage: '2023', category: 'Rosso', region: 'Piemonte', country: 'Italia', grape: 'Nebbiolo (100%)', format_ml: 750, glass_price: 12, sell_price: 62, cost_price: 21, alcohol: '14.0%', notes: '120 ml al calice' },
  { code: 'MIR-017', name: 'Merlot Riserva Staffes', producer: 'Kornell', vintage: '2023', category: 'Rosso', region: 'Alto Adige', country: 'Italia', grape: 'Merlot (100%)', format_ml: 750, glass_price: 13, sell_price: 68, cost_price: 24, alcohol: '14.0%', notes: '120 ml al calice' },
  { code: 'MIR-018', name: 'Lagrein St. Anna', producer: 'Maurlocher', vintage: '2023', category: 'Rosso', region: 'Alto Adige', country: 'Italia', grape: 'Lagrein (100%)', format_ml: 750, glass_price: 13, sell_price: 68, cost_price: 23, alcohol: '13.5%', notes: '120 ml al calice' },
  { code: 'MIR-019', name: 'Pinot noir Riserva Flora', producer: 'Kellerei Girlan', vintage: '2023', category: 'Rosso', region: 'Alto Adige', country: 'Italia', grape: 'Pinot nero (100%)', format_ml: 750, glass_price: 14, sell_price: 74, cost_price: 27, alcohol: '13.5%', notes: '120 ml al calice' },
  { code: 'MIR-020', name: 'Skythos Rot', producer: 'Dolomytos Sacker', vintage: '2019', category: 'Rosso', region: 'Alto Adige', country: 'Italia', grape: 'Pinot nero, Alicante, Petit Verdot, Sangiovese', format_ml: 750, glass_price: 18, sell_price: 96, cost_price: 38, alcohol: '14.0%', notes: '120 ml al calice' },
  { code: 'MIR-021', name: 'Pinot nero Riserva Sepp Hanni', producer: 'Stroblhof', vintage: '2019', category: 'Rosso', region: 'Alto Adige', country: 'Italia', grape: 'Pinot nero (100%)', format_ml: 750, glass_price: 24, sell_price: 128, cost_price: 52, alcohol: '13.5%', notes: '120 ml al calice' },
  // VINI DOLCI
  { code: 'MIR-022', name: 'Barolo Chinato', producer: 'Marchesi di Barolo', vintage: 's.a.', category: 'Dolce', region: 'Piemonte', country: 'Italia', grape: 'Nebbiolo (100%)', format_ml: 500, glass_price: 24, sell_price: 110, cost_price: 42, alcohol: '16.5%', notes: '60 ml al calice' },
  { code: 'MIR-023', name: "Moscato Passito di Pantelleria Sangue d'Oro", producer: 'Carole Bouquet', vintage: '2022', category: 'Dolce', region: 'Sicilia', country: 'Italia', grape: 'Zibibbo (100%)', format_ml: 500, glass_price: 24, sell_price: 115, cost_price: 44, alcohol: '14.5%', notes: '60 ml al calice' },
  // VINI ANALCOLICI
  { code: 'MIR-024', name: 'Deciso Vino Bianco Dealcolizzato', producer: 'Vinuti', vintage: 's.a.', category: 'Analcolici', region: 'Alto Adige', country: 'Italia', grape: 'Riesling (100%)', format_ml: 750, glass_price: 9, sell_price: 42, cost_price: 12, alcohol: '0.0%', notes: '120 ml al calice' },
  { code: 'MIR-025', name: 'Allegro', producer: 'Vinuti', vintage: 's.a.', category: 'Analcolici', region: 'Alto Adige', country: 'Italia', grape: 'Riesling (100%)', format_ml: 750, glass_price: 9, sell_price: 42, cost_price: 12, alcohol: '0.0%', notes: '120 ml al calice' },
  { code: 'MIR-026', name: 'Serio', producer: 'Vinuti', vintage: 's.a.', category: 'Analcolici', region: 'Alto Adige', country: 'Italia', grape: 'Pinot nero (100%)', format_ml: 750, glass_price: 11, sell_price: 48, cost_price: 14, alcohol: '0.0%', notes: '120 ml al calice' },
];

let added = 0;
for (const w of miramontiWines) {
  insProd.run(w.producer, w.region, w.country);
  const prod = db.prepare('SELECT id FROM producers WHERE name = ?').get(w.producer);
  const ex = db.prepare('SELECT id FROM wines WHERE code = ?').get(w.code);
  let wineId;
  if (!ex) {
    const r = db.prepare(`
      INSERT INTO wines (code, name, producer_id, vintage, category, format_ml, region, grape, alcohol, cost_price, sell_price, glass_price, allergens, min_stock, active_on_list, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Solfiti', 3, 1, ?)
    `).run(w.code, w.name, prod.id, w.vintage, w.category, w.format_ml, w.region, w.grape, w.alcohol, w.cost_price, w.sell_price, w.glass_price, w.notes);
    wineId = Number(r.lastInsertRowid);
    db.prepare('INSERT OR REPLACE INTO inventory (warehouse_id, wine_id, quantity) VALUES (?, ?, ?)').run(cantina.id, wineId, 12);
    if (bar) db.prepare('INSERT OR REPLACE INTO inventory (warehouse_id, wine_id, quantity) VALUES (?, ?, ?)').run(bar.id, wineId, 3);
    added++;
  }
}

const totalWines = db.prepare('SELECT COUNT(*) as c FROM wines').get().c;
const totalProducers = db.prepare('SELECT COUNT(*) as c FROM producers').get().c;
console.log(`Imported ${added} MIRAMONTI wines. Totals now: ${totalWines} wines, ${totalProducers} producers.`);
