"use client";
import React from 'react';
import { motion } from 'framer-motion';

const categories = [
  {
    id: 1,
    title: "Heritage",
    subtitle: "The Archive Collection",
    price: "From $2,400",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Maritime",
    subtitle: "Diver Professional",
    price: "From $1,800",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Minimalist",
    subtitle: "The Bauhaus Series",
    price: "From $850",
    image: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?q=80&w=1935&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Chronograph",
    subtitle: "Precision Racing",
    price: "From $3,200",
    image: "https://images.unsplash.com/photo-1548171916-042ad9ef578a?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Grand Complication",
    subtitle: "Master Artistry",
    price: "From $12,000",
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=1974&auto=format&fit=crop",
  }
];

const Watches = () => {
  return (
    <section className="py-24 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gray-400 font-semibold">
            Curated Selection
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-light text-black tracking-tight">
            Explore <span className="italic font-serif">Categories</span>
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 h-full md:h-[600px]">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative h-[400px] md:h-full overflow-hidden bg-gray-200 cursor-pointer"
            >
              {/* Image Overlay/Background */}
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-in-out"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <span className="text-[9px] uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity duration-500 mb-2">
                  {cat.price}
                </span>
                <h3 className="text-2xl font-light tracking-tight mb-1">
                  {cat.title}
                </h3>
                <p className="text-[11px] font-extralight uppercase tracking-widest text-gray-300">
                  {cat.subtitle}
                </p>
                
                {/* Decorative Line */}
                <div className="mt-4 h-[1px] w-0 bg-white group-hover:w-full transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Link */}
        <div className="mt-12 text-center">
            <p className="text-gray-400 text-sm font-light italic">
                Bespoke options available upon private consultation.
            </p>
        </div>
      </div>
    </section>
  );
};

export default Watches;