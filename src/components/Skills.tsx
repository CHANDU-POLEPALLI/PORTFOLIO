import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Code2, Database, BrainCircuit, Cpu, Settings2 } from 'lucide-react';
import { skillsList } from '../data';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    { name: 'All', icon: Sparkles },
    { name: 'Languages', icon: Code2 },
    { name: 'Machine Learning & AI', icon: BrainCircuit },
    { name: 'Databases & Tools', icon: Database },
    { name: 'Web Development', icon: Cpu },
    { name: 'Core Concepts', icon: Settings2 },
  ];

  const filteredSkills = activeCategory === 'All'
    ? skillsList
    : skillsList.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Title */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4 backdrop-blur-md"
        >
          <Sparkles className="w-4 h-4" />
          <span>My Technical Arsenal</span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4"
        >
          Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Competencies</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-400 max-w-2xl text-base"
        >
          A detailed view of frameworks, databases, core computing methodologies, and machine learning structures.
        </motion.p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.name;
          return (
            <motion.button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 border backdrop-blur-md cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white border-white/20 shadow-lg shadow-purple-500/15'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.name}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Skills Progress Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredSkills.map((skill, index) => {
          return (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-[#0b0b14]/50 border border-white/5 hover:border-purple-500/25 p-5 rounded-2xl flex flex-col justify-between backdrop-blur-md hover:shadow-lg hover:shadow-purple-500/5 transition-all group relative overflow-hidden"
            >
              {/* Highlight Overlay on Hover */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent group-hover:via-purple-500/40 transition-all duration-500" />
              
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center border border-white/5 text-blue-400 group-hover:text-purple-300 transition-colors">
                    {/* Render a custom abstract icon or circle indicator */}
                    <span className="font-mono text-xs font-bold uppercase">{skill.name.slice(0, 2)}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-sans font-semibold text-sm sm:text-base group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-gray-500 text-[10px] uppercase tracking-wider">{skill.category}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-gray-300 group-hover:text-cyan-400 transition-colors">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar Container */}
              <div className="mt-2">
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};
