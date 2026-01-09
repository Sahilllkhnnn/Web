
import React from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer: React.FC = () => {
  const { isCartOpen, setCartOpen, cart, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={() => setCartOpen(false)}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#0f0f0f] h-full shadow-[0_0_50px_rgba(0,0,0,0.8)] border-l border-white/10 flex flex-col transform transition-transform animate-fade-in">
        <div className="p-6 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-[#E50914]" />
            <h2 className="text-xl font-bold text-white">My Cart</h2>
          </div>
          <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
              <ShoppingBag size={64} className="text-gray-600" />
              <p className="text-gray-400">Your cart is empty.</p>
              <button 
                onClick={() => setCartOpen(false)}
                className="bg-white/10 text-white px-6 py-2 rounded-full text-sm font-bold"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 group">
                <div className="w-20 h-28 flex-none rounded-md overflow-hidden bg-white/5">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-white text-sm line-clamp-1">{item.name}</h3>
                    <p className="text-[#E50914] font-bold text-sm">₹{item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 bg-white/5 rounded-full px-3 py-1 border border-white/10">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-white text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-600 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-black/40 border-t border-white/10 space-y-4">
            <div className="flex justify-between items-center text-gray-400 text-sm">
              <span>Subtotal</span>
              <span>₹{totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-white font-bold text-lg">
              <span>Total</span>
              <span>₹{totalPrice.toLocaleString()}</span>
            </div>
            <a 
              href="#/checkout"
              onClick={() => setCartOpen(false)}
              className="w-full bg-[#E50914] hover:bg-[#b20710] text-white py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg transition-all transform hover:scale-[1.02] shadow-2xl"
            >
              Checkout Now <ArrowRight size={20} />
            </a>
            <p className="text-[10px] text-center text-gray-500 italic">
              *Taxes and shipping calculated at checkout. Secure 256-bit SSL encrypted payment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
