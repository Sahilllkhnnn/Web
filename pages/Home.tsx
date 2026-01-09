
import React from 'react';
import Hero from '../components/Hero';
import ProductRail from '../components/ProductRail';
import { MOCK_PRODUCTS } from '../constants';

const Home: React.FC = () => {
  const trending = MOCK_PRODUCTS.filter(p => p.isTrending);
  const gaming = MOCK_PRODUCTS.filter(p => p.isGaming);
  const digital = MOCK_PRODUCTS.filter(p => p.isDigital);
  const gadgets = MOCK_PRODUCTS.filter(p => p.category === 'Smart Gadgets');
  const home = MOCK_PRODUCTS.filter(p => p.category === 'Home & Utility');

  return (
    <div className="bg-black min-h-screen">
      <Hero />
      
      <div className="relative -mt-24 z-20 space-y-4 md:space-y-8 pb-20">
        <ProductRail title="Trending Now" products={trending} />
        <ProductRail title="Gaming Universe" products={gaming} />
        
        {/* Cinematic Callout Banner */}
        <div className="px-6 md:px-16 py-8">
          <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200" 
              className="absolute inset-0 w-full h-full object-cover brightness-50 group-hover:scale-105 transition-transform duration-1000"
              alt="Ad Banner"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent p-8 md:p-12 flex flex-col justify-center">
              <span className="text-[#E50914] font-bold text-sm tracking-widest uppercase mb-2">Digital Revolution</span>
              <h2 className="text-3xl md:text-5xl font-black text-white mb-4">MASTER YOUR CRAFT</h2>
              <p className="text-gray-300 text-sm md:text-lg max-w-lg mb-6">Unlock exclusive 8K digital assets and pro masterclasses starting at just ₹199.</p>
              <button className="bg-white text-black px-8 py-3 rounded-md font-bold w-fit hover:bg-gray-200 transition-colors">Explore Assets</button>
            </div>
          </div>
        </div>

        <ProductRail title="Digital Assets" products={digital} />
        <ProductRail title="Smart Future" products={gadgets} />
        <ProductRail title="Home Cinema & Utility" products={home} />
        
        {/* Featured Video Placeholder Section */}
        <div className="px-6 md:px-16 py-12 text-center max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Designed for the Next Gen</h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Every product in MyGharStore is hand-picked to meet the highest standards of quality, design, and functionality. Join thousands of happy customers in our growing community.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8">
             <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-[#E50914]/50 transition-colors">
                <p className="text-2xl font-black text-white">50K+</p>
                <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mt-2">Active Users</p>
             </div>
             <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-[#E50914]/50 transition-colors">
                <p className="text-2xl font-black text-white">4.8/5</p>
                <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mt-2">Rating</p>
             </div>
             <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-[#E50914]/50 transition-colors">
                <p className="text-2xl font-black text-white">24/7</p>
                <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mt-2">Support</p>
             </div>
             <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-[#E50914]/50 transition-colors">
                <p className="text-2xl font-black text-white">FREE</p>
                <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mt-2">Delivery*</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
