
import React from 'react';
import { Star, Plus, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative flex-none w-[220px] md:w-[280px] transition-all duration-300 ease-in-out hover:z-10 hover:scale-110">
      <div className="bg-[#141414] rounded-lg overflow-hidden shadow-2xl transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(229,9,20,0.3)]">
        {/* Poster Image */}
        <div className="relative aspect-[2/3] overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Quick Add Overlay */}
          <button 
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="absolute top-4 right-4 bg-[#E50914] text-white p-2 rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl"
          >
            <Plus size={20} strokeWidth={3} />
          </button>
        </div>

        {/* Content - Revealed on Hover or always shown briefly */}
        <div className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm md:text-base font-bold text-white truncate group-hover:text-[#E50914] transition-colors">{product.name}</h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white font-bold text-lg">₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="text-gray-500 text-xs line-through">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Star size={14} fill="#E50914" color="#E50914" />
            <span className="text-xs text-[#E50914] font-bold">{product.rating}</span>
            <span className="text-[10px] text-gray-500 ml-1">({product.reviews})</span>
          </div>

          <div className="pt-2 flex gap-2">
            <a 
              href={`#/product/${product.id}`}
              className="flex-1 bg-white/10 hover:bg-white/20 text-center py-2 rounded text-xs font-bold text-white transition-colors"
            >
              Details
            </a>
            <button 
              onClick={() => addToCart(product)}
              className="px-3 bg-[#E50914] hover:bg-[#b20710] rounded text-white transition-colors"
            >
              <ShoppingCart size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
