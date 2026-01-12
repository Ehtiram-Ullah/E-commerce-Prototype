
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, Settings } from 'lucide-react';

const Navbar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="bg-[#f85606] text-white py-1.5 px-4 text-xs font-medium text-center hidden md:block">
        Download ZenShop App for Exclusive Deals & Vouchers!
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20 gap-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#f85606] rounded-xl flex items-center justify-center shadow-lg shadow-orange-200">
              <span className="text-white font-bold text-xl sm:text-2xl italic">Z</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight hidden sm:block">
              Zen<span className="text-[#f85606]">Shop</span>
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-grow max-w-2xl relative">
            <input
              type="text"
              placeholder="Search in ZenShop..."
              className="w-full bg-gray-100 border-none rounded-lg py-2.5 px-4 pr-10 focus:ring-2 focus:ring-[#f85606] focus:bg-white transition-all text-sm outline-none"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-[#f85606] text-white rounded-md hover:bg-[#d94a05] transition-colors">
              <Search size={18} />
            </button>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3 sm:gap-6">
            <Link to="/admin" className="p-2 text-gray-600 hover:text-[#f85606] transition-colors flex items-center gap-2 group">
              <Settings size={22} className="group-hover:rotate-45 transition-transform" />
              <span className="text-sm font-medium hidden lg:block">Admin</span>
            </Link>
            
            <button className="p-2 text-gray-600 hover:text-[#f85606] transition-colors relative">
              <ShoppingCart size={22} />
              <span className="absolute top-0 right-0 bg-[#f85606] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">0</span>
            </button>

            <button className="sm:hidden p-2 text-gray-600">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

// Simple wrapper for lucide-react if needed (but imported directly above)
export default Navbar;
