"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, User, Search, Menu, X, Globe } from 'lucide-react';

// Pass the cart length as a prop to keep the UI synced
const Header = ({ cartCount = 0 }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Men', href: '/men' },
    { name: 'Women', href: '/women' },
    { name: 'Limited Editions', href: '/limited' },
    { name: 'Journal', href: '/blog' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-700 ${
          isScrolled 
            ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-3' 
            : 'bg-transparent py-8'
        }`}
      >
        <nav className="max-w-[1800px] mx-auto px-8 md:px-12 flex items-center justify-between">
          
          {/* --- Left Section: Navigation --- */}
          <div className="hidden lg:flex items-center space-x-12">
            {navLinks.slice(0, 2).map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="group relative text-[10px] uppercase tracking-[0.3em] font-medium text-zinc-400 hover:text-white transition-colors"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <Search className="w-4 h-4 stroke-[1.5px]" />
            </button>
          </div>

          {/* --- Mobile Menu Toggle --- */}
          <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>

          {/* --- Center: Brand Logo --- */}
          <Link href="/" className="flex flex-col items-center">
           <motion.div
  className={`text-xl md:text-2xl font-extralight uppercase transition-colors duration-500 ${
    isScrolled ? 'text-white' : 'text-black'// Switch 'text-black' to whatever matches your hero
  }`}
>
  TIME<span className="font-bold">SPARK</span>
</motion.div>
            <p className="text-[7px] tracking-[0.5em] text-zinc-500 uppercase mt-1 hidden md:block">
              Swiss Manufacture
            </p>
          </Link>

          {/* --- Right Section: Actions --- */}
          <div className="flex items-center space-x-6 md:space-x-10">
            <div className="hidden lg:flex items-center space-x-12">
               {navLinks.slice(2).map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className="group relative text-[10px] uppercase tracking-[0.3em] font-medium text-zinc-400 hover:text-white transition-colors"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            <div className="flex items-center space-x-5 border-l border-white/10 pl-10">
              <Link href="/account" className="hidden md:block group">
                <User className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
              </Link>
              
              <button className="relative group p-2">
                <ShoppingCart className="w-5 h-5 md:w-4 md:h-4 text-white group-hover:scale-110 transition-transform" />
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-0 right-0 bg-white text-black text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-black"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* --- Interactive Search Bar Overlay --- */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: '80px', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="absolute top-full left-0 w-full bg-zinc-900 border-b border-white/5 overflow-hidden flex items-center px-12"
            >
              <input 
                autoFocus
                placeholder="SEARCH COLLECTIONS..." 
                className="w-full bg-transparent text-white text-xs tracking-widest outline-none uppercase font-light"
              />
              <button onClick={() => setIsSearchOpen(false)}>
                <X className="w-4 h-4 text-zinc-500 hover:text-white" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* --- Mobile Fullscreen Menu --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black z-[100] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-20">
               <div className="text-lg font-light text-white tracking-[0.4em]">TIME<span className="font-bold">SPARK</span></div>
               <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-8 h-8 text-white stroke-[1px]" />
              </button>
            </div>
            
            <div className="flex flex-col space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name}
                >
                  <Link 
                    href={link.href} 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-4xl font-serif italic text-white hover:text-zinc-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto border-t border-white/10 pt-10 flex flex-col space-y-4">
              <div className="flex items-center gap-2 text-zinc-500 text-[10px] tracking-widest">
                <Globe className="w-3 h-3" /> EN / USD
              </div>
              <Link href="/account" className="text-white text-xs tracking-widest uppercase">My Account</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;