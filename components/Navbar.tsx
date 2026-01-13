
import React from 'react';

interface NavbarProps {
  onCartClick: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onCartClick, cartCount }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#" className="text-2xl font-black tracking-tighter text-slate-900">
            BS32 <span className="text-blue-600">STORE</span>
          </a>
          <div className="hidden md:flex items-center gap-6 font-medium text-slate-600">
            <a href="#men" className="hover:text-blue-600 transition-colors">Men</a>
            <a href="#women" className="hover:text-blue-600 transition-colors">Women</a>
            <a href="#new" className="hover:text-blue-600 transition-colors">New Arrivals</a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <i className="fa-solid fa-magnifying-glass text-slate-600"></i>
          </button>
          <button 
            onClick={onCartClick}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors relative"
          >
            <i className="fa-solid fa-cart-shopping text-slate-600"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
          <button className="hidden md:block bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-colors">
            Account
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
