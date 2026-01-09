
import React from 'react';
import { Play, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { MOCK_PRODUCTS } from '../constants';

const Hero: React.FC = () => {
  const { addToCart } = useCart();
  const featuredProduct = MOCK_PRODUCTS[0];

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <img 
        src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=1920" 
        alt="Hero Banner" 
        className="absolute inset-0 w-full h-full object-cover brightness-50"
      />
      
      {/* Gradients */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end pb-24 px-6 md:px-16 space-y-4 max-w-4xl animate-fade-in">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-[#E50914] text-white px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase rounded">Exclusive</span>
          <span className="text-gray-300 text-xs font-bold uppercase tracking-widest">Premium Collection</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white leading-tight drop-shadow-2xl">
          UPGRADE YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">LIFESTYLE.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl font-light leading-relaxed">
          Discover the future of living with our cinematic collection of premium gadgets, high-end gaming gear, and smart home solutions. Immersive quality meets 3D design.
        </p>
        
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <button 
            onClick={() => addToCart(featuredProduct)}
            className="bg-[#E50914] hover:bg-[#b20710] text-white px-8 py-3 rounded-md flex items-center gap-2 font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl"
          >
            <Play fill="white" size={20} /> Shop Featured
          </button>
          <a 
            href={`#/product/${featuredProduct.id}`}
            className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-8 py-3 rounded-md flex items-center gap-2 font-bold transition-all transform hover:scale-105 shadow-xl"
          >
            <Info size={20} /> More Info
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
