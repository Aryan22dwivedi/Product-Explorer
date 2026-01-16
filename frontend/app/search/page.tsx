'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import ProductCard from '../../components/ProductCard';
import { Product } from '../../types';

const fetchSearchResults = async (query: string, minPrice: number, maxPrice: number) => {
  // Construct URL with filters
  let url = `http://localhost:3000/api/search?q=${query}`;
  if (minPrice > 0) url += `&minPrice=${minPrice}`;
  if (maxPrice < 100) url += `&maxPrice=${maxPrice}`;
  
  const { data } = await axios.get<Product[]>(url);
  return data;
};

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  
  // Filter States
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [debouncedPrice, setDebouncedPrice] = useState([0, 50]);

  // Debounce slider to avoid too many API calls
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedPrice(priceRange), 500);
    return () => clearTimeout(timer);
  }, [priceRange]);

  const { data, isLoading } = useQuery({
    queryKey: ['search', query, debouncedPrice],
    queryFn: () => fetchSearchResults(query, debouncedPrice[0], debouncedPrice[1]),
    enabled: !!query,
  });

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-4">Filters</h3>
                
                {/* Price Filter */}
                <div className="mb-6">
                    <label className="text-sm text-gray-600 mb-2 block">Max Price: £{priceRange[1]}</label>
                    <input 
                        type="range" 
                        min="0" 
                        max="50" 
                        value={priceRange[1]} 
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full accent-blue-600"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                        <span>£0</span>
                        <span>£50+</span>
                    </div>
                </div>

                <div className="text-xs text-gray-400">
                    Results for "{query}"
                </div>
            </div>
        </aside>

        {/* Results Grid */}
        <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">
                Search Results {data ? `(${data.length})` : ''}
            </h1>

            {isLoading ? (
                <div className="text-gray-500">Searching...</div>
            ) : data?.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
                    <p className="text-gray-500">No books found matching "{query}"</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data?.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
      </div>
    </main>
  );
}