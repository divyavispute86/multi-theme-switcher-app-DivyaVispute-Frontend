import React from 'react';
import { Link } from 'react-router-dom';
import ThemeSwitcher from './ThemeSwitcher';

const Header: React.FC = () => {
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-white shadow-md fixed top-0 left-0 right-0 z-10">
      <div className="flex gap-6 items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">T</span>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            ThemeSwitcher
          </h1>
        </div>
        <nav className="flex gap-6">
          <Link to="/" className="nav-link font-medium">Home</Link>
          <Link to="/about" className="nav-link font-medium">About</Link>
          <Link to="/contact" className="nav-link font-medium">Contact</Link>
        </nav>
      </div>
      <ThemeSwitcher />
    </header>
  );
};

export default Header;
