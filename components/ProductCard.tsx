
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link 
      to={`/product/${product.id}`}
      className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="aspect-square overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.isFeatured && (
          <div className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded">
            FEATURED
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <span className="text-xs text-orange-600 font-semibold mb-1 uppercase tracking-wider">
          {product.category}
        </span>
        <h3 className="text-gray-900 font-medium text-sm sm:text-base mb-2 line-clamp-2 group-hover:text-[#f85606] transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1 mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} size={12} className="fill-yellow-400 text-yellow-400" />
          ))}
          <span className="text-[10px] text-gray-400 ml-1">(42)</span>
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div className="text-xl font-bold text-[#f85606]">
            ${product.price.toFixed(2)}
          </div>
          <div className="text-[10px] text-gray-400 line-through mb-1">
            ${(product.price * 1.2).toFixed(2)}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
