# 📚 Product Explorer

### Real-World Full-Stack Scraping System

A **production-grade product exploration platform** that scrapes **live data from World of Books** while handling real-world constraints like anti-bot protection, slow scraping jobs, and stale data.

Built with **Next.js, NestJS, PostgreSQL, Redis**, and a **queue-driven scraping architecture**.

---

---

## ⚙️ Key Features

* **Stealth Scraping Engine**

  * Playwright running in **headful + stealth mode**
  * Mimics real user behavior to bypass bot detection

* **Asynchronous Job Processing**

  * Scraping handled via **BullMQ + Redis**
  * API never blocks, UI stays responsive

* **Smart Caching Strategy**

  * Uses cached data if < 24 hours old
  * Automatically triggers scraping only when needed

* **Search & Filtering**

  * Full-text search (Title / Author)
  * Price and rating filters

* **Production-Ready Frontend**

  * Skeleton loaders
  * React Query caching
  * Responsive Tailwind UI

---

## 🧠 Architecture Overview

```
/product-explorer
├── backend
│   ├── scraper        # Playwright + Crawlee worker
│   ├── queues         # BullMQ jobs
│   ├── entities       # PostgreSQL schema
├── frontend           # Next.js App Router UI
├── docker-compose.yml # PostgreSQL + Redis
```

**Design choices**

* **Headful Playwright** → reliability over speed
* **Queue-based scraping** → scalability + UX
* **PostgreSQL** → strict relational integrity

---

## 🧱 Tech Stack

**Frontend**

* Next.js 14 (App Router)
* TypeScript
* Tailwind CSS
* TanStack React Query

**Backend**

* NestJS
* TypeORM
* PostgreSQL

**Async & Infrastructure**

* BullMQ
* Redis
* Docker

**Scraping**

* Crawlee
* Playwright (Headful Stealth Mode)

---

## 🏃 Run Locally

### Prerequisites

* Docker & Docker Compose
* Node.js v18+

### Start Infrastructure

```bash
docker-compose up -d
```

### Backend

```bash
cd backend
npm install
npm run start:dev
```

Runs on **[http://localhost:3000](http://localhost:3000)**

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on **[http://localhost:3001](http://localhost:3001)**

---

## 🧪 Scraper in Action

1. Open the app
2. Click on (books or fiction) next to search bar
3. click on category (e.g. *Crime & Thriller*)
4. Backend logs show:

   ```
   🚀 TRIGGER: Queueing scrape...
   ```
   wait untill it complety scrap from site 
5. A Chromium window opens briefly (stealth scrape)
6. UI updates with **live book data**

---

## 📡 API Snapshot

| Method | Endpoint                | Description                     |
| ------ | ----------------------- | ------------------------------- |
| GET    | `/api/navigation`       | Navigation hierarchy            |
| GET    | `/api/categories/:slug` | Products (auto-scrape if stale) |
| GET    | `/api/products/:id`     | Product details                 |
| GET    | `/api/search`           | Search & filters                |

Example:

```
/api/search?q=Harry&maxPrice=15
```

---

## 🎯 What This Demonstrates

* Real-world scraping reliability
* Non-blocking system design
* Clean backend / frontend separation
* Production-oriented decision making

This is **not a toy scraper**.
It’s built the way scraping systems actually need to be built.

---
