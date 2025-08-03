import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  // Theme-specific styling
  const getThemeSwitcherClasses = () => {
    switch (theme) {
      case 'theme2':
        return 'theme2-nav-link theme2-theme-selector bg-transparent text-white font-serif px-4 py-3 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-400 pr-8';
      case 'theme3':
        return 'bg-blue-600 text-white border-none rounded-xl px-4 py-2 text-sm font-pacifico shadow-lg';
      default:
        // Match .theme1 .nav-link: font-normal, text-base, text-gray-700, no bg, no border, no shadow, no radius
        return 'bg-transparent border-none shadow-none rounded-none font-normal text-base text-gray-700 px-2 py-1';
    }
  };

  return (
    <div className="flex items-center gap-2 relative">
      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value as any)}
        className={`theme-selector appearance-none cursor-pointer ${getThemeSwitcherClasses()}`}
      >
        <option value="theme1">☀️ Default Theme</option>
        <option value="theme2">🌙 Dark Sidebar</option>
        <option value="theme3">🎨 Colorful Grid</option>
      </select>
    </div>
  );
};

export default ThemeSwitcher;