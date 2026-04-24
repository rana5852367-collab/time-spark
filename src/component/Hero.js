"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: "The Stellar Series",
    subtitle: "Precision meets celestial elegance.",
    // Using high-quality watch images better suited for the left-aligned text
    image: "https://images.unsplash.com/photo-1619229666799-24627902d9f1?q=80&w=2070&auto=format&fit=crop", 
    cta: "Explore Collection"
  },
  {
    id: 2,
    title: "Modern Heritage",
    subtitle: "A legacy redefined for the new era.",
    image: "https://images.unsplash.com/photo-1618196395751-0309e3e7f65e?q=80&w=2070&auto=format&fit=crop",
    cta: "View Heritage"
  },
  {
    id: 3,
    title: "Pure Chronos",
    subtitle: "Minimalist design, maximum impact.",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595dd?auto=format&fit=crop&q=80",
    cta: "Shop Minimal"
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  // --- FIX: Correct Auto-play Loop implementation ---
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000); // Change image every 6 seconds
    return () => clearInterval(timer); // Clean up on unmount or slide change
  }, [current]); // Dependency array ensures timer resets when manual nav happens
  // --------------------------------------------------

  return (
    <section className="relative h-screen w-full overflow-hidden bg-white">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="relative h-full w-full"
        >
          {/* Background Image with subtle zoom */}
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 8 }}
            className="absolute inset-0 z-0"
          >
            <img 
              src={slides[current].image} 
              alt={slides[current].title}
              className="h-full w-full object-cover opacity-90" 
            />
            {/* Soft white gradient overlay for readability - IMPORTANT for UI */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-transparent to-transparent" />
          </motion.div>

          {/* Content - Original UI, left-aligned */}
          <div className="relative z-10 flex h-full items-center px-6 md:px-20 lg:px-32">
            <div className="max-w-2xl">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-[12px] uppercase tracking-[0.5em] text-gray-500 font-medium mb-4 block"
              >
                Time Spark Exclusive
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-5xl md:text-7xl font-light tracking-tight text-black mb-6 leading-tight"
              >
                {slides[current].title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-lg text-gray-600 mb-10 font-light max-w-md leading-relaxed"
              >
                {slides[current].subtitle}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                <button className="px-10 py-4 border border-black text-black text-[11px] uppercase tracking-[0.3em] hover:bg-black hover:text-white transition-all duration-500">
                  {slides[current].cta}
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls - Counting number removed, spacing adjusted */}
      <div className="absolute bottom-10 right-10 z-20 flex items-center space-x-3">
        <button 
          onClick={prevSlide}
          className="p-3 border border-gray-200 rounded-full text-black hover:bg-black hover:text-white transition-all duration-300"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        {/* --- Counting Number REMOVED here --- */}
        <button 
          onClick={nextSlide}
          className="p-3 border border-gray-200 rounded-full text-black hover:bg-black hover:text-white transition-all duration-300"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* --- Progress Bar (loading line) REMOVED here --- */}
    </section>
  );
};

export default Hero;