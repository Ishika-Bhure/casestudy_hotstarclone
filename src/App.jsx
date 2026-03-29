import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Search from './pages/Search';
import Player from './pages/Player';

function App() {
  return (
    <Router>
      <div className="bg-[#0f1014] text-white min-h-screen font-sans">
        <Navbar />
        <Sidebar />
        <main className="md:pl-0"> 
          {/* We do not add padding to main so Banner can be full width. 
              Rows manage their own padding. */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/player/:id" element={<Player />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
