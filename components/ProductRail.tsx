
import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { Product } from '../types';

interface ProductRailProps {
  title: string;
  products: Product[];
}

const ProductRail: React.FC<ProductRailProps> = ({ title, products }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group px-6 md:px-16 py-8">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="w-1.5 h-6 bg-[#E50914] rounded-full"></span>
        {title}
        <span className="text-sm font-light text-gray-500 ml-4 cursor-pointer hover:text-[#E50914] transition-colors">Explore All &gt;</span>
      </h2>
      
      <div className="relative">
        {/* Navigation Arrows */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-[-40px] top-1/2 -translate-y-1/2 z-20 bg-black/60 hover:bg-black/90 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hidden md:flex items-center justify-center border border-white/10"
        >
          <ChevronLeft size={24} />
        </button>

        <div 
          ref={scrollRef}
          className="flex gap-4 md:gap-6 overflow-x-auto hide-scrollbar scroll-smooth pb-8"
        >
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-[-40px] top-1/2 -translate-y-1/2 z-20 bg-black/60 hover:bg-black/90 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hidden md:flex items-center justify-center border border-white/10"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default ProductRail;
