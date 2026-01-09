
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShieldCheck, Truck, RefreshCcw, Star, ShoppingCart, ArrowLeft } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const found = MOCK_PRODUCTS.find(p => p.id === id);
    if (found) setProduct(found);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[#E50914]" />
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        <a href="#/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-8 group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Store
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Images Section */}
          <div className="space-y-6">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-white/5 border border-white/10 shadow-2xl relative group">
              <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden border border-white/10 cursor-pointer hover:border-[#E50914] transition-colors">
                   <img src={`https://picsum.photos/seed/p${product.id}${i}/400/400`} alt="gallery" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              {product.isTrending && (
                <span className="bg-[#E50914]/20 text-[#E50914] text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full border border-[#E50914]/30">
                  Trending #1
                </span>
              )}
              <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={18} fill={i <= Math.floor(product.rating) ? "#E50914" : "none"} color="#E50914" />
                  ))}
                </div>
                <span className="text-gray-400 text-sm">{product.reviews} Cinematic Reviews</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-black text-white">₹{product.price.toLocaleString()}</span>
                <span className="text-xl text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                <span className="text-[#E50914] font-bold">-{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF</span>
              </div>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Free Shipping in India • 7-Day Replacement</p>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-4">
              <h4 className="text-white font-bold uppercase text-xs tracking-[2px]">Premium Features</h4>
              <ul className="grid grid-cols-2 gap-4">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300 text-sm bg-white/5 p-3 rounded-lg border border-white/10">
                    <span className="w-1.5 h-1.5 bg-[#E50914] rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 pt-4 sticky bottom-4 z-10 lg:static">
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-[#E50914] hover:bg-[#b20710] text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] shadow-[0_10px_40px_rgba(229,9,20,0.3)]"
              >
                <ShoppingCart size={24} /> ADD TO CART
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
               <div className="text-center space-y-2">
                  <Truck className="mx-auto text-gray-500" />
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Fast Delivery</p>
               </div>
               <div className="text-center space-y-2">
                  <ShieldCheck className="mx-auto text-gray-500" />
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Secure Pay</p>
               </div>
               <div className="text-center space-y-2">
                  <RefreshCcw className="mx-auto text-gray-500" />
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Replacement</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
