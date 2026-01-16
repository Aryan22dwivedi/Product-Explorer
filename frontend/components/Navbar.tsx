'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { NavigationItem } from '../types';

const fetchNavigation = async () => {
  const { data } = await axios.get<NavigationItem[]>('http://localhost:3000/api/navigation');
  return data;
};

export default function Navbar() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  
  const { data, isLoading } = useQuery({
    queryKey: ['navigation'],
    queryFn: fetchNavigation,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/search?q=${encodeURIComponent(search)}`);
    }
  };

  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-blue-400 flex-shrink-0">
          ProductExplorer
        </Link>

        {/* SEARCH BAR (Fixed Colors & No Icon) */}
        <form onSubmit={handleSearch} className="w-full max-w-md">
            <input 
                type="text" 
                placeholder="Search books, authors..." 
                className="w-full py-2 px-4 rounded-full bg-gray-100 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </form>

        {/* Navigation Links */}
        <div className="flex gap-6">
          {isLoading && <span className="text-gray-400 text-sm">Loading...</span>}
          {data?.map((nav) => (
            <div key={nav.id} className="relative group">
              <span className="cursor-pointer hover:text-blue-300 font-medium select-none">
                {nav.title}
              </span>
              <div className="absolute left-0 top-full pt-2 w-48 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto z-50">
                <div className="bg-white text-gray-800 shadow-xl rounded-md border border-gray-100 overflow-hidden">
                    {nav.categories.map((cat) => (
                    <Link 
                        key={cat.id} 
                        href={`/category/${cat.slug}`}
                        className="block px-4 py-2 hover:bg-gray-100 border-b last:border-0 text-sm"
                    >
                        {cat.title}
                    </Link>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}