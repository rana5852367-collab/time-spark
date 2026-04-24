// components/Footer.js
import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Section */}
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-2xl font-light tracking-[0.3em] uppercase mb-6">
            Time Spark
          </h2>
          <p className="text-gray-400 text-sm font-light leading-relaxed">
            Defining precision since 1992. Our timepieces are crafted for those who value heritage and modern engineering.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-6 text-gray-200">Collections</h3>
          <ul className="space-y-4 text-sm font-light text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">The Aviator</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Ocean Diver</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Classic Heritage</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Limited Edition</a></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-6 text-gray-200">Client Service</h3>
          <ul className="space-y-4 text-sm font-light text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Watch Care Guide</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Warranty</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-6 text-gray-200">Join the Inner Circle</h3>
          <p className="text-gray-400 text-sm font-light mb-4">Subscribe for early access to new releases.</p>
          <form className="flex flex-col space-y-3">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-transparent border-b border-gray-700 py-2 text-sm focus:outline-none focus:border-white transition-colors font-light"
            />
            <button className="text-left text-xs uppercase tracking-[0.2em] font-semibold pt-2 hover:text-gray-300 transition-colors">
              Subscribe →
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex gap-6">
<FaInstagram size={18} className="text-gray-400 hover:text-white cursor-pointer" />
<FaFacebook size={18} className="text-gray-400 hover:text-white cursor-pointer" />
<FaTwitter size={18} className="text-gray-400 hover:text-white cursor-pointer" />
        </div>
        
        <p className="text-[10px] uppercase tracking-widest text-gray-500">
          © 2026 Horologe International. All Rights Reserved.
        </p>
        
        <div className="flex gap-4 text-[10px] uppercase tracking-widest text-gray-500">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;