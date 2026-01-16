import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Welcome to Product Explorer
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Browse thousands of books scraped live from WorldOfBooks. 
          Select a category from the menu above to start exploring.
        </p>
        
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
           {/* Feature Cards */}
           <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg text-blue-600 mb-2">Live Scraping</h3>
              <p className="text-gray-500">Real-time data fetching ensuring up-to-date prices and stock.</p>
           </div>
           <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg text-blue-600 mb-2">Smart Caching</h3>
              <p className="text-gray-500">Optimized performance using Postgres & React Query.</p>
           </div>
           <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg text-blue-600 mb-2">Analytics</h3>
              <p className="text-gray-500">Track price trends and product availability instantly.</p>
           </div>
        </div>
      </div>
    </main>
  );
}