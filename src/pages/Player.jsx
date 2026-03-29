import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import moviesData from '../data/movies.json';

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const found = moviesData.find(m => m.id === parseInt(id));
    if (found) {
      // eslint-disable-next-line
      setMovie(found);
      
      let cw = JSON.parse(localStorage.getItem('continueWatching') || '[]');
      cw = cw.filter(m => m.id !== found.id);
      cw.unshift(found);
      if (cw.length > 10) cw.pop();
      localStorage.setItem('continueWatching', JSON.stringify(cw));
    }
  }, [id]);

  if (!movie) {
    return <div className="min-h-screen flex items-center justify-center bg-black">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#0f1014] text-white relative">
      <div className="absolute top-8 left-8 z-50">
        <button 
          onClick={() => navigate(-1)} 
          className="bg-black/50 p-3 rounded-full hover:bg-white/20 transition-colors backdrop-blur-md"
        >
          <ArrowLeft size={24} className="text-white" />
        </button>
      </div>
      
      <div className="w-full h-[60vh] md:h-[75vh]">
        <iframe 
          src={`${movie.trailer}?autoplay=1&rel=0&showinfo=0`} 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowFullScreen
          className="w-full h-full object-cover"
        ></iframe>
      </div>
      
      <div className="px-8 md:px-24 py-8">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">{movie.title}</h1>
        <div className="flex gap-4 items-center mb-6 text-sm text-gray-400 font-semibold border-b border-gray-800 pb-6">
          <span className="bg-white/10 px-3 py-1 rounded-sm">{movie.category}</span>
          <span>HD 4K</span>
          <span>U/A 13+</span>
        </div>
        <p className="text-gray-300 md:w-2/3 leading-relaxed text-lg tracking-wide">
          {movie.description}
        </p>
      </div>
    </div>
  );
};

export default Player;
