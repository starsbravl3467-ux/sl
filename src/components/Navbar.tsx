import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Code2, User, Home, Mail, LogIn, LogOut, Shield, Sun, Moon, UserPlus, Settings, Globe } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setShowSettings(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const links = [
    { path: '/', label: 'nav.home', icon: Home },
    { path: '/about', label: 'nav.about', icon: User },
    { path: '/projects', label: 'nav.projects', icon: Code2 },
    { path: '/contact', label: 'nav.contact', icon: Mail },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${theme === 'dark' ? 'bg-black/50 border-white/10' : 'bg-white/70 border-black/5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className={`flex items-center gap-2 font-bold text-xl ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
              <Code2 className="text-purple-500" />
              <span>SL</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-2
                    ${isActive(link.path) 
                      ? 'bg-purple-500/20 text-purple-500' 
                      : theme === 'dark' 
                        ? 'text-gray-300 hover:text-white hover:bg-white/10' 
                        : 'text-gray-600 hover:text-black hover:bg-black/5'}`}
                >
                  <link.icon size={16} />
                  {t(link.label)}
                </Link>
              ))}

              {isAdmin && (
                <Link
                  to="/admin"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-2
                    ${isActive('/admin') 
                      ? 'bg-red-500/20 text-red-400' 
                      : theme === 'dark'
                        ? 'text-gray-300 hover:text-white hover:bg-white/10'
                        : 'text-gray-600 hover:text-black hover:bg-black/5'}`}
                >
                  <Shield size={16} />
                  {t('nav.admin')}
                </Link>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {/* Settings Dropdown */}
            <div className="relative" ref={settingsRef}>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'text-gray-300 hover:bg-white/10' : 'text-gray-600 hover:bg-black/5'}`}
              >
                <Settings size={20} />
              </button>
              
              <AnimatePresence>
                {showSettings && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`absolute right-0 mt-2 w-48 rounded-xl shadow-lg border overflow-hidden py-2 ${theme === 'dark' ? 'bg-zinc-900 border-white/10' : 'bg-white border-black/10'}`}
                  >
                    <div className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                      {t('settings.theme')}
                    </div>
                    <button
                      onClick={toggleTheme}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 ${theme === 'dark' ? 'text-white hover:bg-white/5' : 'text-black hover:bg-gray-50'}`}
                    >
                      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                      {theme === 'dark' ? t('settings.light') : t('settings.dark')}
                    </button>
                    
                    <div className={`border-t my-2 ${theme === 'dark' ? 'border-white/10' : 'border-black/5'}`}></div>
                    
                    <div className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                      {t('settings.language')}
                    </div>
                    <button
                      onClick={() => setLanguage('en')}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2
                        ${language === 'en' ? 'text-purple-500 font-bold' : theme === 'dark' ? 'text-white' : 'text-black'}
                        ${theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}
                    >
                      <Globe size={16} /> English
                    </button>
                    <button
                      onClick={() => setLanguage('ru')}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2
                        ${language === 'ru' ? 'text-purple-500 font-bold' : theme === 'dark' ? 'text-white' : 'text-black'}
                        ${theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}
                    >
                      <Globe size={16} /> Русский
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="ml-4 flex items-center md:ml-6 gap-3">
              {user ? (
                <>
                  <Link to="/profile" className="flex items-center gap-2">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.username} className={`w-8 h-8 rounded-full border ${theme === 'dark' ? 'border-white/10' : 'border-black/10'}`} />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
                        <User size={16} />
                      </div>
                    )}
                  </Link>
                  <button
                    onClick={logout}
                    className="p-2 rounded-lg text-red-500 hover:bg-red-500/10 transition-all"
                    title={t('nav.logout')}
                  >
                    <LogOut size={20} />
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${theme === 'dark' ? 'text-gray-300 hover:bg-white/10' : 'text-gray-600 hover:bg-black/5'}`}
                  >
                    {t('nav.login')}
                  </Link>
                  <Link
                    to="/register"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-all shadow-lg shadow-purple-500/25"
                  >
                    {t('nav.register')}
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="-mr-2 flex md:hidden items-center gap-4">
             {/* Mobile Settings Toggle */}
             <button
              onClick={() => {
                setLanguage(language === 'en' ? 'ru' : 'en');
              }}
              className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'text-gray-300 hover:bg-white/10' : 'text-gray-600 hover:bg-black/5'}`}
            >
              <Globe size={20} />
            </button>
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'text-gray-300 hover:bg-white/10' : 'text-gray-600 hover:bg-black/5'}`}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none ${theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-gray-700' : 'text-gray-600 hover:text-black hover:bg-black/5'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-b overflow-hidden ${theme === 'dark' ? 'bg-zinc-900 border-white/10' : 'bg-white border-black/5'}`}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {user && (
                 <Link
                 to="/profile"
                 onClick={() => setIsOpen(false)}
                 className={`px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 ${theme === 'dark' ? 'text-gray-300 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-black hover:bg-black/5'}`}
               >
                 <User size={16} />
                 {t('nav.profile')} ({user.username})
               </Link>
              )}
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium flex items-center gap-2
                    ${isActive(link.path)
                      ? 'bg-purple-500/20 text-purple-500'
                      : theme === 'dark' 
                        ? 'text-gray-300 hover:text-white hover:bg-white/10'
                        : 'text-gray-600 hover:text-black hover:bg-black/5'}`}
                >
                  <link.icon size={16} />
                  {t(link.label)}
                </Link>
              ))}
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium bg-red-500/10 text-red-500 flex items-center gap-2"
                >
                  <Shield size={16} />
                  {t('nav.admin')}
                </Link>
              )}
              {user ? (
                <button
                  onClick={() => { logout(); setIsOpen(false); }}
                  className={`w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-500 flex items-center gap-2 ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
                >
                  <LogOut size={16} />
                  {t('nav.logout')}
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 ${theme === 'dark' ? 'text-gray-300 hover:bg-white/10' : 'text-gray-600 hover:bg-black/5'}`}
                  >
                    <LogIn size={16} />
                    {t('nav.login')}
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-purple-500 flex items-center gap-2"
                  >
                    <UserPlus size={16} />
                    {t('nav.register')}
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
