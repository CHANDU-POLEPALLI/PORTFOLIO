import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderGit, ExternalLink, Github, Filter, X, Eye, Code, Layers } from 'lucide-react';
import { projectsList } from '../data';
import { Project } from '../types';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { label: 'All Projects', value: 'all' },
    { label: 'ML & AI', value: 'ml-ai' },
    { label: 'Python Systems', value: 'python' },
    { label: 'Web Catalog', value: 'web-dev' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? projectsList
    : projectsList.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4 backdrop-blur-md"
        >
          <FolderGit className="w-4 h-4" />
          <span>Technical Contributions</span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4"
        >
          Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Projects Catalog</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-400 max-w-2xl text-base"
        >
          An engineering record showing software products built, databases deployed, and ML fault predictors trained.
        </motion.p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat, idx) => (
          <motion.button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-300 backdrop-blur-md cursor-pointer ${
              activeCategory === cat.value
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 border-white/10 text-white shadow-lg shadow-purple-500/15'
                : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {cat.value === 'all' && <Layers className="w-3.5 h-3.5" />}
            {cat.value !== 'all' && <Code className="w-3.5 h-3.5" />}
            <span>{cat.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-2xl border border-white/5 hover:border-purple-500/30 overflow-hidden group flex flex-col justify-between hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300"
            >
              {/* Image / Vector Banner */}
              <div className="relative h-44 w-full bg-gradient-to-br from-indigo-950/50 via-slate-900/60 to-purple-950/40 border-b border-white/5 flex items-center justify-center p-6 overflow-hidden group">
                {/* Floating graphic */}
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  <FolderGit className="w-8 h-8" />
                </div>
                
                {/* Quick actions hover overlay */}
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="p-3 rounded-full bg-white/15 text-white hover:bg-white/25 border border-white/10 flex items-center gap-1.5 text-xs font-semibold backdrop-blur-sm transition-all scale-95 group-hover:scale-100 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Architecture</span>
                  </button>
                </div>
              </div>

              {/* Content body */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300">
                      {project.category === 'ml-ai' ? 'Machine Learning' : project.category === 'python' ? 'Python Script' : 'Web Catalogs'}
                    </span>
                  </div>

                  <h3 className="text-white font-sans font-bold text-lg mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-[10px] font-semibold text-gray-400 px-2.5 py-1 rounded-lg bg-white/5 border border-white/5">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="text-[10px] text-gray-500 px-2 py-0.5 font-medium">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Footer links */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Architectural Logs</span>
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-white/5 text-gray-400 hover:text-white border border-white/5 transition-colors"
                        title="GitHub Codebase"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Modal for detailed Architectural Logs */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop filter overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/85 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-2xl bg-[#090910] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[85vh]"
            >
              {/* Modal Top Bar */}
              <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/5 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <FolderGit className="w-5 h-5 text-purple-400" />
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Engineering Record Logs</span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content Scroll */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300">
                    {selectedProject.category === 'ml-ai' ? 'Machine Learning Pipeline' : selectedProject.category === 'python' ? 'Python Script' : 'Web Catalog'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-sans font-bold text-white mt-3 tracking-tight">
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs uppercase font-semibold text-gray-400 tracking-wider">Product Description</h4>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-sans">
                    {selectedProject.longDescription || selectedProject.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs uppercase font-semibold text-gray-400 tracking-wider">Tech Stack Ledger</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech} className="text-xs font-semibold text-gray-300 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 flex flex-wrap gap-4">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[140px] px-5 py-3 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-purple-500/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Github className="w-4 h-4" />
                    <span>Browse Repository</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
