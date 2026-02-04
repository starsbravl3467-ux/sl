import { motion } from 'framer-motion';
import { Mail, Send, MapPin, Globe } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export const Contact = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div>
            <h1 className={`text-4xl md:text-5xl font-bold bg-clip-text text-transparent mb-6 ${theme === 'dark' ? 'bg-gradient-to-r from-purple-400 to-pink-600' : 'bg-gradient-to-r from-purple-600 to-pink-600'}`}>
              {t('contact.title')}
            </h1>
            <p className={`text-lg leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('contact.description')}
            </p>
          </div>

          <div className="space-y-6">
            <div className={`flex items-start gap-4 p-6 rounded-2xl border shadow-sm ${theme === 'dark' ? 'bg-zinc-900/50 border-white/5' : 'bg-white/50 border-black/5'}`}>
              <div className="p-3 rounded-lg bg-purple-500/10 text-purple-500">
                <Mail size={24} />
              </div>
              <div>
                <h3 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{t('contact.email')}</h3>
                <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>starsbravl3467@gmail.com</p>
              </div>
            </div>

            <div className={`flex items-start gap-4 p-6 rounded-2xl border shadow-sm ${theme === 'dark' ? 'bg-zinc-900/50 border-white/5' : 'bg-white/50 border-black/5'}`}>
              <div className="p-3 rounded-lg bg-blue-500/10 text-blue-500">
                <Globe size={24} />
              </div>
              <div>
                <h3 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{t('contact.socials')}</h3>
                <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Telegram: @iSami2024</p>
                <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>GitHub: starsbravl3467-ux</p>
              </div>
            </div>

            <div className={`flex items-start gap-4 p-6 rounded-2xl border shadow-sm ${theme === 'dark' ? 'bg-zinc-900/50 border-white/5' : 'bg-white/50 border-black/5'}`}>
              <div className="p-3 rounded-lg bg-pink-500/10 text-pink-500">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{t('contact.locationLabel')}</h3>
                <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{t('contact.location')}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className={`p-8 rounded-3xl border shadow-lg ${theme === 'dark' ? 'bg-zinc-900 border-white/10' : 'bg-white border-black/5'}`}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{t('contact.name')}</label>
              <input
                type="text"
                id="name"
                required
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-purple-500 transition-colors ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-black'}`}
                placeholder={t('contact.name')}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{t('contact.email')}</label>
              <input
                type="email"
                id="email"
                required
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-purple-500 transition-colors ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-black'}`}
                placeholder="your@email.com"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{t('contact.message')}</label>
              <textarea
                id="message"
                required
                rows={4}
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-purple-500 transition-colors resize-none ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-black'}`}
                placeholder={t('contact.message')}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={formState !== 'idle'}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all
                ${formState === 'success' 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90'}`}
            >
              {formState === 'submitting' ? (
                t('contact.sending')
              ) : formState === 'success' ? (
                t('contact.sent')
              ) : (
                <> {t('contact.send')} <Send size={18} /></>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
