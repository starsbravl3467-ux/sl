import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Download, MessageCircle, Github, Star, ChevronDown, ChevronUp, MessageSquare, Send } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useState } from 'react';

export const Projects = () => {
  const { projects, incrementDownload, rateProject, addComment } = useProjects();
  const { t } = useLanguage();
  const { theme } = useTheme();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [commentInputs, setCommentInputs] = useState<Record<string, { user: string, text: string }>>({});

  const handleDownload = (id: string, url: string) => {
    incrementDownload(id);
    console.log(`Downloading from ${url}`);
    alert('Download started! (This is a demo)');
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getAverageRating = (ratings: number[]) => {
    if (!ratings || ratings.length === 0) return 0;
    return ratings.reduce((a, b) => a + b, 0) / ratings.length;
  };

  const handleRate = (id: string, rating: number) => {
    rateProject(id, rating);
  };

  const handleCommentSubmit = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    const input = commentInputs[id];
    if (!input || !input.user || !input.text) return;

    addComment(id, input);
    setCommentInputs(prev => ({
      ...prev,
      [id]: { user: '', text: '' }
    }));
  };

  const handleInputChange = (id: string, field: 'user' | 'text', value: string) => {
    setCommentInputs(prev => ({
      ...prev,
      [id]: { ...prev[id], [field]: value }
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className={`text-4xl md:text-5xl font-bold bg-clip-text text-transparent mb-4 ${theme === 'dark' ? 'bg-gradient-to-r from-purple-400 to-pink-600' : 'bg-gradient-to-r from-purple-600 to-pink-600'}`}>
          {t('projects.title')}
        </h1>
        <p className={`max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          {t('projects.description')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => {
          const avgRating = getAverageRating(project.ratings);
          const isExpanded = expandedId === project.id;
          const input = commentInputs[project.id] || { user: '', text: '' };

          return (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`backdrop-blur-sm border rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all hover:shadow-xl hover:shadow-purple-500/10 flex flex-col
                ${isExpanded ? 'md:col-span-2 lg:col-span-3' : ''}
                ${theme === 'dark' ? 'bg-zinc-900/80 border-white/5' : 'bg-white border-black/5'}`}
            >
              <div className={`flex flex-col ${isExpanded ? 'lg:flex-row' : ''}`}>
                <div className={`aspect-video w-full overflow-hidden relative group ${isExpanded ? 'lg:w-1/2' : ''}`}>
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <a 
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors backdrop-blur-md"
                      title="View Repository"
                    >
                      <Github size={24} />
                    </a>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{project.name}</h2>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star fill="currentColor" size={16} />
                      <span className="font-bold">{avgRating.toFixed(1)}</span>
                      <span className="text-gray-400 text-sm">({project.ratings?.length || 0})</span>
                    </div>
                  </div>
                  
                  <p className={`text-sm mb-6 flex-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {project.description}
                  </p>

                  <div className="space-y-3">
                    <a 
                      href={project.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-500/25"
                    >
                      <ExternalLink size={18} />
                      {t('projects.visit')}
                    </a>

                    <div className="grid grid-cols-2 gap-3">
                      {project.apkAvailable ? (
                        <button
                          onClick={() => handleDownload(project.id, '#')}
                          className={`flex flex-col items-center justify-center p-3 rounded-xl transition-colors border ${theme === 'dark' ? 'bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700' : 'bg-gray-100 text-black hover:bg-gray-200 border-gray-200'}`}
                        >
                          <div className="flex items-center gap-2 font-bold text-sm">
                            <Download size={16} />
                            {t('projects.download')}
                          </div>
                          <span className="text-xs text-gray-500 mt-1">{project.downloads} {t('projects.downloads')}</span>
                        </button>
                      ) : (
                        <div className={`flex flex-col items-center justify-center p-3 rounded-xl text-gray-400 border cursor-not-allowed ${theme === 'dark' ? 'bg-zinc-800/50 border-zinc-800' : 'bg-gray-50 border-gray-100'}`}>
                          <div className="flex items-center gap-2 font-bold text-sm">
                            <Download size={16} />
                            {t('projects.dev')}
                          </div>
                          <span className="text-xs mt-1">{t('projects.comingSoon')}</span>
                        </div>
                      )}

                      {project.bot && (
                        <a
                          href={`https://t.me/${project.bot.replace('@', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#229ED9]/10 text-[#229ED9] hover:bg-[#229ED9]/20 transition-colors border border-[#229ED9]/20"
                        >
                          <div className="flex items-center gap-2 font-bold text-sm">
                            <MessageCircle size={16} />
                            {t('projects.bot')}
                          </div>
                          <span className="text-xs mt-1 opacity-80">{project.bot}</span>
                        </a>
                      )}
                    </div>
                    
                    <button
                      onClick={() => toggleExpand(project.id)}
                      className="w-full flex items-center justify-center gap-2 py-2 text-sm text-gray-500 hover:text-purple-500 transition-colors"
                    >
                      {isExpanded ? (
                        <>{t('projects.hideDetails')} <ChevronUp size={16} /></>
                      ) : (
                        <>{t('projects.rateComment')} <ChevronDown size={16} /></>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className={`border-t ${theme === 'dark' ? 'border-white/5 bg-black/20' : 'border-black/5 bg-gray-50/50'}`}
                  >
                    <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Rating Section */}
                      <div className="space-y-4">
                        <h3 className={`text-lg font-bold flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                          <Star className="text-yellow-500" size={20} />
                          {t('projects.rateThis')}
                        </h3>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => handleRate(project.id, star)}
                              className="p-2 hover:scale-110 transition-transform"
                            >
                              <Star
                                size={24}
                                className={star <= avgRating ? "fill-yellow-500 text-yellow-500" : theme === 'dark' ? "text-gray-600" : "text-gray-300"}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Comments Section */}
                      <div className="space-y-4">
                        <h3 className={`text-lg font-bold flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                          <MessageSquare className="text-purple-500" size={20} />
                          {t('projects.comments')} ({project.comments?.length || 0})
                        </h3>
                        
                        <div className="max-h-60 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                          {project.comments?.map((comment) => (
                            <div key={comment.id} className={`p-3 rounded-lg text-sm border ${theme === 'dark' ? 'bg-zinc-800 border-white/5' : 'bg-white border-black/5'}`}>
                              <div className="flex justify-between text-xs text-gray-500 mb-1">
                                <span className="font-bold text-purple-500">{comment.user}</span>
                                <span>{comment.date}</span>
                              </div>
                              <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{comment.text}</p>
                            </div>
                          ))}
                          {(!project.comments || project.comments.length === 0) && (
                            <p className="text-gray-500 text-sm italic">{t('projects.noComments')}</p>
                          )}
                        </div>

                        <form onSubmit={(e) => handleCommentSubmit(e, project.id)} className="space-y-3">
                          <input
                            type="text"
                            placeholder={t('projects.yourName')}
                            value={input.user}
                            onChange={(e) => handleInputChange(project.id, 'user', e.target.value)}
                            className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:border-purple-500 ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-white border-gray-200 text-black'}`}
                            required
                          />
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder={t('projects.addComment')}
                              value={input.text}
                              onChange={(e) => handleInputChange(project.id, 'text', e.target.value)}
                              className={`flex-1 px-3 py-2 rounded-lg border text-sm focus:outline-none focus:border-purple-500 ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-white border-gray-200 text-black'}`}
                              required
                            />
                            <button
                              type="submit"
                              className="p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                            >
                              <Send size={18} />
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
