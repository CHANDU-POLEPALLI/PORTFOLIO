import React from 'react';
import { motion } from 'motion/react';
import { Award, Calendar, ShieldCheck, ExternalLink } from 'lucide-react';
import { certificationsList } from '../data';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4 backdrop-blur-md"
        >
          <Award className="w-4 h-4" />
          <span>Verified Achievements</span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4"
        >
          Credentials & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Certifications</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-400 max-w-2xl text-base"
        >
          Industry credentials validation, technical courses completion, and enterprise internship seals.
        </motion.p>
      </div>

      {/* Certifications Grid */}
      <div className="max-w-3xl mx-auto space-y-6">
        {certificationsList.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="glass-card p-6 rounded-2xl border border-white/5 hover:border-purple-500/25 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:shadow-lg hover:shadow-purple-500/5 transition-all group relative overflow-hidden"
          >
            {/* Ambient subtle backlight glow */}
            <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-purple-500/20 to-transparent group-hover:from-purple-500/55 transition-all duration-300" />

            <div className="flex items-start sm:items-center gap-4.5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/10 to-indigo-500/10 flex items-center justify-center border border-white/5 text-purple-400 group-hover:text-purple-300 transition-colors flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-white font-sans font-semibold text-base sm:text-lg group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
                  {cert.name}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-1">
                  <span className="text-gray-400 font-medium">{cert.issuer}</span>
                  {cert.date && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4.5 py-2.5 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/5 group-hover:border-purple-500/30 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Verify Credential</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};
