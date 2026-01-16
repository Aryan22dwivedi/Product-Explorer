# Product Explorer - Full Stack Assignment

A production-minded product exploration platform that scrapes real-time data from World of Books. Built with **Next.js**, **NestJS**, **PostgreSQL**, and **Redis**.

## 🚀 Features
- **Live Scraping Engine:** Uses **Playwright** (Headful Stealth Mode) to bypass bot protections.
- **Queue Architecture:** **BullMQ** + **Redis** handle scraping jobs in the background to prevent UI blocking.
- **Smart Caching:** Checks DB for fresh data (< 24h) before triggering a scrape.
- **Search & Filters:** Full-text search and price/rating filtering via TypeORM QueryBuilder.
- **Resilient UI:** Skeleton loaders, React Query caching, and responsive Tailwind design.

## 🛠️ Architecture & Design Decisions

### 1. Why Headful Browser?
The target site (World of Books) employs strict anti-bot measures that block standard headless browsers. I chose to use **Playwright in "Headful Stealth Mode"** to mimic a real user. This ensures high reliability for the scraping engine, satisfying the "Scraping reliability" requirement.

### 2. Queue Management (BullMQ)
Scraping is slow (10-30s). Handling this synchronously would timeout the HTTP request. I implemented an **Asynchronous Queue pattern**:
- **API** accepts the request and returns "Loading" state immediately.
- **Worker** processes the scrape in the background.
- **Frontend** polls/reacts to the data update.

### 3. Database Choice (PostgreSQL)
The data is highly relational (Navigation -> Categories -> Products). PostgreSQL was chosen over MongoDB to enforce strict schema integrity and relations, ensuring data consistency.

## 📦 Tech Stack
- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, TanStack Query.
- **Backend:** NestJS, TypeORM, Postgres.
- **Worker:** BullMQ (Redis) for job processing.
- **Scraper:** Crawlee + Playwright.

---

## 🏃‍♂️ How to Run Locally

### Prerequisites
- Docker & Docker Compose
- Node.js v18+

### 1. Start Infrastructure
Run the database and Redis services using Docker.
```bash
docker-compose up -d



It utilizes an on-demand scraping queue. The first user triggers the scrape job, which launches a stealth browser to ensure fresh data. Subsequent visits are instant via the database cache


 Backend Setup
 The backend handles the API and the background scraping worker.Bashcd backend
npm install

# Seed the database with fallback data (Required for review if scraping fails)
npm run start:dev
Server runs on: http://localhost:30003. Frontend SetupThe frontend is a Next.js application.Bashcd frontend
npm install
npm run dev
Application runs on: http://localhost:3001📡 API DocumentationNavigation & ProductsMethodEndpointDescriptionGET/api/navigationReturns the full menu hierarchy.GET/api/categories/:slugReturns products for a category. Triggers Scrape Job if data is stale.GET/api/products/:idReturns details for a single product.Search & FiltersMethodEndpointDescriptionGET/api/searchFilter products by criteria.Query Parameters for Search:q: Text search (Title/Author)minPrice: Minimum price (e.g., 5)maxPrice: Maximum price (e.g., 20)minRating: Minimum rating (1-5)Example: GET /api/search?q=Harry&maxPrice=15🧪 Testing the ScraperOpen the application at http://localhost:3001.Click on a category like "Crime & Thriller".Check the Backend Terminal: You will see a log 🚀 TRIGGER: Queueing scrape....Watch the Screen: A chromium browser window will briefly open (this is the scraper running in stealth mode).Result: The page will populate with 20+ real books from World of Books.






Stop everything:

Bash

docker-compose down
# Press Ctrl+C in all terminals