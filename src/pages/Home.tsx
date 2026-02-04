import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Rocket, Star } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export const Home = () => {
  const { projects } = useProjects();
  const { t } = useLanguage();
  const { theme } = useTheme();
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 space-y-6"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-500 font-medium text-sm">
            {t('home.subtitle')}
          </div>
          <h1 className={`text-5xl lg:text-7xl font-bold bg-clip-text text-transparent leading-tight whitespace-pre-line ${theme === 'dark' ? 'bg-gradient-to-r from-white via-purple-200 to-purple-400' : 'bg-gradient-to-r from-purple-600 to-pink-600'}`}>
            {t('home.title')}
          </h1>
          <p className={`text-xl max-w-2xl leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('home.description')}
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link 
              to="/projects"
              className="px-8 py-4 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition-all flex items-center gap-2 shadow-lg shadow-purple-500/25 hover:scale-105 active:scale-95"
            >
              {t('home.viewWork')} <ArrowRight size={20} />
            </Link>
            <Link 
              to="/contact"
              className={`px-8 py-4 rounded-xl font-bold transition-all border hover:scale-105 active:scale-95 ${theme === 'dark' ? 'bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700' : 'bg-gray-100 text-black hover:bg-gray-200 border-gray-200'}`}
            >
              {t('home.contactMe')}
            </Link>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex-1 relative"
        >
          <div className="relative w-full aspect-square max-w-md mx-auto">
            <div className={`absolute inset-0 bg-gradient-to-tr from-purple-600 to-pink-600 rounded-full blur-[100px] animate-pulse ${theme === 'dark' ? 'opacity-30' : 'opacity-20'}`}></div>
            <div className={`relative z-10 w-full h-full backdrop-blur-xl rounded-3xl border p-8 flex items-center justify-center ${theme === 'dark' ? 'bg-zinc-900/50 border-white/10' : 'bg-white/50 border-black/5'}`}>
              <Code2 size={120} className="text-purple-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
            </div>
            
            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute -top-10 -right-10 p-4 rounded-2xl border shadow-xl ${theme === 'dark' ? 'bg-zinc-800 border-white/10' : 'bg-white border-black/5'}`}
            >
              <Rocket className="text-pink-500 mb-2" />
              <div className={`text-sm font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Fast & Modern</div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className={`absolute -bottom-10 -left-10 p-4 rounded-2xl border shadow-xl ${theme === 'dark' ? 'bg-zinc-800 border-white/10' : 'bg-white border-black/5'}`}
            >
              <Star className="text-yellow-500 mb-2" />
              <div className={`text-sm font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Creative Design</div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Featured Projects */}
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{t('home.featured')}</h2>
          <Link to="/projects" className="text-purple-500 hover:text-purple-400 flex items-center gap-1">
            {t('home.viewAll')} <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`group relative border rounded-2xl overflow-hidden hover:border-purple-500/50 transition-colors ${theme === 'dark' ? 'bg-zinc-900/50 border-white/5 shadow-none' : 'bg-white border-black/5 shadow-sm'}`}
            >
              <div className="aspect-video w-full overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>
              <div className="p-6">
                <h3 className={`text-xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{project.name}</h3>
                <p className={`text-sm mb-4 line-clamp-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{project.description}</p>
                <Link 
                  to="/projects" 
                  className="inline-flex items-center text-sm font-medium text-purple-500 group-hover:text-purple-400"
                >
                  {t('home.learnMore')} <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
