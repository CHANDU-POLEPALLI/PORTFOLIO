import React from 'react';
import { motion } from 'motion/react';
import { User, Award, ShieldAlert, GraduationCap, Code2, Database } from 'lucide-react';
import { personalDetails } from '../data';

export const About: React.FC = () => {
  const stats = [
    { label: 'Academic Standing', value: '8.0 CGPA', icon: GraduationCap, color: 'text-blue-400' },
    { label: 'Work Experience', value: 'AI Intern', icon: Award, color: 'text-purple-400' },
    { label: 'Primary Focus', value: 'Python & ML', icon: Code2, color: 'text-cyan-400' },
    { label: 'Data Management', value: 'Relational SQL', icon: Database, color: 'text-indigo-400' },
  ];

  return (
    <section id="about" className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Premium Interactive Tech Graphic Card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 relative group"
        >
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 opacity-20 group-hover:opacity-35 blur transition-all duration-500" />
          
          <div className="relative bg-[#0d0d16]/90 border border-white/10 rounded-2xl p-8 overflow-hidden backdrop-blur-xl">
            {/* Visual Header */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">Terminal Log: Core Status</span>
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
            </div>

            {/* Simulated premium code IDE interface */}
            <pre className="font-mono text-xs text-gray-300 space-y-2.5 leading-relaxed overflow-x-auto">
              <div><span className="text-purple-400">class</span> <span className="text-blue-400">SoftwareDeveloper</span>:</div>
              <div>  def __init__(self):</div>
              <div>    self.name = <span className="text-amber-300">"{personalDetails.name}"</span></div>
              <div>    self.role = <span className="text-amber-300">"AI Intern"</span></div>
              <div>    self.company = <span className="text-amber-300">"Genesys Info X"</span></div>
              <div>    self.cgpa = <span className="text-amber-300">"8.0 / 10"</span></div>
              <div className="text-gray-500">  </div>
              <div>  def get_focus_areas(self):</div>
              <div>    return [</div>
              <div>      <span className="text-cyan-400">"Machine Learning"</span>,</div>
              <div>      <span className="text-cyan-400">"Python Development"</span>,</div>
              <div>      <span className="text-cyan-400">"Relational Databases"</span></div>
              <div>    ]</div>
              <div className="text-gray-500">  </div>
              <div>  def current_status(self):</div>
              <div>    return <span className="text-emerald-400">"Actively seeking SDE roles"</span></div>
            </pre>

            {/* Abstract visual rings inside card bottom right */}
            <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full border border-purple-500/10 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border border-blue-500/10 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border border-indigo-500/10" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Narrative details & stats */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-4 backdrop-blur-md self-start"
          >
            <User className="w-4 h-4" />
            <span>My Narrative</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-6"
          >
            Transforming Complex Logs into <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Intelligent Systems</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-300 text-base mb-6 leading-relaxed font-sans"
          >
            {personalDetails.about}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-400 text-sm mb-10 leading-relaxed font-sans"
          >
            During my current tenure as an AI Intern at Genesys Info X, I engage with data pre-processing channels, fault forecasting models, and core AI systems. Combining academic structures from my B.Tech studies in Computer Science and Engineering with hands-on scripting, I build robust, testable logic workflows.
          </motion.p>

          {/* Core Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white/5 border border-white/5 hover:border-white/10 p-4 rounded-xl flex items-start gap-3 backdrop-blur-md transition-colors"
                >
                  <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-sans font-semibold text-sm sm:text-base mt-0.5">{stat.value}</h4>
                    <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
