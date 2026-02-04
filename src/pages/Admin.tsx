import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProjects } from '../context/ProjectContext';
import { useTheme } from '../context/ThemeContext';
import { Project } from '../data/projects';
import { Plus, Trash2, Edit2, Save, X, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export const Admin = () => {
  const { isAdmin } = useAuth();
  const { projects, addProject, updateProject, deleteProject } = useProjects();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [formData, setFormData] = useState<Partial<Project>>({
    name: '',
    description: '',
    repo: '',
    site: '',
    bot: '',
    apkAvailable: false,
    image: '',
    downloads: 0
  });

  useEffect(() => {
    if (!isAdmin) {
      navigate('/login');
    }
  }, [isAdmin, navigate]);

  if (!isAdmin) return null;

  const handleEdit = (project: Project) => {
    setEditingId(project.id);
    setFormData(project);
    setShowAddForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      deleteProject(id);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      repo: '',
      site: '',
      bot: '',
      apkAvailable: false,
      image: '',
      downloads: 0
    });
    setEditingId(null);
    setShowAddForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const projectData = {
      ...formData,
      id: editingId || Date.now().toString(),
      downloads: formData.downloads || 0,
      ratings: formData.ratings || [],
      comments: formData.comments || []
    } as Project;

    if (editingId) {
      updateProject(projectData);
    } else {
      addProject(projectData);
    }
    
    resetForm();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className={`text-4xl font-bold flex items-center gap-3 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
            <Shield className="text-red-500" size={40} />
            Admin Dashboard
          </h1>
          <p className={`mt-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Manage your projects and content</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowAddForm(true); }}
          className="px-6 py-3 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition-all flex items-center gap-2"
        >
          <Plus size={20} /> Add Project
        </button>
      </div>

      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-12 p-8 rounded-2xl border shadow-lg ${theme === 'dark' ? 'bg-zinc-900 border-white/10' : 'bg-white border-black/5'}`}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
              {editingId ? 'Edit Project' : 'New Project'}
            </h2>
            <button onClick={resetForm} className={`${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}>
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Project Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border focus:border-purple-500 outline-none ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-black'}`}
              />
            </div>

            <div className="space-y-2">
              <label className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Description</label>
              <input
                type="text"
                required
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border focus:border-purple-500 outline-none ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-black'}`}
              />
            </div>

            <div className="space-y-2">
              <label className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Repository URL</label>
              <input
                type="url"
                required
                value={formData.repo}
                onChange={e => setFormData({ ...formData, repo: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border focus:border-purple-500 outline-none ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-black'}`}
              />
            </div>

            <div className="space-y-2">
              <label className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Website URL</label>
              <input
                type="url"
                required
                value={formData.site}
                onChange={e => setFormData({ ...formData, site: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border focus:border-purple-500 outline-none ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-black'}`}
              />
            </div>

            <div className="space-y-2">
              <label className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Bot Username (Optional)</label>
              <input
                type="text"
                value={formData.bot}
                onChange={e => setFormData({ ...formData, bot: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border focus:border-purple-500 outline-none ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-black'}`}
              />
            </div>

            <div className="space-y-2">
              <label className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Image URL</label>
              <input
                type="url"
                required
                value={formData.image}
                onChange={e => setFormData({ ...formData, image: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border focus:border-purple-500 outline-none ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-black'}`}
              />
            </div>

            <div className="flex items-center gap-4">
              <label className={`flex items-center gap-2 cursor-pointer ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                <input
                  type="checkbox"
                  checked={formData.apkAvailable}
                  onChange={e => setFormData({ ...formData, apkAvailable: e.target.checked })}
                  className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500"
                />
                APK Available
              </label>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition-all flex items-center justify-center gap-2"
              >
                <Save size={20} />
                {editingId ? 'Update Project' : 'Save Project'}
              </button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className={`border rounded-xl p-6 flex flex-col gap-4 group ${theme === 'dark' ? 'bg-zinc-900/50 border-white/5 shadow-none' : 'bg-white border-black/5 shadow-sm'}`}>
            <div className="flex items-start justify-between">
              <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{project.name}</h3>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEdit(project)}
                  className="p-2 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <p className={`text-sm line-clamp-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{project.description}</p>
            
            <div className={`mt-auto flex items-center justify-between text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
              <span>Downloads: {project.downloads}</span>
              <span>APK: {project.apkAvailable ? 'Yes' : 'No'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
