import { motion } from 'framer-motion';
import { User, Code, Heart, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export const About = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();
  
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <div className="text-center space-y-4">
          <h1 className={`text-4xl md:text-5xl font-bold bg-clip-text text-transparent ${theme === 'dark' ? 'bg-gradient-to-r from-purple-400 to-pink-600' : 'bg-gradient-to-r from-purple-600 to-pink-600'}`}>
            {t('about.title')}
          </h1>
          <p className={`text-xl ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('about.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className={`p-8 rounded-2xl border space-y-4 ${theme === 'dark' ? 'bg-zinc-900/50 border-white/5 shadow-none' : 'bg-white border-black/5 shadow-sm'}`}>
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500">
              <User size={24} />
            </div>
            <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{t('about.whoAmI')}</h2>
            <p className={`leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('about.whoAmIDesc')}
            </p>
          </div>

          <div className={`p-8 rounded-2xl border space-y-4 ${theme === 'dark' ? 'bg-zinc-900/50 border-white/5 shadow-none' : 'bg-white border-black/5 shadow-sm'}`}>
            <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Code size={24} />
            </div>
            <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{t('about.whatIDo')}</h2>
            <p className={`leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('about.whatIDoDesc')}
            </p>
          </div>
        </div>

        <div className={`p-8 rounded-2xl border ${theme === 'dark' ? 'bg-gradient-to-br from-purple-900/20 to-zinc-900 border-purple-500/20' : 'bg-gradient-to-br from-purple-100 to-white border-purple-200'}`}>
          <h2 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
            <Zap className="text-yellow-500" />
            {t('about.skills')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Game Dev', 'UI/UX', 'Git'].map((skill) => (
              <div key={skill} className={`p-3 rounded-lg text-center font-medium transition-colors ${theme === 'dark' ? 'bg-black/30 text-gray-300 hover:text-white hover:bg-purple-500/20 shadow-none' : 'bg-white/50 text-gray-700 hover:text-purple-600 hover:bg-purple-100 shadow-sm'}`}>
                {skill}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center pt-8">
          <p className={`text-2xl font-medium flex items-center justify-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
            {t('about.madeWith')} <Heart className="text-red-500 fill-red-500 animate-pulse" /> by Soul
          </p>
        </div>
      </motion.div>
    </div>
  );
};
