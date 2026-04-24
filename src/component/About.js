"use client";
import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Image with Frame Detail */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 overflow-hidden bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=2070&auto=format&fit=crop" 
                alt="Watch Craftsmanship" 
                className="w-full h-[500px] md:h-[650px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Minimal Decorative Frame */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-gray-100 -z-0 hidden md:block" />
          </motion.div>

          {/* Right Side: Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col space-y-8"
          >
            <div className="space-y-4">
              <span className="text-[11px] uppercase tracking-[0.4em] text-gray-400 font-medium">
                Our Heritage
              </span>
              <h2 className="text-4xl md:text-5xl font-extralight tracking-tight text-black leading-tight">
                Crafting Time with <br /> 
                <span className="font-normal italic">Unrivaled Precision.</span>
              </h2>
            </div>

            <p className="text-gray-500 font-light leading-relaxed text-lg max-w-lg">
              Time Spark was founded on the belief that a watch is more than a tool—it is a silent witness to your journey. Every piece we create is a blend of traditional horology and modern aesthetics.
            </p>

            <p className="text-gray-500 font-light leading-relaxed text-lg max-w-lg">
              Our master watchmakers obsess over every millimeter, ensuring that each "spark" of inspiration is captured in a timeless casing of sapphire and steel.
            </p>

            <div className="pt-6">
              <button className="group flex items-center space-x-4 text-[11px] uppercase tracking-[0.3em] text-black font-bold transition-all">
                <span>Discover Our Story</span>
                <div className="h-[1px] w-8 bg-black group-hover:w-16 transition-all duration-300" />
              </button>
            </div>

            {/* Micro Stats */}
            <div className="grid grid-cols-3 gap-8 pt-12 border-t border-gray-50">
              <div>
                <h4 className="text-xl font-light text-black">1992</h4>
                <p className="text-[9px] uppercase tracking-widest text-gray-400 mt-1">Established</p>
              </div>
              <div>
                <h4 className="text-xl font-light text-black">240+</h4>
                <p className="text-[9px] uppercase tracking-widest text-gray-400 mt-1">Components</p>
              </div>
              <div>
                <h4 className="text-xl font-light text-black">Swiss</h4>
                <p className="text-[9px] uppercase tracking-widest text-gray-400 mt-1">Movement</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;