import React from 'react';
import { Navbar } from './Navbar';
import { CustomCursor } from './CustomCursor';
import { Github, Mail, Send } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useTheme();
  
  return (
    <div className={`min-h-screen font-sans selection:bg-purple-500 selection:text-white cursor-none transition-colors duration-300 ${theme === 'dark' ? 'bg-black text-white' : 'bg-gray-50 text-black'}`}>
      <CustomCursor />
      <div className="fixed inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-300 ${theme === 'dark' ? 'bg-[radial-gradient(circle_800px_at_100%_200px,#3b0764,transparent)] opacity-100' : 'bg-[radial-gradient(circle_800px_at_100%_200px,#d8b4fe,transparent)] opacity-30'}`}></div>
      
      <Navbar />
      
      <main className="relative z-10 pt-16 min-h-[calc(100vh-80px)]">
        {children}
      </main>
      
      <footer className={`relative z-10 border-t backdrop-blur-sm py-8 mt-12 transition-colors duration-300 ${theme === 'dark' ? 'border-white/10 bg-black/20' : 'border-black/5 bg-white/50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              © {new Date().getFullYear()} SL Portfolio. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <a href="https://github.com/starsbravl3467-ux" target="_blank" rel="noopener noreferrer" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`} title="GitHub">
                <Github size={20} />
              </a>
              <a href="https://t.me/iSami2024" target="_blank" rel="noopener noreferrer" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`} title="Telegram">
                <Send size={20} />
              </a>
              <a href="mailto:starsbravl3467@gmail.com" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`} title="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
