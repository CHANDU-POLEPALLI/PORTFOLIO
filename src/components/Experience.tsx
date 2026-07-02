import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Calendar, MapPin, Sparkles } from 'lucide-react';
import { experienceList, educationList } from '../data';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute top-1/4 right-0 w-82 h-82 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4 backdrop-blur-md"
        >
          <Briefcase className="w-4 h-4" />
          <span>Professional Background</span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4"
        >
          Career & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Education Timeline</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-400 max-w-2xl text-base"
        >
          A chronicled logs history mapping technical achievements across research roles and academic standings.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative">
        
        {/* Center line separator for large screens */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/5 hidden lg:block -translate-x-1/2" />

        {/* Experience Column */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-sans font-bold text-white">Work History</h3>
          </div>

          <div className="space-y-8 relative">
            {/* Thread separator for mobile */}
            <div className="absolute left-4 top-2 bottom-2 w-[1px] bg-blue-500/10 block lg:hidden" />

            {experienceList.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="pl-10 lg:pl-0 lg:pr-8 relative group"
              >
                {/* Timeline node circle */}
                <div className="absolute left-4 lg:left-auto lg:-right-10 top-1.5 -translate-x-1/2 lg:translate-x-1/2 w-4 h-4 rounded-full bg-[#0a0a12] border-2 border-blue-500 z-10 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping absolute" />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 z-20" />
                </div>

                <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-blue-500/20 transition-colors backdrop-blur-md relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

                  <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                    <div>
                      <h4 className="text-white font-sans font-semibold text-lg">{exp.role}</h4>
                      <p className="text-blue-400 text-sm font-medium mt-0.5">{exp.company}</p>
                    </div>
                    
                    <div className="space-y-1 text-right">
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[10px] font-medium font-mono">
                        <Calendar className="w-3 h-3" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-500 text-xs justify-end">
                        <MapPin className="w-3 h-3" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-gray-400 text-xs sm:text-sm">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex gap-2 items-start leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-sans font-bold text-white">Education Ledger</h3>
          </div>

          <div className="space-y-8 relative">
            {/* Thread separator */}
            <div className="absolute left-4 top-2 bottom-2 w-[1px] bg-purple-500/10 block" />

            {educationList.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="pl-10 relative group"
              >
                {/* Timeline node circle */}
                <div className="absolute left-4 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full bg-[#0a0a12] border-2 border-purple-500 z-10 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 z-20" />
                </div>

                <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-purple-500/20 transition-colors backdrop-blur-md relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />

                  <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                    <div>
                      <h4 className="text-white font-sans font-semibold text-lg">{edu.degree}</h4>
                      <p className="text-purple-400 text-sm font-medium mt-0.5">{edu.field}</p>
                    </div>

                    <div className="space-y-1 text-right">
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] font-medium font-mono">
                        <Calendar className="w-3 h-3" />
                        <span>{edu.duration}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-500 text-xs justify-end">
                        <MapPin className="w-3 h-3" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm font-medium mb-3 font-sans">
                    {edu.institution}
                  </p>

                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/5">
                    <span className="text-xs text-gray-500">Graduation Merit Score:</span>
                    <span className="px-2 py-0.5 rounded-md bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-300 font-mono">
                      {edu.grade}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
