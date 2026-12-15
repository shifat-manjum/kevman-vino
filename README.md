# Kevman Vino 🍷

[![CI](https://github.com/shifat-manjum/kevman-vino/actions/workflows/ci.yml/badge.svg)](https://github.com/shifat-manjum/kevman-vino/actions/workflows/ci.yml)

**Hotel Wine Cellar Management System & iPad Digital Wine List**

Kevman Vino is a lightweight, full-stack hospitality wine management platform built to manage hotel cellars, stock movements, price lists, and guest-facing iPad wine carts—without recurring SaaS licensing fees.

---

## Features

### 1. Hotel Admin Dashboard (`/`)
* **Stock Movements (`Movimenti di magazzino`):** Create, edit, and confirm cellar movements (`scarico mescita`, `scarico tavolo`, `carico fornitore`, `trasferimento`, `rettifica inventario`, `rottura / omaggio`) with automatic stock updates.
* **Multi-Warehouse Inventory (`Inventario` & `Magazzini`):** Track bottle quantities across `cantina`, `bar`, `ristorante`, or custom storage areas with quick `-1` / `+1` adjustments and low-stock bell alerts.
* **Wine Catalog & SKUs (`Elenco articoli` & `Codici articolo`):** Manage codes, EAN/barcodes, producers, vintages, categories, bottle formats, regions, grape varieties, alcohol %, allergens, tasting notes, food pairings, and bottle photos.
* **Price List & Margins (`Listino`):** Inline editing for purchase cost, menu bottle price, and by-the-glass (`mescita`) price with live markup percentages.
* **Printable & Digital Wine Lists (`Carte Vini`):** Print/PDF-ready menu export with automatic out-of-stock filtering.
* **Cellar Analytics (`Statistiche`):** Real-time bottle count, cost valuation, retail menu value, gross margin, and low-stock reorder alerts.
* **1-Click Importer (`Importa da EnoWeb`):** Bulk import wines, producers, and stock via CSV/TSV/Excel copy-paste or file upload.
* **Trilingual Interface:** Instant live switching between **Italiano (IT)**, **Deutsch (DE)**, and **English (EN)** (persisted in `localStorage`).
* **Mobile-Responsive:** Optimized for desktop, iPad, and mobile screens (including iPhone Safari).

### 2. Guest iPad Digital Wine List (`/ipad` & `/carta`)
* **Installable Fullscreen iPad App (PWA):** Includes `manifest.json`, custom app icon (`icon.svg`), and offline-resilient Service Worker (`sw.js`).
* **Real-Time Cellar Sync:** Automatically hides wines whose stock reaches `0` in the cellar.
* **Guest Navigation:**
  * Cover screen (`Fare clic per iniziare`)
  * 6-section menu: **By the Glass (`Vini al calice`)**, **By Style (`Vini per tipologia`)**, **By Region (`Vini per zona di produzione`)**, **By Producer (`Vini per produttore`)**, **By Grape (`Vini per vitigno`)**, and **Large Formats (`Grandi formati`)**.
  * Instant search (`🔍`), organic (`BIO`) badges, grape percentages, and a **Table Favorites (`♥`)** list guests can show to the sommelier.
  * Rich **Wine Detail Modal** with bottle image/artwork, producer, region, grape blend, alcohol %, allergens, tasting notes, food pairings, and bottle/glass prices.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Semantic HTML5, Modern CSS3 (Container Queries, Native `<dialog>`, `:user-invalid`), Vanilla ES Modules, PWA Service Worker |
| **Cloud Backend** | Vercel Serverless Functions (`api/index.js`) + **MongoDB Atlas** (`mongodb` driver) |
| **Local Backend** | Node.js 24+ (`local_server.mjs`) with built-in `node:sqlite` (`kevman_vino.db`) |

---

## Project Structure

```text
kevman_vino/
├── api/
│   └── index.js                 # Vercel serverless REST API (MongoDB Atlas)
├── public/
│   ├── index.html               # Admin dashboard shell
│   ├── app.js                   # Admin views, CRUD, i18n (IT/DE/EN)
│   ├── auth.js                  # Login & user session handling
│   ├── styles.css               # Barolo Burgundy & Champagne Gold theme
│   ├── ipad.html                # Guest iPad digital wine list (PWA)
│   ├── ipad.js                  # iPad navigation, search, favorites & detail modal
│   ├── manifest.json            # PWA manifest for iPad Home Screen install
│   ├── sw.js                    # Offline-capable Service Worker
│   └── icon.svg                 # Kevman Vino app icon
├── db.mjs                       # Local SQLite schema & initialization
├── local_server.mjs             # Zero-dependency local Node.js server
├── seed.json                    # Initial cellar & wine list seed data
├── import_miramonti_video.mjs   # Helper script for wine catalog seeding
├── vercel.json                  # Vercel routing & function config
└── package.json
```

---

## Getting Started

### Run Locally (Node.js 24+)
```bash
npm install
npm start
```
Then open:
* **Admin Dashboard:** `http://127.0.0.1:3456`
* **iPad Digital Wine List:** `http://127.0.0.1:3456/ipad`

### Deploy to Vercel + MongoDB Atlas
1. Connect this GitHub repository to **Vercel**.
2. Add your `MONGODB_URI` environment variable in Vercel Project Settings.
3. Deploy — `vercel.json` automatically serves `public/` and routes `/api/*` to `api/index.js`, and `/ipad` & `/carta` to `public/ipad.html`.

---

## Setting Up on Restaurant iPads
1. Open `https://<your-vercel-domain>/ipad` in **Safari** on each iPad.
2. Tap **Share → Add to Home Screen** (`Aggiungi alla schermata Home`).
3. Launch **Kevman Vino** from the Home Screen (opens 100% fullscreen without Safari bars).
4. Optional: Enable iPad **Guided Access** (`Accesso Guidato`) to lock guests inside the wine list app.
