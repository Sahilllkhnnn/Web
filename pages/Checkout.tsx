
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Shield, CreditCard, Lock, CheckCircle2 } from 'lucide-react';

const Checkout: React.FC = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });

  const handleComplete = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
    setTimeout(() => {
      clearCart();
    }, 500);
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white px-6">
        <h2 className="text-3xl font-black mb-4">YOUR CART IS EMPTY</h2>
        <a href="#/" className="bg-[#E50914] px-8 py-3 rounded-full font-bold">GO SHOPPING</a>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pt-24 pb-20 text-white">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <h1 className="text-4xl font-black mb-12 uppercase tracking-tighter text-center">Checkout Experience</h1>
        
        {step < 3 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form Section */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-[#141414] rounded-2xl p-8 border border-white/10 space-y-6 shadow-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-[#E50914]' : 'bg-white/10'}`}>1</div>
                  <h3 className="text-xl font-bold">Shipping Information</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    type="text" placeholder="Full Name" 
                    className="bg-black border border-white/10 rounded-lg p-4 focus:border-[#E50914] outline-none transition-colors"
                    value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                  />
                  <input 
                    type="email" placeholder="Email Address" 
                    className="bg-black border border-white/10 rounded-lg p-4 focus:border-[#E50914] outline-none transition-colors"
                    value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                  />
                  <input 
                    type="text" placeholder="Phone Number" 
                    className="bg-black border border-white/10 rounded-lg p-4 focus:border-[#E50914] outline-none transition-colors"
                    value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                  />
                  <input 
                    type="text" placeholder="PIN Code" 
                    className="bg-black border border-white/10 rounded-lg p-4 focus:border-[#E50914] outline-none transition-colors"
                  />
                </div>
                <textarea 
                  placeholder="Full Address" rows={3}
                  className="w-full bg-black border border-white/10 rounded-lg p-4 focus:border-[#E50914] outline-none transition-colors"
                  value={form.address} onChange={e => setForm({...form, address: e.target.value})}
                />
              </div>

              <div className="bg-[#141414] rounded-2xl p-8 border border-white/10 space-y-6 shadow-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold bg-white/10">2</div>
                  <h3 className="text-xl font-bold">Payment Method</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button className="flex flex-col items-center gap-2 p-6 rounded-xl border border-[#E50914] bg-[#E50914]/10">
                    <CreditCard />
                    <span className="text-xs font-bold">UPI / Cards</span>
                  </button>
                  <button className="flex flex-col items-center gap-2 p-6 rounded-xl border border-white/10 bg-white/5 opacity-50">
                    <span className="text-lg font-bold">EMI</span>
                    <span className="text-xs font-bold">No Cost EMI</span>
                  </button>
                  <button className="flex flex-col items-center gap-2 p-6 rounded-xl border border-white/10 bg-white/5 opacity-50">
                    <span className="text-lg font-bold">COD</span>
                    <span className="text-xs font-bold">Cash on Delivery</span>
                  </button>
                </div>
                <div className="p-4 bg-white/5 rounded-lg flex items-center gap-3 text-sm text-gray-400">
                  <Lock size={16} />
                  Your payment is processed through a secure 256-bit encrypted gateway.
                </div>
              </div>
            </div>

            {/* Summary Section */}
            <div className="space-y-6">
              <div className="bg-[#141414] rounded-2xl p-8 border border-white/10 shadow-2xl sticky top-24">
                <h3 className="text-xl font-bold mb-6">Order Summary</h3>
                <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-400">{item.name} x {item.quantity}</span>
                      <span className="text-white font-bold">₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-6 border-t border-white/10 space-y-3">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>₹{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span className="text-[#E50914] font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold pt-4 text-white">
                    <span>Total</span>
                    <span>₹{totalPrice.toLocaleString()}</span>
                  </div>
                </div>
                <button 
                  onClick={handleComplete}
                  className="w-full bg-[#E50914] hover:bg-[#b20710] text-white py-4 rounded-xl font-bold text-lg mt-8 transition-transform hover:scale-[1.02]"
                >
                  Confirm Order
                </button>
                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-500">
                  <Shield size={14} /> 100% Secure Transaction
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-xl mx-auto text-center py-20 space-y-6 animate-fade-in">
             <div className="w-24 h-24 bg-[#E50914] rounded-full flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(229,9,20,0.5)]">
                <CheckCircle2 size={48} />
             </div>
             <h2 className="text-4xl font-black">ORDER SUCCESSFUL!</h2>
             <p className="text-gray-400 text-lg">
                Thank you for shopping with MyGharStore. Your order #MGH-94285 is being processed. 
                A confirmation email has been sent to you.
             </p>
             <div className="pt-10">
                <a href="#/" className="bg-white text-black px-12 py-4 rounded-full font-black text-xl hover:bg-gray-200 transition-colors">
                  CONTINUE SHOPPING
                </a>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
