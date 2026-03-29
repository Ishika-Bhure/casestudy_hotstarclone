import React, { useState } from 'react';
import { Home, Film, Tv, PlaySquare, Search, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const navItems = [
    { name: 'My Space', icon: <User size={22} />, path: '/' },
    { name: 'Search', icon: <Search size={22} />, path: '/search' },
    { name: 'Home', icon: <Home size={22} />, path: '/' },
    { name: 'TV', icon: <Tv size={22} />, path: '/' },
    { name: 'Movies', icon: <Film size={22} />, path: '/' },
    { name: 'Sports', icon: <PlaySquare size={22} />, path: '/' },
  ];

  return (
    <div 
      className={`fixed left-0 top-0 h-full z-50 transition-all duration-300 flex flex-col items-center py-20 hidden md:flex ${isExpanded ? 'w-64 bg-gradient-to-r from-[#0f1014] to-transparent bg-opacity-95 shadow-2xl' : 'w-24 bg-transparent'}`}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="flex flex-col gap-8 w-full px-8 mt-4">
        {navItems.map((item, index) => (
          <Link 
            key={index} 
            to={item.path}
            className="flex items-center gap-6 text-gray-400 hover:text-white hover:scale-110 transition-all cursor-pointer group"
          >
            <div className="min-w-[24px] transition-transform group-hover:-translate-y-1">{item.icon}</div>
            {isExpanded && <span className="text-[17px] font-semibold tracking-wide whitespace-nowrap opacity-100 animate-in fade-in zoom-in duration-200">{item.name}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
