import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Banner = ({ movies }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!movies || movies.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [movies]);

  if (!movies || movies.length === 0) return null;

  const movie = movies[currentIndex];

  return (
    <div className="relative w-full h-[75vh] md:h-[90vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img 
            src={movie.banner || movie.image} 
            alt={movie.title} 
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>
      
      {/* Gradients for matching Hotstar overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f1014] via-[#0f1014]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f1014] via-[#0f1014]/60 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-[10%] left-6 md:left-24 max-w-2xl z-10 flex flex-col gap-4">
        <AnimatePresence mode="wait">
          <motion.h1 
            key={movie.title}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold text-white tracking-tighter"
          >
            {movie.title}
          </motion.h1>
        </AnimatePresence>
        
        <AnimatePresence mode="wait">
          <motion.p 
            key={movie.description}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-gray-300 text-sm md:text-lg font-medium line-clamp-3 md:line-clamp-none max-w-xl"
          >
            {movie.description}
          </motion.p>
        </AnimatePresence>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex gap-4 mt-4"
        >
          <Link to={`/player/${movie.id}`}>
            <button className="flex items-center gap-2 bg-white text-black px-6 md:px-10 py-3 rounded-md font-bold hover:bg-white/80 transition-colors shadow-lg">
              <Play fill="black" size={22} />
              <span className="text-lg">Watch Now</span>
            </button>
          </Link>
          <button 
            className="flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-md font-bold hover:bg-white/30 transition-colors"
            onClick={() => {
              const list = JSON.parse(localStorage.getItem('myList') || '[]');
              if(!list.find(m => m.id === movie.id)) {
                localStorage.setItem('myList', JSON.stringify([...list, movie]));
              }
            }}
          >
            <Plus size={22} className="text-white" />
            <span className="text-lg hidden md:block">Add to List</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Banner;
