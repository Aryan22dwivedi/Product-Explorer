'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '../../../components/Navbar';
import { Product } from '../../../types';

const fetchProduct = async (sourceId: string) => {
  const { data } = await axios.get<Product>(`http://localhost:3000/api/products/${sourceId}`);
  return data;
};

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const sourceId = params.sourceId as string;

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', sourceId],
    queryFn: () => fetchProduct(sourceId),
    enabled: !!sourceId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8 animate-pulse">
          <div className="h-96 bg-gray-200 rounded-lg mb-8"></div>
          <div className="h-8 bg-gray-200 w-1/2 mb-4"></div>
          <div className="h-4 bg-gray-200 w-full mb-2"></div>
          <div className="h-4 bg-gray-200 w-full mb-2"></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-red-500">Product not found</h2>
          <button 
            onClick={() => router.back()}
            className="mt-4 text-blue-600 hover:underline"
          >
            &larr; Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            
            {/* Left: Image */}
            <div className="flex justify-center items-start bg-gray-50 rounded-lg p-8">
              <img 
                src={product.image_url} 
                alt={product.title} 
                className="max-h-[500px] object-contain shadow-lg"
              />
            </div>

            {/* Right: Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
                <p className="text-xl text-gray-600 mt-2">by {product.author}</p>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-blue-600">£{product.price}</span>
                <div className="flex items-center text-yellow-500 bg-yellow-50 px-3 py-1 rounded-full">
                  <span className="text-lg">★ {product.rating.toFixed(1)}</span>
                  <span className="text-gray-400 text-sm ml-2">({product.reviews_count} reviews)</span>
                </div>
              </div>

              <div className="border-t border-b border-gray-100 py-6">
                <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description || "No description available for this book. This is where the scraped description would appear if we added a detail-page scraper."}
                </p>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 bg-blue-600 text-white font-bold py-4 px-6 rounded-lg hover:bg-blue-700 transition-colors">
                  Add to Cart
                </button>
                <a 
                  href={product.source_url || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 border-2 border-gray-200 text-gray-700 font-bold py-4 px-6 rounded-lg hover:bg-gray-50 transition-colors text-center flex items-center justify-center"
                >
                  View on WorldOfBooks ↗
                </a>
              </div>
              
              <div className="text-xs text-gray-400 mt-4">
                Source ID: {product.source_id} | Last Scraped: {new Date(product.last_scraped_at).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}