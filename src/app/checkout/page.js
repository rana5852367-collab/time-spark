"use client";
import React, { useState } from 'react';

// Elegant Watch-focused Checkout
export default function WatchCheckout() {
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' });

  // Luxury Watch Cart Mockup
  const cartItems = [
    { 
      id: 1, 
      name: "Heritage Chronograph", 
      price: 1250, 
      size: "41mm", 
      movement: "Automatic",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=200"
    }
  ];

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  const sendToWhatsApp = () => {
    const businessNumber = "1234567890"; 
    
    // Formatting for a "Premium" Order Look
    const itemsString = cartItems.map(item => 
      `⌚ *${item.name}*\n   └ Size: ${item.size} | Movement: ${item.movement}\n   └ Price: $${item.price.toLocaleString()}`
    ).join("\n\n");

    const message = 
      `✨ *NEW WATCH ENQUIRY* ✨\n\n` +
      `👤 *Client:* ${customer.name}\n` +
      `📞 *Contact:* ${customer.phone}\n` +
      `📍 *Shipping:* ${customer.address}\n\n` +
      `📦 *Order Details:*\n${itemsString}\n\n` +
      `💎 *Grand Total: $${total.toLocaleString()}*\n\n` +
      `_Please confirm availability for this timepiece._`;

    window.open(`https://wa.me/${businessNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4 font-serif">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left: Summary */}
        <div className="bg-white p-8 shadow-sm border border-stone-200">
          <h2 className="text-2xl mb-6 uppercase tracking-widest text-stone-800">Your Selection</h2>
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-4 mb-6 items-center">
              <img src={item.image} alt={item.name} className="w-20 h-24 object-cover grayscale-[20%]" />
              <div>
                <h3 className="font-bold text-stone-900">{item.name}</h3>
                <p className="text-sm text-stone-500">{item.size} • {item.movement}</p>
                <p className="mt-1 text-stone-800 font-medium">${item.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
          <div className="border-t pt-4 mt-4">
            <div className="flex justify-between text-xl font-light italic">
              <span>Total Amount</span>
              <span>${total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Right: Checkout Form */}
        <div className="bg-stone-900 text-stone-100 p-8 shadow-xl">
          <h2 className="text-2xl mb-6 uppercase tracking-widest">Client Details</h2>
          <div className="space-y-5">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase tracking-widest text-stone-400">Full Name</label>
              <input 
                type="text" 
                className="bg-transparent border-b border-stone-700 p-2 outline-none focus:border-stone-400 transition"
                onChange={(e) => setCustomer({...customer, name: e.target.value})}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase tracking-widest text-stone-400">Contact Number</label>
              <input 
                type="text" 
                className="bg-transparent border-b border-stone-700 p-2 outline-none focus:border-stone-400 transition"
                onChange={(e) => setCustomer({...customer, phone: e.target.value})}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase tracking-widest text-stone-400">Delivery Address</label>
              <textarea 
                rows={3}
                className="bg-transparent border-b border-stone-700 p-2 outline-none focus:border-stone-400 transition"
                onChange={(e) => setCustomer({...customer, address: e.target.value})}
              />
            </div>

            <button 
              onClick={sendToWhatsApp}
              className="w-full mt-4 bg-stone-100 text-stone-900 py-4 font-bold uppercase tracking-widest hover:bg-stone-300 transition-colors"
            >
              Secure Order via WhatsApp
            </button>
            <p className="text-[10px] text-center text-stone-500 uppercase tracking-tighter">
              Authenticity Guaranteed • Worldwide Secure Shipping
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}