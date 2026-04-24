"use client";
import React from 'react';
import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-black">
      {/* Background Decorative Element - Soft Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Subheading */}
          <span className="text-[10px] uppercase tracking-[0.6em] text-gray-500 font-medium">
            Limited Availability
          </span>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-6xl font-extralight tracking-tighter text-white leading-tight">
            Own a Piece of <br />
            <span className="font-normal italic serif">Horological History.</span>
          </h2>

          {/* Description */}
          <p className="text-gray-400 font-light leading-relaxed text-lg max-w-2xl mx-auto">
            Our 2026 Collection is now open for pre-order. Experience the fusion of 
            Swiss precision and contemporary soul.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 bg-white text-black text-[11px] uppercase tracking-[0.2em] font-bold transition-all hover:bg-gray-200"
            >
              Reserve Your Timepiece
            </motion.button>
            
            <button className="group flex items-center space-x-3 text-[11px] uppercase tracking-[0.2em] text-white font-medium">
              <span>View Lookbook</span>
              <div className="h-[1px] w-6 bg-white group-hover:w-12 transition-all duration-300" />
            </button>
          </div>
          
          {/* Subtle Trust Badge */}
          <div className="pt-12 flex justify-center items-center opacity-30 grayscale invert">
             <p className="text-[10px] tracking-[0.3em] text-white uppercase border-t border-white/20 pt-4">
               International Lifetime Warranty Included
             </p>
          </div>
        </motion.div>
      </div>

      {/* Decorative Corner Accents */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t border-l border-white/10 m-8 hidden md:block" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b border-r border-white/10 m-8 hidden md:block" />
    </section>
  );
};

export default CTA;