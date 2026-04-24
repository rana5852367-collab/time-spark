"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- 1. Luxury Watch Data ---
const watches = [
  { id: 1, category: "Luxury", name: "Royal Perpetual", ref: "CHR-2025", price: 3199, description: "18k Rose Gold casing with a perpetual calendar movement.", img: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=400" },
  { id: 2, category: "Diver", name: "Deep Sea Pro", ref: "AQM-300M", price: 1890, description: "Water resistant up to 300m with a helium escape valve.", img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=400" },
  { id: 3, category: "Chronograph", name: "Viper Chrono", ref: "AV-CHR-LTD", price: 2450, description: "Precision stopwatch functionality with tachymeter scale.", img: "https://images.unsplash.com/photo-1547996160-81dfa63595dd?q=80&w=400" },
  { id: 4, category: "Skeleton", name: "Skeleton Grand", ref: "TB-SKL-22K", price: 9500, description: "Intricate hand-wound movement visible through sapphire glass.", img: "https://images.unsplash.com/photo-1508685096489-7aac29145fe0?q=80&w=400" },
  { id: 5, category: "Pilot", name: "Sky Master GMT", ref: "FLT-GMT-02", price: 2750, description: "Dual time zone tracking for the modern world traveler.", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=400" },
  { id: 6, category: "Vintage", name: "1954 Heritage", ref: "HTG-54", price: 4200, description: "A faithful recreation of our mid-century classic design.", img: "https://images.unsplash.com/photo-1619134769038-f93537233861?q=80&w=400" },
  { id: 7, category: "Dress", name: "Slim Line Elite", ref: "SLE-09", price: 1500, description: "Ultra-thin profile that slides perfectly under a tuxedo cuff.", img: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?q=80&w=400" },
  { id: 8, category: "Sport", name: "Endurance X", ref: "END-BLK", price: 950, description: "Carbon fiber reinforced case built for extreme durability.", img: "https://images.unsplash.com/photo-1622434641406-a158123450f9?q=80&w=400" },
];

const categories = ["All", "Luxury", "Diver", "Chronograph", "Skeleton", "Pilot", "Vintage", "Dress", "Sport"];

// --- 2. Main Parent Component ---
export default function LuxuryWatchStore() {
  const [cart, setCart] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [view, setView] = useState("shop");

  const addToCart = (watch) => {
    if (!cart.find((item) => item.id === watch.id)) {
      setCart([...cart, watch]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter((item) => item.id !== id));

  const handleWhatsAppCheckout = (customerData) => {
    const phoneNumber = "+923025846846";
    const total = cart.reduce((s, w) => s + w.price, 0);

    const message =
      `⌚ *OFFICIAL ORDER: TIMESPARK* ⌚\n` +
      `──────────────────────\n\n` +
      `👤 *CLIENT DETAILS*\n` +
      `• Name: ${customerData.name}\n` +
      `• Phone: ${customerData.phone}\n` +
      `• Email: ${customerData.email}\n\n` +
      `📍 *SHIPPING ADDRESS*\n` +
      `${customerData.address}\n\n` +
      `🕒 *DELIVERY PREFERENCE*\n` +
      `${customerData.deliveryTime}\n\n` +
      `📦 *TIMEPIECE SELECTION*\n` +
      cart.map((w) => `• ${w.name.toUpperCase()}\n  [${w.ref}] — $${w.price.toLocaleString()}`).join("\n\n") +
      `\n\n──────────────────────\n` +
      `💰 *TOTAL INVESTMENT: $${total.toLocaleString()}*\n` +
      `──────────────────────\n\n` +
      `💬 *CONCIERGE NOTE:* ${customerData.note || "No special instructions."}`;

    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-zinc-200">
      {view === "shop" ? (
        <ShopView
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          cart={cart}
          addToCart={addToCart}
          onGoToCheckout={() => setView("checkout")}
        />
      ) : (
        <CheckoutView
          cart={cart}
          onBack={() => setView("shop")}
          onRemove={removeFromCart}
          onFinalize={handleWhatsAppCheckout}
        />
      )}
    </div>
  );
}

// --- 3. Sub-Component: Shop View ---
function ShopView({ activeFilter, setActiveFilter, cart, addToCart, onGoToCheckout }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <header className="py-24 px-6 text-center">
        <span className="text-[10px] uppercase tracking-[0.6em] text-zinc-400 mb-4 block font-medium">
          Boutique Horlogère
        </span>
        <h1 className="text-5xl md:text-7xl font-serif mb-6 text-zinc-900 italic tracking-tight">
          The Collection
        </h1>
        <div className="w-12 h-[1px] bg-zinc-200 mx-auto" />
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-40">
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2 rounded-full text-[10px] tracking-[0.2em] uppercase transition-all duration-300 border ${
                activeFilter === cat
                  ? "bg-zinc-900 text-white border-zinc-900"
                  : "border-zinc-100 text-zinc-400 hover:border-zinc-300 hover:text-zinc-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {watches
            .filter((w) => activeFilter === "All" || w.category === activeFilter)
            .map((watch) => (
              <div key={watch.id} className="group flex flex-col">
                <div className="aspect-[4/5] overflow-hidden bg-zinc-50 mb-6 relative border border-zinc-100">
                  <img
                    src={watch.img}
                    alt={watch.name}
                    className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105"
                  />
                  <button
                    onClick={() => addToCart(watch)}
                    className="absolute bottom-0 left-0 w-full bg-zinc-900 text-white py-4 text-[10px] uppercase tracking-[0.3em] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out font-bold"
                  >
                    {cart.find((c) => c.id === watch.id) ? "In Your Bag" : "Add to Bag"}
                  </button>
                </div>
                <h3 className="text-lg font-serif text-zinc-900 tracking-tight">{watch.name}</h3>
                <p className="text-[11px] text-zinc-500 mb-3 leading-relaxed font-light">
                  {watch.description}
                </p>
                <p className="text-sm font-medium text-zinc-800 tracking-wider">
                  ${watch.price.toLocaleString()}
                </p>
              </div>
            ))}
        </div>
      </main>

      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-10 left-0 w-full flex justify-center px-6 z-50"
          >
            <button
              onClick={onGoToCheckout}
              className="bg-zinc-900 text-white px-10 py-5 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.2)] flex items-center gap-6 hover:scale-105 transition-all duration-300"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold">
                Review Selection ({cart.length})
              </span>
              <div className="w-px h-4 bg-zinc-700" />
              <span className="text-xs font-bold tracking-widest">
                ${cart.reduce((s, w) => s + w.price, 0).toLocaleString()}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// --- 4. Sub-Component: Checkout View ---
function CheckoutView({ cart, onBack, onRemove, onFinalize }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    deliveryTime: "Anytime",
    note: "",
  });

  const total = cart.reduce((s, w) => s + w.price, 0);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto px-6 py-24">
      <button
        onClick={onBack}
        className="text-zinc-400 text-[10px] uppercase tracking-[0.3em] mb-16 hover:text-zinc-900 transition-colors flex items-center gap-2"
      >
        <span className="text-lg">←</span> Return to Gallery
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-7 space-y-10">
          <h2 className="text-4xl font-serif text-zinc-900 mb-12 italic">Your Selection</h2>
          {cart.map((item) => (
            <div key={item.id} className="flex gap-8 border-b border-zinc-100 pb-8 items-center group">
              <div className="w-32 h-32 bg-zinc-50 overflow-hidden border border-zinc-100">
                <img src={item.img} className="w-full h-full object-cover opacity-80" alt={item.name} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-serif text-2xl text-zinc-900">{item.name}</h4>
                  <button onClick={() => onRemove(item.id)} className="text-zinc-300 hover:text-red-500 transition-colors">
                    <XIcon />
                  </button>
                </div>
                <p className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] mb-4">{item.ref}</p>
                <p className="text-lg font-light text-zinc-900">${item.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
          <div className="pt-6 flex justify-between items-end">
            <span className="text-zinc-400 uppercase text-[10px] tracking-[0.4em] font-medium">Subtotal</span>
            <span className="text-5xl font-serif text-zinc-900">${total.toLocaleString()}</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-zinc-50 p-10 border border-zinc-100 sticky top-32">
            <h2 className="text-sm font-bold mb-10 tracking-[0.3em] uppercase text-zinc-900">Concierge Checkout</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-[9px] uppercase tracking-[0.3em] text-zinc-400 mb-2 font-bold">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-zinc-200 py-2 outline-none focus:border-zinc-900 transition-colors text-sm" onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] uppercase tracking-[0.3em] text-zinc-400 mb-2 font-bold">Phone</label>
                  <input type="tel" className="w-full bg-transparent border-b border-zinc-200 py-2 outline-none focus:border-zinc-900 transition-colors text-sm" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label className="block text-[9px] uppercase tracking-[0.3em] text-zinc-400 mb-2 font-bold">Email</label>
                  <input type="email" className="w-full bg-transparent border-b border-zinc-200 py-2 outline-none focus:border-zinc-900 transition-colors text-sm" onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-[0.3em] text-zinc-400 mb-2 font-bold">Delivery Address</label>
                <textarea rows={2} className="w-full bg-transparent border-b border-zinc-200 py-2 outline-none focus:border-zinc-900 transition-colors text-sm resize-none" onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-[0.3em] text-zinc-400 mb-2 font-bold">Preferred Timing</label>
                <select className="w-full bg-transparent border-b border-zinc-200 py-2 outline-none focus:border-zinc-900 transition-colors text-sm" onChange={(e) => setForm({ ...form, deliveryTime: e.target.value })}>
                  <option value="Anytime">Anytime</option>
                  <option value="Morning">Morning</option>
                  <option value="Afternoon">Afternoon</option>
                  <option value="Evening">Evening</option>
                </select>
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-[0.3em] text-zinc-400 mb-2 font-bold">Instructions / Gift Note</label>
                <input type="text" placeholder="Optional" className="w-full bg-transparent border-b border-zinc-200 py-2 outline-none focus:border-zinc-900 transition-colors text-sm" onChange={(e) => setForm({ ...form, note: e.target.value })} />
              </div>
              <button disabled={!form.name || !form.phone || !form.address} onClick={() => onFinalize(form)} className="w-full bg-zinc-900 text-white py-6 mt-4 text-[10px] font-bold uppercase tracking-[0.4em] disabled:bg-zinc-200 disabled:text-zinc-400 transition-all hover:bg-zinc-800">
                Inquire via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Simple Icon Component to avoid missing imports
function XIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}