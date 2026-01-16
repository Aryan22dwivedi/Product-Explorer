'use client';

import Navbar from '../../components/Navbar';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About Product Explorer</h1>
          
          <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
            <p className="text-lg">
              This project is a full-stack product exploration platform built as a technical assignment. 
              It demonstrates a robust architecture for scraping, storing, and displaying e-commerce data in real-time.
            </p>

            <hr className="border-gray-100" />

            <h3 className="text-xl font-bold text-gray-900">Tech Stack</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Frontend:</strong> Next.js (App Router), TypeScript, Tailwind CSS, React Query</li>
              <li><strong>Backend:</strong> NestJS, TypeORM, Postgres</li>
              <li><strong>Scraping:</strong> Crawlee + Playwright (Headful mode for bypass)</li>
              <li><strong>Queue:</strong> BullMQ + Redis</li>
            </ul>

            <h3 className="text-xl font-bold text-gray-900">Key Features</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li> <strong>Live Scraping:</strong> Triggers real-time scrapes when data is stale.</li>
              <li> <strong>Queue System:</strong> Background processing ensures the UI never freezes.</li>
              <li> <strong>Search & Filter:</strong> Find books by title or filter by price range.</li>
              <li> <strong>Anti-Bot Bypass:</strong> Uses stealth browser automation to handle protections.</li>
            </ul>

            <hr className="border-gray-100" />

            <h3 className="text-xl font-bold text-gray-900">Contact</h3>
            <p>
              Built by <strong>Aryan Kumar Dwivedi</strong>.<br />
              Source code available on <a href="https://github.com/Aryan22dwivedi/Product-Explorer" className="text-blue-600 hover:underline">GitHub</a>.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
