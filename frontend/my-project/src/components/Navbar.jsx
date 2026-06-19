import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar({ searchQuery, setSearchQuery }) {
  const location = useLocation();

  return (
    <header className="w-full bg-slate-900 border-b border-yellow-300 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      
      {/* LEFT AREA: Notebook Icon + Title (No Hamburger, No Dropdown) */}
      <div className="flex items-center gap-4 relative"> 
        
        {/* App Title & Notebook Branding */}
        <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl select-none">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-500">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
          </svg>
          <span>NoteKeeper</span>
        </Link>
      </div>

      {/* RIGHT AREA: Search Input Box + Create Note Action Link */}
      <div className="flex items-center gap-4 flex-grow max-w-xl justify-end">
        {location.pathname === "/" && (
          <div className="relative w-full max-w-md hidden sm:block">
            <span className="absolute left-3 top-2.5 text-white-500 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search thoughts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white-400 border border-white-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>
        )}

        <Link 
          to="/create" 
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-md transition-all active:scale-95"
        >
          + Create Note
        </Link>
      </div>

    </header>
  );
}

export default Navbar;