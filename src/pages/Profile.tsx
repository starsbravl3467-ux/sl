import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { User, Save, X, Edit2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { t } = useLanguage();
  const { theme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar || '');

  if (!user) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ avatar: avatarUrl });
    setIsEditing(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-2xl p-8 border shadow-lg ${theme === 'dark' ? 'bg-zinc-900 border-white/10' : 'bg-white border-black/5'}`}
      >
        <h1 className={`text-3xl font-bold mb-8 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{t('profile.title')}</h1>

        <div className="flex flex-col items-center mb-8">
          <div className="relative group">
            <div className={`w-32 h-32 rounded-full overflow-hidden border-4 shadow-xl ${theme === 'dark' ? 'bg-purple-900/20 border-zinc-800' : 'bg-purple-100 border-white'}`}>
              {user.avatar ? (
                <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-purple-500">
                  <User size={64} />
                </div>
              )}
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="absolute bottom-0 right-0 p-2 bg-purple-600 text-white rounded-full shadow-lg hover:bg-purple-700 transition-colors"
              title={t('profile.editAvatar')}
            >
              <Edit2 size={16} />
            </button>
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSubmit} className="mb-8 space-y-4">
            <div className="space-y-2">
              <label className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('profile.enterUrl')}
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  className={`flex-1 px-4 py-2 rounded-lg border focus:outline-none focus:border-purple-500 ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-black'}`}
                  placeholder="https://..."
                />
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 ${theme === 'dark' ? 'text-gray-400 hover:bg-white/10' : 'text-gray-600 hover:bg-black/5'}`}
              >
                <X size={16} /> {t('profile.cancel')}
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 flex items-center gap-2"
              >
                <Save size={16} /> {t('profile.save')}
              </button>
            </div>
          </form>
        ) : null}

        <div className="space-y-4">
          <div className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-black/20 border-white/5' : 'bg-gray-50 border-gray-100'}`}>
            <div className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{t('profile.username')}</div>
            <div className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{user.username}</div>
          </div>
          
          <div className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-black/20 border-white/5' : 'bg-gray-50 border-gray-100'}`}>
            <div className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{t('profile.role')}</div>
            <div className={`text-lg font-bold capitalize ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{user.role}</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
