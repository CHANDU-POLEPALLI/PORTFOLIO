import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Terminal, FileCode2 } from 'lucide-react';

import { ParticleBackground } from './components/ParticleBackground';
import { MouseGlow } from './components/MouseGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { GitHubSection } from './components/GitHubSection';
import { Certifications } from './components/Certifications';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [loadingText, setLoadingText] = useState('Initializing core portfolio modules...');
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Dynamic loading phase statements
  useEffect(() => {
    const phases = [
      { progress: 15, text: 'Mapping premium UI layout structures...' },
      { progress: 35, text: 'Compiling neural networks and Python failure nodes...' },
      { progress: 55, text: 'Retrieving open source contribution indices from GitHub API...' },
      { progress: 75, text: 'Formatting responsive glassmorphism timeline records...' },
      { progress: 90, text: 'Synchronizing curriculum vitae download channels...' },
      { progress: 100, text: 'Core modules operational. Preparing layout render...' },
    ];

    let currentPhaseIdx = 0;
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 600); // Slight delay for elegant exit transition
          return 100;
        }

        const nextProgress = prev + Math.floor(Math.random() * 8) + 2;
        const boundedProgress = Math.min(nextProgress, 100);

        // Update narrative text based on progress milestone
        if (currentPhaseIdx < phases.length && boundedProgress >= phases[currentPhaseIdx].progress) {
          setLoadingText(phases[currentPhaseIdx].text);
          currentPhaseIdx++;
        }

        return boundedProgress;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen text-gray-300 font-sans selection:bg-purple-500/30 selection:text-white overflow-hidden bg-[#0a0a12]">
      
      <AnimatePresence mode="wait">
        {loading ? (
          /* Animated Intro Loading Screen */
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 bg-[#07070d] z-50 flex flex-col items-center justify-center p-6"
          >
            <div className="max-w-md w-full flex flex-col items-center text-center">
              
              {/* Spinning / Pulsing Logo Badge */}
              <motion.div
                animate={{
                  scale: [0.95, 1.05, 0.95],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center border border-white/10 shadow-2xl shadow-purple-500/10 mb-8"
              >
                <FileCode2 className="w-10 h-10 text-white" />
              </motion.div>

              {/* Title */}
              <h2 className="text-white font-sans font-extrabold text-xl sm:text-2xl tracking-tight mb-2">
                Polepalli <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Chandu</span>
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm uppercase tracking-widest mb-10 font-mono flex items-center gap-1.5 justify-center">
                <Terminal className="w-4 h-4 text-purple-400" />
                <span>Developer Portfolio Console</span>
              </p>

              {/* Loading Bar Slider */}
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-4 border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ duration: 0.1 }}
                  className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-full"
                />
              </div>

              {/* Progress Percentage */}
              <div className="flex justify-between items-center w-full text-xs font-mono text-gray-500">
                <span>SYSTEM BOOTSTRAP</span>
                <span className="text-purple-400 font-bold">{loadingProgress}%</span>
              </div>

              {/* Dynamically rotating text */}
              <AnimatePresence mode="popLayout">
                <motion.p
                  key={loadingText}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="text-gray-400 text-xs mt-6 leading-relaxed font-mono truncate w-full"
                >
                  &gt; {loadingText}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          /* Main Content Layout */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col min-h-screen"
          >
            {/* Background elements */}
            <ParticleBackground />
            <MouseGlow />

            {/* Navigation */}
            <Navbar />

            {/* Structured Page Sections */}
            <main className="flex-grow">
              <Hero />
              
              <div id="narrative-divider" className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <About />
              
              <div id="skills-divider" className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <Skills />
              
              <div id="experience-divider" className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <Experience />
              
              <div id="projects-divider" className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <Projects />
              
              <div id="github-divider" className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <GitHubSection />
              
              <div id="certs-divider" className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <Certifications />
              
              <div id="resume-divider" className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <Resume />
              
              <div id="contact-divider" className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <Contact />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
