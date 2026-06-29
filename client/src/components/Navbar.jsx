import React from 'react';

const Navbar = ({ onNavigate, activePage }) => {
  
  // Helper to make buttons look active or inactive
  const getBtnClass = (pageName) => {
    const base = "px-4 py-2 rounded-lg font-medium transition-all duration-200 cursor-pointer ";
    if (activePage === pageName) {
      return base + "bg-blue-600 text-white shadow-md";
    }
    return base + "text-slate-600 hover:bg-slate-100 hover:text-blue-600";
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          
          {/* Logo Area */}
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                D
              </div>
              <span className="font-bold text-xl text-slate-800 tracking-tight">DeepGuard</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-2">
            <button onClick={() => onNavigate('home')} className={getBtnClass('home')}>
              Home
            </button>
            <button onClick={() => onNavigate('about')} className={getBtnClass('about')}>
              About
            </button>
            <button onClick={() => onNavigate('research')} className={getBtnClass('research')}>
              Research
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;