'use client';

import { useState } from 'react';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="w-full bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="text-2xl font-bold" style={{ fontFamily: "var(--font-title)" }}>
            House of Diams
          </div>

          {/* Navigation Links */}
          <ul className="hidden md:flex gap-8 items-center" style={{ fontFamily: "var(--font-body)" }}>
            <li>
              <a href="#features" className="hover:text-gray-600 dark:hover:text-gray-400 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#collection" className="hover:text-gray-600 dark:hover:text-gray-400 transition">
                About
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-gray-600 dark:hover:text-gray-400 transition">
                Testimonials
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-gray-600 dark:hover:text-gray-400 transition">
                Contact
              </a>
            </li>
          </ul>

          {/* CTA Button */}
          <button className="hidden md:inline-block px-6 py-2 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium hover:opacity-80 transition">
            Get Started
          </button>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden text-2xl transition-transform duration-300"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 animate-in fade-in slide-in-from-top-2 duration-300"
               style={{ 
                 animation: 'slideDown 0.3s ease-out'
               }}>
            <style jsx>{`
              @keyframes slideDown {
                from {
                  opacity: 0;
                  transform: translateY(-10px);
                }
                to {
                  opacity: 1;
                  transform: translateY(0);
                }
              }
            `}</style>
            <ul className="flex flex-col gap-4 px-4 py-4" style={{ fontFamily: "var(--font-body)" }}>
              <li>
                <a 
                  href="#features" 
                  className="block py-2 hover:text-gray-600 dark:hover:text-gray-400 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#collection" 
                  className="block py-2 hover:text-gray-600 dark:hover:text-gray-400 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About
                </a>
              </li>
              <li>
                <a 
                  href="#testimonials" 
                  className="block py-2 hover:text-gray-600 dark:hover:text-gray-400 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  className="block py-2 hover:text-gray-600 dark:hover:text-gray-400 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </a>
              </li>
              <li className="pt-2 border-t border-gray-200 dark:border-gray-800">
                <button className="w-full px-6 py-2 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium hover:opacity-80 transition">
                  Get Started
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
