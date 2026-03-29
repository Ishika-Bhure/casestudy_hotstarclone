import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-[#0f1014] shadow-lg py-4' : 'bg-gradient-to-b from-black/80 to-transparent py-6'}`}>
      <div className="flex items-center justify-between px-6 md:px-24">
        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent tracking-widest">
          HOTSTAR
        </Link>
        
        <div className="flex items-center gap-6">
          <button className="hidden md:block px-4 py-1 text-sm font-semibold text-white bg-blue-600 rounded flex items-center gap-1 hover:bg-blue-700 transition">
            SUBSCRIBE
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 cursor-pointer overflow-hidden border border-gray-600 hover:border-white transition-opacity">
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
