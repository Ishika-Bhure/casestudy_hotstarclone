import React from 'react';

const SkeletonLoader = () => {
  return (
    <div className="relative mb-10 pl-6 md:pl-24 animate-pulse">
      <div className="h-6 w-48 bg-gray-800 rounded mb-4"></div>
      
      <div className="flex gap-4 md:gap-6 overflow-x-hidden py-4">
        {[1, 2, 3, 4, 5, 6].map((key) => (
          <div 
            key={key} 
            className="flex-none w-36 md:w-56 aspect-[2/3] bg-gray-800 rounded-lg shadow-md"
          ></div>
        ))}
      </div>
    </div>
  );
};

export default SkeletonLoader;
