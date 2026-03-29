import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const handleWatch = (e) => {
    e.stopPropagation();
    navigate(`/player/${movie.id}`);
  };

  const handleAddToList = (e) => {
    e.stopPropagation();
    const list = JSON.parse(localStorage.getItem('myList') || '[]');
    if (!list.find(m => m.id === movie.id)) {
      localStorage.setItem('myList', JSON.stringify([...list, movie]));
    }
  };

  return (
    <motion.div 
      className="relative flex-none w-36 md:w-56 aspect-[2/3] rounded-lg overflow-hidden cursor-pointer snap-start shadow-md group"
      whileHover={{ scale: 1.15, zIndex: 30 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate(`/player/${movie.id}`)}
    >
      <img 
        src={movie.image} 
        alt={movie.title} 
        className="w-full h-full object-cover transition-transform duration-300"
        loading="lazy"
      />
      
      {/* Hover Overlay */}
      <AnimatePresence>
        {isHovered && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent flex flex-col justify-end p-4 rounded-lg border border-gray-700 shadow-2xl"
          >
            <div className="flex gap-2 mb-3">
              <button onClick={handleWatch} className="flex-1 flex items-center justify-center bg-white hover:bg-gray-200 text-black py-2 rounded-sm font-semibold transition-colors">
                <Play fill="black" size={16} className="mr-1" /> Play
              </button>
              <button onClick={handleAddToList} className="bg-gray-700 hover:bg-gray-600 p-2 rounded-sm transition-colors">
                <Plus size={16} className="text-white" />
              </button>
            </div>
            
            <h3 className="text-white font-bold text-sm mb-1 line-clamp-1">{movie.title}</h3>
            <p className="text-gray-400 text-xs mb-1">{movie.category}</p>
            <p className="text-gray-300 text-xs line-clamp-2 leading-relaxed">{movie.description}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MovieCard;
