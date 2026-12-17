import { MongoClient } from 'mongodb';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_NAME = process.env.MONGODB_DB || 'kevman_vino';

let cachedClientPromise = null;
let seeded = false;
let indexed = false;
let bootstrapCache = { data: null, ts: 0 };
let ipadCache = { data: null, ts: 0 };
const CACHE_TTL_MS = 30_000;

function invalidateCaches() {
  bootstrapCache = { data: null, ts: 0 };
  ipadCache = { data: null, ts: 0 };
}

async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not set in Vercel.');
  }
  if (!cachedClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      minPoolSize: 1,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
    cachedClientPromise = client.connect().catch(err => {
      cachedClientPromise = null;
      throw err;
    });
  }
  const client = await cachedClientPromise;
  const db = client.db(DB_NAME);
  if (!seeded) {
    await ensureSeeded(db);
    seeded = true;
  }
  if (!indexed) {
    indexed = true;
    Promise.all([
      db.collection('wines').createIndex({ id: 1 }),
      db.collection('wines').createIndex({ code: 1 }),
      db.collection('producers').createIndex({ id: 1 }),
      db.collection('inventory').createIndex({ warehouse_id: 1, wine_id: 1 }),
      db.collection('movements').createIndex({ id: 1 }),
      db.collection('movements').createIndex({ number: -1 }),
      db.collection('movement_items').createIndex({ movement_id: 1, line_no: 1 }),
      db.collection('audit_logs').createIndex({ ts: -1 }),
      db.collection('leads').createIndex({ created_at: -1 }),
    ]).catch(() => {});
  }
  return db;
}

async function ensureSeeded(db) {
  // Deduplicate if concurrent cold starts seeded more than once
  const whCount = await db.collection('warehouses').countDocuments();
  if (whCount > 3) {
    for (const col of ['company_settings', 'warehouses', 'producers', 'allergens', 'wines', 'movements', 'movement_items']) {
      const docs = await db.collection(col).find({}).toArray();
      const seen = new Set();
      const dupIds = [];
      for (const d of docs) {
        if (seen.has(d.id)) dupIds.push(d._id);
        else seen.add(d.id);
      }
      if (dupIds.length) await db.collection(col).deleteMany({ _id: { $in: dupIds } });
    }
    const invDocs = await db.collection('inventory').find({}).toArray();
    const seenInv = new Set();
    const dupInv = [];
    for (const d of invDocs) {
      const k = `${d.warehouse_id}_${d.wine_id}`;
      if (seenInv.has(k)) dupInv.push(d._id);
      else seenInv.add(k);
    }
    if (dupInv.length) await db.collection('inventory').deleteMany({ _id: { $in: dupInv } });
    return;
  }

  const count = await db.collection('wines').countDocuments();
  if (count > 0) return;

  const seedFile = process.env.SEED_MODE === 'empty' ? 'seed.empty.json' : 'seed.json';
  const seedPath = path.join(__dirname, '..', seedFile);
  if (!fs.existsSync(seedPath)) return;
  const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

  const collections = [
    'company_settings',
    'warehouses',
    'producers',
    'allergens',
    'wines',
    'inventory',
    'movements',
    'movement_items',
  ];

  for (const col of collections) {
    const docs = seed[col] || [];
    if (docs.length > 0) {
      await db.collection(col).insertMany(docs);
      const maxId = docs.reduce((m, d) => (typeof d.id === 'number' && d.id > m ? d.id : m), 0);
      if (maxId > 0) {
        await db.collection('counters').updateOne(
          { _id: col },
          { $set: { seq: maxId } },
          { upsert: true }
        );
      }
    }
  }
}

async function nextId(db, name) {
  const res = await db.collection('counters').findOneAndUpdate(
    { _id: name },
    { $inc: { seq: 1 } },
    { upsert: true, returnDocument: 'after' }
  );
  return res.seq;
}

function isOutboundCausale(causale) {
  const c = (causale || '').toLowerCase();
  return c.includes('scarico') || c.includes('vendita') || c.includes('rottura') || c.includes('omaggio');
}

async function adjustInventory(db, warehouseId, wineId, delta) {
  const existing = await db.collection('inventory').findOne({ warehouse_id: warehouseId, wine_id: wineId });
  if (!existing) {
    await db.collection('inventory').insertOne({
      warehouse_id: warehouseId,
      wine_id: wineId,
      quantity: Math.max(0, delta),
    });
  } else {
    const newQty = Math.max(0, Number(existing.quantity || 0) + delta);
    await db.collection('inventory').updateOne(
      { warehouse_id: warehouseId, wine_id: wineId },
      { $set: { quantity: newQty } }
    );
  }
}

async function applyMovementStock(db, movementId, direction = 1) {
  const mv = await db.collection('movements').findOne({ id: movementId });
  if (!mv) throw new Error('Movement not found');
  const items = await db.collection('movement_items').find({ movement_id: movementId }).toArray();
  const sign = (isOutboundCausale(mv.causale) ? -1 : 1) * direction;
  await Promise.all(
    items
      .filter(item => item.wine_id)
      .map(item => adjustInventory(db, mv.warehouse_id, item.wine_id, Number(item.quantity) * sign))
  );
}

async function getBootstrap(db) {
  const now = Date.now();
  if (bootstrapCache.data && now - bootstrapCache.ts < CACHE_TTL_MS) {
    return bootstrapCache.data;
  }
  const noId = { projection: { _id: 0 } };
  const [company, warehouses, producers, allergens, winesRaw, invRaw, movementsRaw, mvItems, auditLogs, leads] = await Promise.all([
    db.collection('company_settings').findOne({ id: 1 }, noId),
    db.collection('warehouses').find({}, noId).sort({ id: 1 }).toArray(),
    db.collection('producers').find({}, noId).sort({ name: 1 }).toArray(),
    db.collection('allergens').find({}, noId).sort({ id: 1 }).toArray(),
    db.collection('wines').find({}, noId).sort({ name: 1 }).toArray(),
    db.collection('inventory').find({}, noId).toArray(),
    db.collection('movements').find({}, noId).sort({ number: -1, id: -1 }).toArray(),
    db.collection('movement_items').find({}, noId).sort({ movement_id: 1, line_no: 1 }).toArray(),
    db.collection('audit_logs').find({}, noId).sort({ ts: -1 }).limit(60).toArray(),
    db.collection('leads').find({}, noId).sort({ created_at: -1 }).limit(200).toArray(),
  ]);

  const prodMap = Object.fromEntries(producers.map(p => [p.id, p.name]));
  const whMap = Object.fromEntries(warehouses.map(w => [w.id, w.name]));
  const stockByWine = {};
  for (const inv of invRaw) {
    stockByWine[inv.wine_id] = (stockByWine[inv.wine_id] || 0) + Number(inv.quantity || 0);
  }

  const wines = winesRaw.map(w => ({
    ...w,
    producer_name: prodMap[w.producer_id] || null,
    total_stock: stockByWine[w.id] || 0,
  }));
  const wineMap = Object.fromEntries(wines.map(w => [w.id, w]));

  const inventory = invRaw
    .filter(i => whMap[i.warehouse_id] && wineMap[i.wine_id])
    .map(i => {
      const w = wineMap[i.wine_id];
      return {
        warehouse_id: i.warehouse_id,
        wine_id: i.wine_id,
        quantity: i.quantity,
        warehouse_name: whMap[i.warehouse_id],
        code: w.code,
        rack_number: w.rack_number || '',
        wine_name: w.name,
        vintage: w.vintage,
        category: w.category,
        cost_price: w.cost_price,
        sell_price: w.sell_price,
        min_stock: w.min_stock,
        producer_name: w.producer_name,
      };
    })
    .sort((a, b) => a.warehouse_id - b.warehouse_id || a.wine_name.localeCompare(b.wine_name));

  const itemsByMv = {};
  for (const it of mvItems) {
    (itemsByMv[it.movement_id] ||= []).push(it);
  }
  const movements = movementsRaw.map(m => {
    const items = itemsByMv[m.id] || [];
    return {
      ...m,
      warehouse_name: whMap[m.warehouse_id] || '',
      items_count: items.length,
      total_qty: items.reduce((s, it) => s + Number(it.quantity || 0), 0),
      items,
    };
  });

  const result = { company, warehouses, producers, allergens, wines, inventory, movements, audit_logs: auditLogs, leads };
  bootstrapCache = { data: result, ts: Date.now() };
  return result;
}

async function getIpadMenu(db) {
  const now = Date.now();
  if (ipadCache.data && now - ipadCache.ts < CACHE_TTL_MS) {
    return ipadCache.data;
  }
  const noId = { projection: { _id: 0 } };
  const [company, producers, winesRaw, invRaw] = await Promise.all([
    db.collection('company_settings').findOne({ id: 1 }, { projection: { _id: 0, hotel_name: 1 } }),
    db.collection('producers').find({}, { projection: { _id: 0, id: 1, name: 1, region: 1, country: 1 } }).sort({ name: 1 }).toArray(),
    db.collection('wines').find({ active_on_list: { $ne: 0 } }, noId).sort({ name: 1 }).toArray(),
    db.collection('inventory').find({}, { projection: { _id: 0, wine_id: 1, quantity: 1 } }).toArray(),
  ]);
  const prodMap = Object.fromEntries(producers.map(p => [p.id, p.name]));
  const stockByWine = {};
  for (const inv of invRaw) {
    stockByWine[inv.wine_id] = (stockByWine[inv.wine_id] || 0) + Number(inv.quantity || 0);
  }
  const wines = winesRaw
    .map(w => ({
      id: w.id,
      name: w.name,
      vintage: w.vintage,
      category: w.category,
      format_ml: w.format_ml,
      region: w.region,
      grape: w.grape,
      alcohol: w.alcohol,
      tasting_notes: w.tasting_notes,
      pairings: w.pairings,
      image_url: w.image_url,
      sell_price: w.sell_price,
      glass_price: w.glass_price,
      allergens: w.allergens,
      notes: w.notes,
      active_on_list: w.active_on_list,
      producer_name: prodMap[w.producer_id] || null,
      total_stock: stockByWine[w.id] || 0,
    }))
    .filter(w => w.total_stock > 0);
  const result = { company: company || { hotel_name: 'MIRAMONTI Boutique Hotel' }, producers, wines };
  ipadCache = { data: result, ts: Date.now() };
  return result;
}

export default async function handler(req, res) {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;
    const method = req.method;
    const b = req.body && typeof req.body === 'object' ? req.body : {};

    if (method === 'POST' && pathname === '/api/login') {
      const loginId = String(b.email || b.username || '').trim().toLowerCase();
      const pass = String(b.password || '');
      const users = [
        {
          ids: ['kevin', 'kevin@kevmanvino.it', 'kevin@miramonti.it'],
          pass: process.env.KEVIN_PASSWORD || 'kevin2027',
          user: { name: 'Kevin', username: 'kevin' }
        },
        {
          ids: ['manjum', (process.env.STAFF_EMAIL || 'khshifat@gmail.com').toLowerCase()],
          pass: process.env.STAFF_PASSWORD || 'miramonti2027',
          user: { name: 'Manjum', username: 'manjum' }
        }
      ];
      const match = users.find(u => u.ids.includes(loginId) && u.pass === pass);
      if (match) {
        return res.status(200).json({ ok: true, user: match.user });
      }
      return res.status(401).json({ error: 'Invalid username/email or password' });
    }

    const db = await getDb();

    if (method === 'GET' && pathname === '/api/bootstrap') {
      res.setHeader('Cache-Control', 'private, max-age=5, stale-while-revalidate=30');
      return res.status(200).json(await getBootstrap(db));
    }

    if (method === 'GET' && pathname === '/api/ipad-menu') {
      res.setHeader('Cache-Control', 'public, max-age=15, stale-while-revalidate=120');
      return res.status(200).json(await getIpadMenu(db));
    }

    // Any mutating request invalidates the warm lambda read cache & logs an audit entry
    if (method !== 'GET') {
      invalidateCaches();
      const actor = String(req.headers['x-kevman-user'] || 'Staff').slice(0, 40);
      db.collection('audit_logs').insertOne({
        ts: new Date().toISOString(),
        user: actor,
        method,
        path: pathname,
        summary: b.name || b.causale || (b.delta !== undefined ? `Stock ${b.delta > 0 ? '+' : ''}${b.delta} (wine #${b.wine_id})` : (b.hotel_name || '')),
      }).catch(() => {});
    }

    if (method === 'POST' && pathname === '/api/leads') {
      const id = await nextId(db, 'leads');
      await db.collection('leads').insertOne({
        id,
        hotel_name: String(b.hotel_name || '').trim(),
        contact_name: String(b.contact_name || '').trim(),
        phone: String(b.phone || '').trim(),
        email: String(b.email || '').trim(),
        wine_labels: String(b.wine_labels || '500-1500'),
        ipads_count: String(b.ipads_count || '5-15'),
        plan: String(b.plan || 'Riserva'),
        lang: String(b.lang || 'de'),
        notes: String(b.notes || '').trim(),
        status: 'Nuovo',
        created_at: new Date().toISOString(),
      });
      return res.status(201).json({ ok: true, id });
    }
    if (method === 'PUT' && /^\/api\/leads\/\d+$/.test(pathname)) {
      const id = Number(pathname.split('/').pop());
      await db.collection('leads').updateOne({ id }, { $set: { status: String(b.status || 'Nuovo') } });
      return res.status(200).json({ ok: true });
    }
    if (method === 'DELETE' && /^\/api\/leads\/\d+$/.test(pathname)) {
      const id = Number(pathname.split('/').pop());
      await db.collection('leads').deleteOne({ id });
      return res.status(200).json({ ok: true });
    }

    if (method === 'PUT' && pathname === '/api/company') {
      await db.collection('company_settings').updateOne(
        { id: 1 },
        {
          $set: {
            hotel_name: b.hotel_name || 'Hotel Kevman',
            company_code: b.company_code || '1001',
            vat_number: b.vat_number || '',
            address: b.address || '',
            currency: b.currency || 'EUR',
          },
        },
        { upsert: true }
      );
      return res.status(200).json({ ok: true });
    }

    if (method === 'POST' && pathname === '/api/warehouses') {
      const id = await nextId(db, 'warehouses');
      await db.collection('warehouses').insertOne({
        id,
        code: (b.code || b.name || 'WH').toUpperCase().slice(0, 16),
        name: b.name,
        location: b.location || '',
        notes: b.notes || '',
      });
      return res.status(201).json({ id });
    }
    if (method === 'DELETE' && /^\/api\/warehouses\/\d+$/.test(pathname)) {
      const id = Number(pathname.split('/').pop());
      await db.collection('warehouses').deleteOne({ id });
      return res.status(200).json({ ok: true });
    }

    if (method === 'POST' && pathname === '/api/producers') {
      const id = await nextId(db, 'producers');
      await db.collection('producers').insertOne({
        id,
        name: b.name,
        region: b.region || '',
        country: b.country || 'Italia',
        notes: b.notes || '',
      });
      return res.status(201).json({ id });
    }
    if (method === 'DELETE' && /^\/api\/producers\/\d+$/.test(pathname)) {
      const id = Number(pathname.split('/').pop());
      await db.collection('producers').deleteOne({ id });
      return res.status(200).json({ ok: true });
    }

    if (method === 'POST' && pathname === '/api/allergens') {
      const id = await nextId(db, 'allergens');
      await db.collection('allergens').insertOne({
        id,
        code: String(b.code || '').toUpperCase(),
        name_it: b.name_it,
        name_en: b.name_en || b.name_it,
      });
      return res.status(201).json({ id });
    }
    if (method === 'DELETE' && /^\/api\/allergens\/\d+$/.test(pathname)) {
      const id = Number(pathname.split('/').pop());
      await db.collection('allergens').deleteOne({ id });
      return res.status(200).json({ ok: true });
    }

    if (method === 'POST' && pathname === '/api/wines') {
      let producerId = b.producer_id ? Number(b.producer_id) : null;
      if (!producerId && b.producer_name) {
        const pname = b.producer_name.trim();
        const ex = await db.collection('producers').findOne({ name: { $regex: `^${pname}$`, $options: 'i' } });
        if (ex) producerId = ex.id;
        else {
          producerId = await nextId(db, 'producers');
          await db.collection('producers').insertOne({ id: producerId, name: pname, region: b.region || '', country: 'Italia', notes: '' });
        }
      }
      const id = await nextId(db, 'wines');
      const code = (b.code || `VIN-${Date.now().toString().slice(-4)}`).trim();
      await db.collection('wines').insertOne({
        id,
        code,
        barcode: b.barcode || '',
        rack_number: b.rack_number || '',
        name: b.name,
        producer_id: producerId,
        vintage: b.vintage || '',
        category: b.category || 'Rosso',
        format_ml: Number(b.format_ml || 750),
        region: b.region || '',
        grape: b.grape || '',
        alcohol: b.alcohol || '13.5%',
        tasting_notes: b.tasting_notes || '',
        pairings: b.pairings || '',
        image_url: b.image_url || '',
        cost_price: Number(b.cost_price || 0),
        sell_price: Number(b.sell_price || 0),
        glass_price: Number(b.glass_price || 0),
        allergens: b.allergens || 'Solfiti',
        min_stock: Number(b.min_stock ?? 3),
        active_on_list: b.active_on_list === false ? 0 : 1,
        notes: b.notes || '',
      });
      if (b.initial_qty && Number(b.initial_qty) > 0 && b.warehouse_id) {
        await db.collection('inventory').updateOne(
          { warehouse_id: Number(b.warehouse_id), wine_id: id },
          { $set: { quantity: Number(b.initial_qty) } },
          { upsert: true }
        );
      }
      return res.status(201).json({ id });
    }

    if (method === 'PUT' && /^\/api\/wines\/\d+$/.test(pathname)) {
      const id = Number(pathname.split('/').pop());
      await db.collection('wines').updateOne(
        { id },
        {
          $set: {
            code: b.code,
            barcode: b.barcode || '',
            rack_number: b.rack_number || '',
            name: b.name,
            producer_id: b.producer_id ? Number(b.producer_id) : null,
            vintage: b.vintage || '',
            category: b.category || 'Rosso',
            format_ml: Number(b.format_ml || 750),
            region: b.region || '',
            grape: b.grape || '',
            alcohol: b.alcohol || '13.5%',
            tasting_notes: b.tasting_notes || '',
            pairings: b.pairings || '',
            image_url: b.image_url || '',
            cost_price: Number(b.cost_price || 0),
            sell_price: Number(b.sell_price || 0),
            glass_price: Number(b.glass_price || 0),
            allergens: b.allergens || 'Solfiti',
            min_stock: Number(b.min_stock ?? 3),
            active_on_list: b.active_on_list ? 1 : 0,
            notes: b.notes || '',
          },
        }
      );
      return res.status(200).json({ ok: true });
    }

    if (method === 'DELETE' && /^\/api\/wines\/\d+$/.test(pathname)) {
      const id = Number(pathname.split('/').pop());
      await db.collection('wines').deleteOne({ id });
      await db.collection('inventory').deleteMany({ wine_id: id });
      return res.status(200).json({ ok: true });
    }

    if (method === 'POST' && pathname === '/api/inventory/adjust') {
      await adjustInventory(db, Number(b.warehouse_id), Number(b.wine_id), Number(b.delta || 0));
      return res.status(200).json({ ok: true });
    }

    if (method === 'POST' && pathname === '/api/movements') {
      const id = await nextId(db, 'movements');
      const lastMv = await db.collection('movements').find({}).sort({ number: -1 }).limit(1).toArray();
      const maxNum = lastMv[0]?.number || 425;
      const number = b.number ? Number(b.number) : maxNum + 1;
      await db.collection('movements').insertOne({
        id,
        number,
        causale: b.causale || 'scarico mescita',
        warehouse_id: Number(b.warehouse_id),
        date: b.date || new Date().toISOString().slice(0, 10),
        note: b.note || '',
        status: 'draft',
      });
      return res.status(201).json({ id, number });
    }

    if (method === 'PUT' && /^\/api\/movements\/\d+$/.test(pathname)) {
      const id = Number(pathname.split('/').pop());
      await db.collection('movements').updateOne(
        { id },
        { $set: { causale: b.causale, warehouse_id: Number(b.warehouse_id), date: b.date, note: b.note || '' } }
      );
      return res.status(200).json({ ok: true });
    }

    if (method === 'POST' && /^\/api\/movements\/\d+\/items$/.test(pathname)) {
      const id = Number(pathname.split('/')[3]);
      const mv = await db.collection('movements').findOne({ id });
      if (!mv) return res.status(404).json({ error: 'Movement not found' });
      const lastItem = await db.collection('movement_items').find({ movement_id: id }).sort({ line_no: -1 }).limit(1).toArray();
      const maxLine = lastItem[0]?.line_no || 0;
      const wine = b.wine_id ? await db.collection('wines').findOne({ id: Number(b.wine_id) }) : null;
      const itemId = await nextId(db, 'movement_items');
      await db.collection('movement_items').insertOne({
        id: itemId,
        movement_id: id,
        line_no: maxLine + 1,
        item_type: b.item_type || 'Articolo',
        wine_id: wine?.id || null,
        code: b.code || wine?.code || 'ART',
        description: b.description || (wine ? `${wine.name}${wine.vintage ? ` (${wine.vintage})` : ''}` : 'Articolo'),
        quantity: Number(b.quantity || 1),
      });
      if (mv.status === 'confirmed' && wine?.id) {
        const sign = isOutboundCausale(mv.causale) ? -1 : 1;
        await adjustInventory(db, mv.warehouse_id, wine.id, Number(b.quantity || 1) * sign);
      }
      return res.status(201).json({ id: itemId });
    }

    if (method === 'DELETE' && /^\/api\/movements\/\d+\/items\/\d+$/.test(pathname)) {
      const parts = pathname.split('/');
      const mvId = Number(parts[3]);
      const itemId = Number(parts[5]);
      const mv = await db.collection('movements').findOne({ id: mvId });
      const item = await db.collection('movement_items').findOne({ id: itemId, movement_id: mvId });
      if (item && mv?.status === 'confirmed' && item.wine_id) {
        const reverseSign = isOutboundCausale(mv.causale) ? 1 : -1;
        await adjustInventory(db, mv.warehouse_id, item.wine_id, Number(item.quantity) * reverseSign);
      }
      await db.collection('movement_items').deleteOne({ id: itemId, movement_id: mvId });
      return res.status(200).json({ ok: true });
    }

    if (method === 'POST' && /^\/api\/movements\/\d+\/confirm$/.test(pathname)) {
      const id = Number(pathname.split('/')[3]);
      const mv = await db.collection('movements').findOne({ id });
      if (!mv) return res.status(404).json({ error: 'Movement not found' });
      if (mv.status !== 'confirmed') {
        await applyMovementStock(db, id, 1);
        await db.collection('movements').updateOne({ id }, { $set: { status: 'confirmed' } });
      }
      return res.status(200).json({ ok: true });
    }

    if (method === 'DELETE' && /^\/api\/movements\/\d+$/.test(pathname)) {
      const id = Number(pathname.split('/').pop());
      const mv = await db.collection('movements').findOne({ id });
      if (mv?.status === 'confirmed') {
        await applyMovementStock(db, id, -1);
      }
      await db.collection('movements').deleteOne({ id });
      await db.collection('movement_items').deleteMany({ movement_id: id });
      return res.status(200).json({ ok: true });
    }

    if (method === 'POST' && pathname === '/api/import') {
      const rows = Array.isArray(b.rows) ? b.rows : [];
      const firstWh = await db.collection('warehouses').find({}).sort({ id: 1 }).limit(1).toArray();
      const warehouseId = Number(b.warehouse_id || firstWh[0]?.id || 1);
      let imported = 0;
      for (const r of rows) {
        const name = String(r.name || r.descrizione || r.vino || '').trim();
        if (!name) continue;
        let producerId = null;
        const prodName = String(r.producer || r.produttore || '').trim();
        if (prodName) {
          const exP = await db.collection('producers').findOne({ name: { $regex: `^${prodName}$`, $options: 'i' } });
          if (exP) producerId = exP.id;
          else {
            producerId = await nextId(db, 'producers');
            await db.collection('producers').insertOne({ id: producerId, name: prodName, region: r.region || r.regione || '', country: 'Italia', notes: '' });
          }
        }
        const code = String(r.code || r.codice || `IMP-${Date.now().toString().slice(-4)}-${imported + 1}`).trim();
        const exW = await db.collection('wines').findOne({ code });
        let wineId;
        if (exW) {
          wineId = exW.id;
        } else {
          wineId = await nextId(db, 'wines');
          await db.collection('wines').insertOne({
            id: wineId,
            code,
            barcode: String(r.barcode || r.ean || ''),
            name,
            producer_id: producerId,
            vintage: String(r.vintage || r.annata || ''),
            category: String(r.category || r.categoria || 'Rosso'),
            format_ml: Number(r.format_ml || 750),
            region: String(r.region || r.regione || ''),
            grape: String(r.grape || r.uvaggio || ''),
            cost_price: Number(r.cost_price || r.costo || 0),
            sell_price: Number(r.sell_price || r.prezzo || 0),
            glass_price: Number(r.glass_price || r.mescita || 0),
            allergens: String(r.allergens || r.allergeni || 'Solfiti'),
            min_stock: Number(r.min_stock || 3),
            active_on_list: 1,
          });
        }
        const qty = Number(r.quantity ?? r.quantita ?? r.stock ?? 0);
        if (!Number.isNaN(qty) && qty >= 0) {
          await db.collection('inventory').updateOne(
            { warehouse_id: warehouseId, wine_id: wineId },
            { $set: { quantity: qty } },
            { upsert: true }
          );
        }
        imported++;
      }
      return res.status(200).json({ imported });
    }

    return res.status(404).json({ error: 'Not found' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}
