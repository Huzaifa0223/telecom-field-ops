import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Wallet, Users, MapPin } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold">
              TF
            </div>
            <span className="text-xl font-bold tracking-tight">TelecomField</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="flex items-center space-x-2 text-gray-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-md transition-colors">
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </Link>
            <Link to="/jobs" className="flex items-center space-x-2 text-gray-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-md transition-colors">
              <MapPin size={18} />
              <span>Site Jobs</span>
            </Link>
            <Link to="/expenses" className="flex items-center space-x-2 text-gray-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-md transition-colors">
              <Wallet size={18} />
              <span>Expenses</span>
            </Link>
          </div>

          {/* User Profile (Placeholder) */}
          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-300">Admin</span>
            <div className="w-8 h-8 rounded-full bg-gray-600 border border-gray-400"></div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;