import Link from 'next/link';
import { Product } from '../types';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.source_id}`} className="group">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
        {/* Image Container */}
        <div className="relative h-64 w-full bg-gray-100 flex items-center justify-center">
          {/* We use standard img for simplicity with external URLs, or Next/Image if you configure domains */}
          <img 
            src={product.image_url} 
            alt={product.title}
            className="h-full w-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 line-clamp-2 min-h-[3rem]">
            {product.title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{product.author}</p>
          
          <div className="mt-3 flex items-center justify-between">
            <span className="text-lg font-bold text-blue-600">
              £{product.price}
            </span>
            <div className="flex items-center text-yellow-500 text-sm">
              ★ {product.rating} <span className="text-gray-400 ml-1">({product.reviews_count})</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}