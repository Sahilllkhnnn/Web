
import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems, setCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 py-4 flex items-center justify-between ${isScrolled ? 'bg-black/90 backdrop-blur-md shadow-2xl' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
      <div className="flex items-center gap-8">
        <a href="#/" className="text-2xl font-black text-[#E50914] tracking-tighter hover:scale-105 transition-transform uppercase">
          MyGharStore
        </a>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
          <a href="#/" className="hover:text-white transition-colors">Home</a>
          <a href="#/category/gaming" className="hover:text-white transition-colors">Gaming</a>
          <a href="#/category/digital" className="hover:text-white transition-colors">Digital</a>
          <a href="#/category/gadgets" className="hover:text-white transition-colors">Gadgets</a>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:flex items-center bg-white/10 border border-white/10 rounded-full px-4 py-1.5 focus-within:border-white/30 transition-all">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search premium products..." 
            className="bg-transparent border-none focus:outline-none text-sm ml-2 w-48 text-white placeholder:text-gray-500"
          />
        </div>
        <button onClick={() => setCartOpen(true)} className="relative group">
          <ShoppingCart size={24} className="text-gray-300 group-hover:text-white transition-colors" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#E50914] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-lg">
              {totalItems}
            </span>
          )}
        </button>
        <button className="hidden sm:block">
          <User size={24} className="text-gray-300 hover:text-white transition-colors" />
        </button>
        <button className="md:hidden">
          <Menu size={24} className="text-gray-300 hover:text-white transition-colors" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
