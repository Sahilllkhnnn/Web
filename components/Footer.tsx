
import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-20 pb-10 px-6 md:px-16 border-t border-white/5">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
        <div className="col-span-2">
          <h2 className="text-3xl font-black text-[#E50914] tracking-tighter mb-6 uppercase">MyGharStore</h2>
          <p className="text-gray-500 max-w-sm leading-relaxed text-sm mb-8">
            The global premium brand for high-end electronics, gaming peripherals, and smart lifestyle products. Elevating your home with cinematic design.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#E50914] transition-all">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#E50914] transition-all">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#E50914] transition-all">
              <Youtube size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Shop</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Trending Now</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Gaming Essentials</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Smart Gadgets</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Digital Assets</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Support</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Return Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Newsletter</h4>
          <p className="text-gray-500 text-xs mb-4">Get exclusive deals and early access to drops.</p>
          <div className="flex bg-white/5 p-1 rounded-md border border-white/10">
            <input type="email" placeholder="Email address" className="bg-transparent border-none text-xs px-2 py-2 w-full text-white focus:outline-none" />
            <button className="bg-[#E50914] text-white p-2 rounded">
              <Mail size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 uppercase tracking-[2px]">
        <p>&copy; 2024 MyGharStore India. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-gray-400">Privacy Policy</a>
          <a href="#" className="hover:text-gray-400">Terms of Service</a>
          <a href="#" className="hover:text-gray-400">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
