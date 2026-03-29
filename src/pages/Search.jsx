import React, { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import MovieCard from '../components/MovieCard';
import moviesData from '../data/movies.json';

const Search = () => {
  const [query, setQuery] = useState('');

  const filteredMovies = moviesData.filter(movie => 
    movie.title.toLowerCase().includes(query.toLowerCase()) || 
    movie.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-24 px-6 md:px-24 pb-12">
      <div className="relative mb-14 max-w-4xl mx-auto">
        <div className="absolute inset-y-0 left-0 flex items-center pl-6 pointer-events-none">
          <SearchIcon className="text-gray-400" size={26} />
        </div>
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-[#18191f] text-white text-xl rounded-xl border border-gray-700 hover:border-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 px-16 py-5 placeholder-gray-500 transition-colors outline-none shadow-2xl"
          placeholder="Movies, shows and more"
        />
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-8 text-white tracking-wide border-l-4 border-blue-500 pl-4">
          {query ? `Results for "${query}"` : 'Popular Searches'}
        </h2>
        
        {filteredMovies.length > 0 ? (
          <div className="grid flex flex-wrap gap-4 md:gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 animate-in fade-in duration-500">
            {filteredMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500 text-xl font-semibold animate-in fade-in zoom-in duration-300">
            <p>No results found for "{query}"</p>
            <p className="text-sm mt-2 font-normal text-gray-600">Try searching for something else like "Action" or "Avengers"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
