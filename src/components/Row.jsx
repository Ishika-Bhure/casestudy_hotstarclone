import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

const Row = ({ title, movies }) => {
  const rowRef = useRef(null);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth + 50 : scrollLeft + clientWidth - 50;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div className="relative mb-10 pl-6 md:pl-24">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-4 tracking-wide relative inline-block group cursor-pointer hover:text-blue-400 transition-colors">
        {title}
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
      </h2>
      
      <div className="group/row relative">
        <button 
          onClick={() => handleScroll('left')}
          className="absolute z-40 left-0 top-0 bg-black/50 hover:bg-black/80 backdrop-blur-sm w-12 h-full hidden md:group-hover/row:flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronLeft size={36} className="text-white hover:scale-125 transition-transform" />
        </button>

        <div 
          ref={rowRef}
          className="flex gap-4 md:gap-6 overflow-x-auto hide-scrollbar snap-x py-6 px-1 z-10 relative"
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        <button 
          onClick={() => handleScroll('right')}
          className="absolute z-40 right-0 top-0 bg-gradient-to-l from-[#0f1014] via-[#0f1014]/90 to-transparent hover:from-black w-20 h-full hidden md:group-hover/row:flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronRight size={36} className="text-white hover:scale-125 transition-transform absolute right-2" />
        </button>
      </div>
    </div>
  );
};

export default Row;
