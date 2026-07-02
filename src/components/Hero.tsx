import React from 'react';
import { motion } from 'motion/react';
import { FileText, ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalDetails } from '../data';
import { Typewriter } from './Typewriter';

export const Hero: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const titles = [
    'Software Developer',
    'AI & Machine Learning Intern',
    'Full Stack Python Engineer',
    'Algorithmic Thinker',
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 md:px-12 overflow-hidden"
    >
      {/* Background Decorative Blob */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none translate-x-1/2 translate-y-1/2" />

      <div className="max-w-5xl mx-auto flex flex-col items-center text-center z-10">
        
        {/* Available for Opportunities Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs md:text-sm font-medium mb-8 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Active & Ready for Software Developer Roles</span>
        </motion.div>

        {/* Display Title / Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-sans font-extrabold tracking-tight text-white mb-6"
        >
          Hi, I am <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 font-sans">
            {personalDetails.name}
          </span>
        </motion.h1>

        {/* Dynamic Subtitle with Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg sm:text-2xl md:text-3xl font-medium text-gray-300 mb-8 max-w-3xl flex items-center justify-center gap-2 flex-wrap"
        >
          <span>I build systems as a </span>
          <Typewriter words={titles} />
        </motion.div>

        {/* Short Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mb-10 leading-relaxed font-sans"
        >
          Specialized in AI architecture, Machine Learning workflows, Python backend modules, and database structures. Currently building real-time predictive tools at <span className="text-blue-400 font-medium">Genesys Info X</span>.
        </motion.p>

        {/* Location Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex items-center gap-1.5 text-gray-500 text-xs sm:text-sm mb-12"
        >
          <MapPin className="w-4 h-4 text-purple-400/80" />
          <span>{personalDetails.location}</span>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto px-6"
        >
          <button
            onClick={() => handleScrollTo('#projects')}
            className="group px-7 py-3.5 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white flex items-center justify-center gap-2 border border-white/10 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 cursor-pointer"
          >
            <span>Explore My Work</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => handleScrollTo('#contact')}
            className="px-7 py-3.5 rounded-full text-sm font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-center gap-2 backdrop-blur-sm hover:border-purple-500/30 transition-all duration-300 cursor-pointer"
          >
            <span>Get In Touch</span>
          </button>
        </motion.div>

        {/* Quick Social Connects */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-center gap-6"
        >
          <a
            href={personalDetails.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/5 border border-white/5 hover:border-white/10 text-gray-400 hover:text-white transition-all hover:scale-110 hover:-translate-y-0.5"
            title="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={personalDetails.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/5 border border-white/5 hover:border-white/10 text-gray-400 hover:text-white transition-all hover:scale-110 hover:-translate-y-0.5"
            title="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${personalDetails.email}`}
            className="p-3 rounded-full bg-white/5 border border-white/5 hover:border-white/10 text-gray-400 hover:text-white transition-all hover:scale-110 hover:-translate-y-0.5"
            title="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Scroll Scroller Mouse animation indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => handleScrollTo('#about')}
        >
          <div className="w-[24px] h-[40px] rounded-full border-2 border-gray-500/50 p-1 flex justify-center">
            <motion.div
              animate={{
                y: [0, 14, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-1.5 h-1.5 rounded-full bg-purple-400"
            />
          </div>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Scroll Down</span>
        </motion.div>

      </div>
    </section>
  );
};
