import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Createnote from './pages/Createnote';

function App() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className='flex flex-col min-h-screen bg-slate-950 text-slate-100 relative'>
      
      {/* Central Top Header with integrated Wireframe Pop-Box Dropdown */}
      <Navbar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Grid Dashboard Viewport */}
      <main className='flex-1 container mx-auto p-6 z-10'>
        <Routes>
          <Route path="/" element={<Home activeTab={activeTab} searchQuery={searchQuery} />} />
          <Route path="/create" element={<Createnote />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;