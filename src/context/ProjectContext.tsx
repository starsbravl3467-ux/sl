import React, { createContext, useContext, useState, useEffect } from 'react';
import { Project, initialProjects, Comment } from '../data/projects';

interface ProjectContextType {
  projects: Project[];
  addProject: (project: Project) => void;
  updateProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  incrementDownload: (id: string) => void;
  rateProject: (id: string, rating: number) => void;
  addComment: (id: string, comment: Omit<Comment, 'id' | 'date'>) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const storedProjects = localStorage.getItem('projects');
    if (storedProjects) {
      setProjects(JSON.parse(storedProjects));
    } else {
      setProjects(initialProjects);
      localStorage.setItem('projects', JSON.stringify(initialProjects));
    }
  }, []);

  const saveProjects = (newProjects: Project[]) => {
    setProjects(newProjects);
    localStorage.setItem('projects', JSON.stringify(newProjects));
  };

  const addProject = (project: Project) => {
    saveProjects([...projects, project]);
  };

  const updateProject = (project: Project) => {
    const newProjects = projects.map(p => p.id === project.id ? project : p);
    saveProjects(newProjects);
  };

  const deleteProject = (id: string) => {
    const newProjects = projects.filter(p => p.id !== id);
    saveProjects(newProjects);
  };

  const incrementDownload = (id: string) => {
    const newProjects = projects.map(p => {
      if (p.id === id) {
        return { ...p, downloads: p.downloads + 1 };
      }
      return p;
    });
    saveProjects(newProjects);
  };

  const rateProject = (id: string, rating: number) => {
    const newProjects = projects.map(p => {
      if (p.id === id) {
        return { ...p, ratings: [...(p.ratings || []), rating] };
      }
      return p;
    });
    saveProjects(newProjects);
  };

  const addComment = (id: string, comment: Omit<Comment, 'id' | 'date'>) => {
    const newComment: Comment = {
      ...comment,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0]
    };
    
    const newProjects = projects.map(p => {
      if (p.id === id) {
        return { ...p, comments: [...(p.comments || []), newComment] };
      }
      return p;
    });
    saveProjects(newProjects);
  };

  return (
    <ProjectContext.Provider value={{ 
      projects, 
      addProject, 
      updateProject, 
      deleteProject, 
      incrementDownload,
      rateProject,
      addComment
    }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};
