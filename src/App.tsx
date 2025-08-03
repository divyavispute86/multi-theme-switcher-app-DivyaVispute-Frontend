import React, { useContext, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import { ThemeContext } from './context/ThemeContext';
import ThemeSwitcher from './components/ThemeSwitcher';

const navItems = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/about', label: 'About', icon: 'ℹ️' },
  { to: '/contact', label: 'Contact', icon: '✉️' },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  return (
    <aside className="theme2-sidebar fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col py-10 px-6 shadow-2xl z-20">
      <div className="mb-12 flex flex-col items-center gap-2">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-teal-400 to-blue-600 flex items-center justify-center shadow-lg">
          <span className="text-white text-3xl font-bold">T</span>
        </div>
        <span className="text-2xl font-serif font-bold tracking-wide mt-2">ThemeSwitcher</span>
      </div>
      <nav className="flex flex-col gap-4 text-lg font-serif font-bold">
        {navItems.map(item => (
          <Link
            key={item.to}
            to={item.to}
            className={`nav-link flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${location.pathname === item.to ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 hover:text-teal-300'}`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="mt-auto pt-10 flex flex-col items-center gap-4">
        <ThemeSwitcher />
        <div className="text-xs text-gray-400 font-sans text-center">
          &copy; {new Date().getFullYear()} ThemeSwitcher
        </div>
      </div>
    </aside>
  );
};

const App: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    document.body.className = '';
    document.body.classList.add(theme);
  }, [theme]);

  if (theme === 'theme2') {
    // Theme 2: Dark mode with sidebar layout
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 ml-64 bg-gray-900">
          <main className="p-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
        </div>
      </div>
    );
  }

  // Theme 1 & 3: Topbar layout with proper padding
  return (
    <>
      <Header />
      <main className="pt-24 px-4 pb-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </>
  );
};

export default App;
