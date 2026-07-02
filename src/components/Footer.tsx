import React from 'react';
import { ChevronUp, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalDetails } from '../data';

export const Footer: React.FC = () => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-slate-950/40 backdrop-blur-md py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Name / Info */}
        <div className="text-center md:text-left">
          <p className="text-white font-sans font-bold text-base flex items-center justify-center md:justify-start gap-2">
            <span className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-[10px] text-white">
              PC
            </span>
            <span>Polepalli Chandu</span>
          </p>
          <p className="text-gray-500 text-xs mt-1.5 font-sans">
            Software Developer | AI Intern | Machine Learning Enthusiast
          </p>
        </div>

        {/* Mid section credits */}
        <div className="flex items-center gap-1.5 text-gray-500 text-xs">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
          <span>by Polepalli Chandu &copy; {currentYear}</span>
        </div>

        {/* Right Section: Back to Top & Social Links */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <a
              href={personalDetails.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalDetails.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalDetails.email}`}
              className="text-gray-500 hover:text-white transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={handleScrollTop}
            className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-purple-500/20 text-gray-400 hover:text-white backdrop-blur-md transition-all cursor-pointer"
            title="Back to Top"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
