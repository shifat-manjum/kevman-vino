import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db, initDb } from './db.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT || 3456);

initDb();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 5_000_000) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function getBootstrap() {
  const company = db.prepare('SELECT * FROM company_settings WHERE id = 1').get();
  const warehouses = db.prepare('SELECT * FROM warehouses ORDER BY id').all();
  const producers = db.prepare('SELECT * FROM producers ORDER BY name').all();
  const allergens = db.prepare('SELECT * FROM allergens ORDER BY id').all();
  const wines = db.prepare(`
    SELECT w.*, p.name as producer_name,
      COALESCE((SELECT SUM(i.quantity) FROM inventory i WHERE i.wine_id = w.id), 0) as total_stock
    FROM wines w
    LEFT JOIN producers p ON w.producer_id = p.id
    ORDER BY w.name
  `).all();
  const inventory = db.prepare(`
    SELECT i.warehouse_id, i.wine_id, i.quantity, wh.name as warehouse_name, w.code, w.name as wine_name, w.vintage, w.category, w.cost_price, w.sell_price, w.min_stock, p.name as producer_name
    FROM inventory i
    JOIN warehouses wh ON i.warehouse_id = wh.id
    JOIN wines w ON i.wine_id = w.id
    LEFT JOIN producers p ON w.producer_id = p.id
    ORDER BY wh.id, w.name
  `).all();
  const movements = db.prepare(`
    SELECT m.*, wh.name as warehouse_name,
      (SELECT COUNT(*) FROM movement_items mi WHERE mi.movement_id = m.id) as items_count,
      (SELECT COALESCE(SUM(mi.quantity), 0) FROM movement_items mi WHERE mi.movement_id = m.id) as total_qty
    FROM movements m
    JOIN warehouses wh ON m.warehouse_id = wh.id
    ORDER BY m.number DESC, m.id DESC
  `).all();

  const movementItems = db.prepare('SELECT * FROM movement_items ORDER BY movement_id, line_no').all();
  const itemsByMv = {};
  for (const it of movementItems) {
    (itemsByMv[it.movement_id] ||= []).push(it);
  }
  for (const m of movements) {
    m.items = itemsByMv[m.id] || [];
  }

  const audit_logs = db.prepare('SELECT ts, user, method, path, summary FROM audit_logs ORDER BY id DESC LIMIT 60').all();
  const leads = db.prepare('SELECT * FROM leads ORDER BY id DESC LIMIT 200').all();
  return { company, warehouses, producers, allergens, wines, inventory, movements, audit_logs, leads };
}

function isOutboundCausale(causale) {
  const c = (causale || '').toLowerCase();
  return c.includes('scarico') || c.includes('vendita') || c.includes('rottura') || c.includes('omaggio');
}

function applyMovementStock(movementId, direction = 1) {
  const mv = db.prepare('SELECT * FROM movements WHERE id = ?').get(movementId);
  if (!mv) throw new Error('Movement not found');
  const items = db.prepare('SELECT * FROM movement_items WHERE movement_id = ?').all(movementId);
  const sign = (isOutboundCausale(mv.causale) ? -1 : 1) * direction;

  const upsertInv = db.prepare(`
    INSERT INTO inventory (warehouse_id, wine_id, quantity) VALUES (?, ?, ?)
    ON CONFLICT(warehouse_id, wine_id) DO UPDATE SET quantity = MAX(0, inventory.quantity + excluded.quantity)
  `);

  for (const item of items) {
    if (!item.wine_id) continue;
    const delta = Number(item.quantity) * sign;
    const existing = db.prepare('SELECT quantity FROM inventory WHERE warehouse_id = ? AND wine_id = ?').get(mv.warehouse_id, item.wine_id);
    if (!existing) {
      db.prepare('INSERT INTO inventory (warehouse_id, wine_id, quantity) VALUES (?, ?, ?)').run(mv.warehouse_id, item.wine_id, Math.max(0, delta));
    } else {
      db.prepare('UPDATE inventory SET quantity = MAX(0, quantity + ?) WHERE warehouse_id = ? AND wine_id = ?').run(delta, mv.warehouse_id, item.wine_id);
    }
  }
  void upsertInv;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  try {
    if (pathname.startsWith('/api/')) {
      if (req.method === 'GET' && pathname === '/api/bootstrap') {
        return json(res, 200, getBootstrap());
      }

      if (req.method === 'GET' && pathname === '/api/ipad-menu') {
        const b = getBootstrap();
        return json(res, 200, {
          company: b.company,
          producers: b.producers,
          wines: b.wines.filter(w => w.active_on_list && Number(w.total_stock) > 0),
        });
      }

      if (req.method === 'POST' && pathname === '/api/leads') {
        const b = await readBody(req);
        const r = db.prepare(`INSERT INTO leads (hotel_name, contact_name, phone, email, wine_labels, ipads_count, plan, lang, notes, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Nuovo', ?)`)
          .run(b.hotel_name || '', b.contact_name || '', b.phone || '', b.email || '', b.wine_labels || '500-1500', b.ipads_count || '5-15', b.plan || 'Riserva', b.lang || 'de', b.notes || '', new Date().toISOString());
        return json(res, 201, { ok: true, id: Number(r.lastInsertRowid) });
      }
      if (req.method === 'PUT' && /^\/api\/leads\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/').pop());
        const b = await readBody(req);
        db.prepare('UPDATE leads SET status = ? WHERE id = ?').run(b.status || 'Nuovo', id);
        return json(res, 200, { ok: true });
      }
      if (req.method === 'DELETE' && /^\/api\/leads\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/').pop());
        db.prepare('DELETE FROM leads WHERE id = ?').run(id);
        return json(res, 200, { ok: true });
      }

      if (req.method === 'PUT' && pathname === '/api/company') {
        const b = await readBody(req);
        db.prepare('UPDATE company_settings SET hotel_name=?, company_code=?, vat_number=?, address=?, currency=? WHERE id=1')
          .run(b.hotel_name || 'Hotel Kevman', b.company_code || '1001', b.vat_number || '', b.address || '', b.currency || 'EUR');
        return json(res, 200, { ok: true });
      }

      // Warehouses
      if (req.method === 'POST' && pathname === '/api/warehouses') {
        const b = await readBody(req);
        const r = db.prepare('INSERT INTO warehouses (code, name, location, notes) VALUES (?, ?, ?, ?)')
          .run((b.code || b.name || 'WH').toUpperCase().slice(0, 16), b.name, b.location || '', b.notes || '');
        return json(res, 201, { id: Number(r.lastInsertRowid) });
      }
      if (req.method === 'DELETE' && /^\/api\/warehouses\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/').pop());
        db.prepare('DELETE FROM warehouses WHERE id = ?').run(id);
        return json(res, 200, { ok: true });
      }

      // Producers
      if (req.method === 'POST' && pathname === '/api/producers') {
        const b = await readBody(req);
        const r = db.prepare('INSERT INTO producers (name, region, country, notes) VALUES (?, ?, ?, ?)')
          .run(b.name, b.region || '', b.country || 'Italia', b.notes || '');
        return json(res, 201, { id: Number(r.lastInsertRowid) });
      }
      if (req.method === 'DELETE' && /^\/api\/producers\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/').pop());
        db.prepare('DELETE FROM producers WHERE id = ?').run(id);
        return json(res, 200, { ok: true });
      }

      // Allergens
      if (req.method === 'POST' && pathname === '/api/allergens') {
        const b = await readBody(req);
        const r = db.prepare('INSERT INTO allergens (code, name_it, name_en) VALUES (?, ?, ?)')
          .run(b.code.toUpperCase(), b.name_it, b.name_en || b.name_it);
        return json(res, 201, { id: Number(r.lastInsertRowid) });
      }
      if (req.method === 'DELETE' && /^\/api\/allergens\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/').pop());
        db.prepare('DELETE FROM allergens WHERE id = ?').run(id);
        return json(res, 200, { ok: true });
      }

      // Wines
      if (req.method === 'POST' && pathname === '/api/wines') {
        const b = await readBody(req);
        let producerId = b.producer_id ? Number(b.producer_id) : null;
        if (!producerId && b.producer_name) {
          const ex = db.prepare('SELECT id FROM producers WHERE LOWER(name) = LOWER(?)').get(b.producer_name.trim());
          if (ex) producerId = ex.id;
          else {
            const np = db.prepare('INSERT INTO producers (name, region, country) VALUES (?, ?, ?)').run(b.producer_name.trim(), b.region || '', 'Italia');
            producerId = Number(np.lastInsertRowid);
          }
        }
        const code = (b.code || `VIN-${Date.now().toString().slice(-4)}`).trim();
        const r = db.prepare(`
          INSERT INTO wines (code, barcode, name, producer_id, vintage, category, format_ml, region, grape, alcohol, tasting_notes, pairings, image_url, cost_price, sell_price, glass_price, allergens, min_stock, active_on_list, notes)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          code, b.barcode || '', b.name, producerId, b.vintage || '', b.category || 'Rosso',
          Number(b.format_ml || 750), b.region || '', b.grape || '',
          b.alcohol || '13.5%', b.tasting_notes || '', b.pairings || '', b.image_url || '',
          Number(b.cost_price || 0), Number(b.sell_price || 0), Number(b.glass_price || 0),
          b.allergens || 'Solfiti', Number(b.min_stock ?? 3), b.active_on_list === false ? 0 : 1, b.notes || ''
        );
        const wineId = Number(r.lastInsertRowid);
        if (b.initial_qty && Number(b.initial_qty) > 0 && b.warehouse_id) {
          db.prepare('INSERT OR REPLACE INTO inventory (warehouse_id, wine_id, quantity) VALUES (?, ?, ?)')
            .run(Number(b.warehouse_id), wineId, Number(b.initial_qty));
        }
        return json(res, 201, { id: wineId });
      }

      if (req.method === 'PUT' && /^\/api\/wines\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/').pop());
        const b = await readBody(req);
        db.prepare(`
          UPDATE wines SET code=?, barcode=?, name=?, producer_id=?, vintage=?, category=?, format_ml=?, region=?, grape=?, alcohol=?, tasting_notes=?, pairings=?, image_url=?, cost_price=?, sell_price=?, glass_price=?, allergens=?, min_stock=?, active_on_list=?, notes=?
          WHERE id=?
        `).run(
          b.code, b.barcode || '', b.name, b.producer_id ? Number(b.producer_id) : null, b.vintage || '',
          b.category || 'Rosso', Number(b.format_ml || 750), b.region || '', b.grape || '',
          b.alcohol || '13.5%', b.tasting_notes || '', b.pairings || '', b.image_url || '',
          Number(b.cost_price || 0), Number(b.sell_price || 0), Number(b.glass_price || 0),
          b.allergens || 'Solfiti', Number(b.min_stock ?? 3), b.active_on_list ? 1 : 0, b.notes || '', id
        );
        return json(res, 200, { ok: true });
      }

      if (req.method === 'DELETE' && /^\/api\/wines\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/').pop());
        db.prepare('DELETE FROM wines WHERE id = ?').run(id);
        return json(res, 200, { ok: true });
      }

      // Inventory quick adjust
      if (req.method === 'POST' && pathname === '/api/inventory/adjust') {
        const b = await readBody(req);
        const actor = String(req.headers['x-kevman-user'] || 'Staff').slice(0, 40);
        db.prepare('INSERT INTO audit_logs (ts, user, method, path, summary) VALUES (?, ?, ?, ?, ?)')
          .run(new Date().toISOString(), actor, 'POST', pathname, `Stock ${b.delta > 0 ? '+' : ''}${b.delta} (wine #${b.wine_id})`);
        const whId = Number(b.warehouse_id);
        const wineId = Number(b.wine_id);
        const delta = Number(b.delta || 0);
        const ex = db.prepare('SELECT quantity FROM inventory WHERE warehouse_id=? AND wine_id=?').get(whId, wineId);
        if (!ex) {
          db.prepare('INSERT INTO inventory (warehouse_id, wine_id, quantity) VALUES (?, ?, ?)').run(whId, wineId, Math.max(0, delta));
        } else {
          db.prepare('UPDATE inventory SET quantity = MAX(0, quantity + ?) WHERE warehouse_id=? AND wine_id=?').run(delta, whId, wineId);
        }
        return json(res, 200, { ok: true });
      }

      // Movements
      if (req.method === 'POST' && pathname === '/api/movements') {
        const b = await readBody(req);
        const maxNum = db.prepare('SELECT COALESCE(MAX(number), 425) as m FROM movements').get().m;
        const number = b.number ? Number(b.number) : maxNum + 1;
        const r = db.prepare(`INSERT INTO movements (number, causale, warehouse_id, date, note, status) VALUES (?, ?, ?, ?, ?, 'draft')`)
          .run(number, b.causale || 'scarico mescita', Number(b.warehouse_id), b.date || new Date().toISOString().slice(0, 10), b.note || '');
        return json(res, 201, { id: Number(r.lastInsertRowid), number });
      }

      if (req.method === 'PUT' && /^\/api\/movements\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/').pop());
        const b = await readBody(req);
        db.prepare('UPDATE movements SET causale=?, warehouse_id=?, date=?, note=? WHERE id=?')
          .run(b.causale, Number(b.warehouse_id), b.date, b.note || '', id);
        return json(res, 200, { ok: true });
      }

      if (req.method === 'POST' && /^\/api\/movements\/\d+\/items$/.test(pathname)) {
        const id = Number(pathname.split('/')[3]);
        const b = await readBody(req);
        const mv = db.prepare('SELECT status FROM movements WHERE id = ?').get(id);
        if (!mv) return json(res, 404, { error: 'Movement not found' });
        const maxLine = db.prepare('SELECT COALESCE(MAX(line_no), 0) as l FROM movement_items WHERE movement_id = ?').get(id).l;
        let wine = null;
        if (b.wine_id) wine = db.prepare('SELECT * FROM wines WHERE id = ?').get(Number(b.wine_id));
        const code = b.code || wine?.code || 'ART';
        const desc = b.description || (wine ? `${wine.name}${wine.vintage ? ` (${wine.vintage})` : ''}` : 'Articolo');
        const r = db.prepare(`INSERT INTO movement_items (movement_id, line_no, item_type, wine_id, code, description, quantity) VALUES (?, ?, ?, ?, ?, ?, ?)`)
          .run(id, maxLine + 1, b.item_type || 'Articolo', wine?.id || null, code, desc, Number(b.quantity || 1));

        // If movement is already confirmed, immediately adjust inventory for the added item
        if (mv.status === 'confirmed' && wine?.id) {
          const mvFull = db.prepare('SELECT causale, warehouse_id FROM movements WHERE id = ?').get(id);
          const sign = isOutboundCausale(mvFull.causale) ? -1 : 1;
          const delta = Number(b.quantity || 1) * sign;
          const ex = db.prepare('SELECT quantity FROM inventory WHERE warehouse_id=? AND wine_id=?').get(mvFull.warehouse_id, wine.id);
          if (!ex) db.prepare('INSERT INTO inventory (warehouse_id, wine_id, quantity) VALUES (?, ?, ?)').run(mvFull.warehouse_id, wine.id, Math.max(0, delta));
          else db.prepare('UPDATE inventory SET quantity = MAX(0, quantity + ?) WHERE warehouse_id=? AND wine_id=?').run(delta, mvFull.warehouse_id, wine.id);
        }
        return json(res, 201, { id: Number(r.lastInsertRowid) });
      }

      if (req.method === 'DELETE' && /^\/api\/movements\/\d+\/items\/\d+$/.test(pathname)) {
        const parts = pathname.split('/');
        const mvId = Number(parts[3]);
        const itemId = Number(parts[5]);
        const mv = db.prepare('SELECT status, causale, warehouse_id FROM movements WHERE id = ?').get(mvId);
        const item = db.prepare('SELECT * FROM movement_items WHERE id = ? AND movement_id = ?').get(itemId, mvId);
        if (item && mv?.status === 'confirmed' && item.wine_id) {
          const reverseSign = isOutboundCausale(mv.causale) ? 1 : -1;
          const delta = Number(item.quantity) * reverseSign;
          db.prepare('UPDATE inventory SET quantity = MAX(0, quantity + ?) WHERE warehouse_id=? AND wine_id=?').run(delta, mv.warehouse_id, item.wine_id);
        }
        db.prepare('DELETE FROM movement_items WHERE id = ? AND movement_id = ?').run(itemId, mvId);
        return json(res, 200, { ok: true });
      }

      if (req.method === 'POST' && /^\/api\/movements\/\d+\/confirm$/.test(pathname)) {
        const id = Number(pathname.split('/')[3]);
        const mv = db.prepare('SELECT * FROM movements WHERE id = ?').get(id);
        if (!mv) return json(res, 404, { error: 'Movement not found' });
        if (mv.status !== 'confirmed') {
          applyMovementStock(id, 1);
          db.prepare("UPDATE movements SET status = 'confirmed' WHERE id = ?").run(id);
        }
        return json(res, 200, { ok: true });
      }

      if (req.method === 'DELETE' && /^\/api\/movements\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/').pop());
        const mv = db.prepare('SELECT status FROM movements WHERE id = ?').get(id);
        if (mv?.status === 'confirmed') {
          applyMovementStock(id, -1);
        }
        db.prepare('DELETE FROM movements WHERE id = ?').run(id);
        return json(res, 200, { ok: true });
      }

      // Bulk CSV / JSON Import (EnoWeb migration)
      if (req.method === 'POST' && pathname === '/api/import') {
        const b = await readBody(req);
        const rows = Array.isArray(b.rows) ? b.rows : [];
        const warehouseId = Number(b.warehouse_id || db.prepare('SELECT id FROM warehouses ORDER BY id LIMIT 1').get().id);
        let imported = 0;

        for (const r of rows) {
          const name = String(r.name || r.descrizione || r.vino || '').trim();
          if (!name) continue;
          let producerId = null;
          const prodName = String(r.producer || r.produttore || '').trim();
          if (prodName) {
            const exP = db.prepare('SELECT id FROM producers WHERE LOWER(name) = LOWER(?)').get(prodName);
            if (exP) producerId = exP.id;
            else {
              const insP = db.prepare('INSERT INTO producers (name, region, country) VALUES (?, ?, ?)').run(prodName, r.region || r.regione || '', 'Italia');
              producerId = Number(insP.lastInsertRowid);
            }
          }
          const code = String(r.code || r.codice || `IMP-${Date.now().toString().slice(-4)}-${imported + 1}`).trim();
          const exW = db.prepare('SELECT id FROM wines WHERE code = ?').get(code);
          let wineId;
          if (exW) {
            wineId = exW.id;
          } else {
            const insW = db.prepare(`
              INSERT INTO wines (code, barcode, name, producer_id, vintage, category, format_ml, region, grape, cost_price, sell_price, glass_price, allergens, min_stock, active_on_list)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
            `).run(
              code, String(r.barcode || r.ean || ''), name, producerId, String(r.vintage || r.annata || ''),
              String(r.category || r.categoria || 'Rosso'), Number(r.format_ml || 750),
              String(r.region || r.regione || ''), String(r.grape || r.uvaggio || ''),
              Number(r.cost_price || r.costo || 0), Number(r.sell_price || r.prezzo || 0), Number(r.glass_price || r.mescita || 0),
              String(r.allergens || r.allergeni || 'Solfiti'), Number(r.min_stock || 3)
            );
            wineId = Number(insW.lastInsertRowid);
          }

          const qty = Number(r.quantity ?? r.quantita ?? r.stock ?? 0);
          if (!Number.isNaN(qty) && qty >= 0) {
            db.prepare('INSERT OR REPLACE INTO inventory (warehouse_id, wine_id, quantity) VALUES (?, ?, ?)').run(warehouseId, wineId, qty);
          }
          imported++;
        }
        return json(res, 200, { imported });
      }

      return json(res, 404, { error: 'Not found' });
    }

    // Static files: / -> Marketing Landing Page, /app -> Admin Dashboard, /ipad -> Guest iPad App
    const mappedPath = pathname === '/'
      ? 'landing.html'
      : (pathname === '/app'
        ? 'index.html'
        : (pathname === '/ipad' || pathname === '/carta' ? 'ipad.html' : pathname));
    let filePath = path.join(PUBLIC_DIR, mappedPath);
    if (!filePath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    console.error(err);
    json(res, 500, { error: err.message });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Kevman Vino server running at http://127.0.0.1:${PORT}`);
});
