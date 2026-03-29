import React, { useState, useEffect } from 'react';
import Banner from '../components/Banner';
import Row from '../components/Row';
import SkeletonLoader from '../components/SkeletonLoader';
import moviesData from '../data/movies.json';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [continueWatching, setContinueWatching] = useState([]);
  const [myList, setMyList] = useState([]);

  useEffect(() => {
    // Simulate network delay for skeleton loading UX
    setTimeout(() => setLoading(false), 800);

    const cw = JSON.parse(localStorage.getItem('continueWatching') || '[]');
    // eslint-disable-next-line
    setContinueWatching(cw);
    
    const ml = JSON.parse(localStorage.getItem('myList') || '[]');
    // eslint-disable-next-line
    setMyList(ml);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="w-full h-[75vh] md:h-[90vh] bg-gray-900 animate-pulse mb-[40px] md:mb-[-100px]"></div>
        <div className="relative z-20">
          <SkeletonLoader />
          <SkeletonLoader />
          <SkeletonLoader />
        </div>
      </div>
    );
  }

  const trending = moviesData.filter(m => m.category === 'Trending' || m.category === 'Action');
  const popular = moviesData.filter(m => m.category === 'Popular' || m.category === 'Comedy');
  const action = moviesData.filter(m => m.category === 'Action');
  
  return (
    <div className="min-h-screen pb-20">
      <Banner movies={moviesData} />
      
      <div className="mt-[-80px] md:mt-[-120px] relative z-20">
        {continueWatching.length > 0 && (
          <Row title="Continue Watching" movies={continueWatching} />
        )}
        {myList.length > 0 && (
          <Row title="My List" movies={myList} />
        )}
        <Row title="Latest & Trending" movies={trending} />
        <Row title="Popular Shows" movies={popular} />
        <Row title="Action Movies" movies={action} />
        <Row title="Top Picks For You" movies={[...moviesData].reverse()} />
      </div>
    </div>
  );
};

export default Home;
