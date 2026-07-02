import React from 'react';
import { motion } from 'motion/react';
import { FileText, Download, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { personalDetails } from '../data';

export const Resume: React.FC = () => {
  const highlights = [
    'B.Tech in Computer Science and Engineering (8.0 CGPA)',
    'Practical Artificial Intelligence & ML Intern Role experience',
    'Advanced algorithmic modeling (Python, Java, OOP)',
    'Comprehensive database schema query authoring (SQL)',
    'Responsive full-stack modular scripting systems (HTML/CSS)',
    'Structured file persistence and regex payment validation algorithms'
  ];

  const handleDownload = () => {
    // Generate simulated resume download experience with elegant text file containing Polepalli Chandu's professional logs
    const resumeText = `
=========================================
POLEPALLI CHANDU - SOFTWARE DEVELOPER
=========================================
Email: chanduchandupolepalli@gmail.com
Phone: +91 8519806206
Location: Hyderabad, Telangana, India
LinkedIn: https://www.linkedin.com/in/polepalli-chandu-94009030b
GitHub: https://github.com/CHANDU-POLEPALLI

ABOUT
Passionate Computer Science graduate with strong knowledge in Python, Java, SQL, Machine Learning, Web Development, and AI. Currently working as an AI Intern at Genesys Info X and looking for Software Developer opportunities.

EDUCATION
Bachelor of Technology in Computer Science and Engineering (2021-2025)
Sree Dattha Institute of Engineering and Science
CGPA: 8.0

EXPERIENCE
AI Intern (April 2026 - Present)
Genesys Info X
* Engineered Machine Learning forecasting algorithms.
* Executed data preprocessing and telemetry feature cleaning pipelines.
* Formulated scalable Python backend structures.
* Debugged real-time system architectures.

PROJECTS
1. Machine Learning Approaches for Failure Prediction
   Developed a machine learning model that predicts failures in mechanical components using historical maintenance data.
   Technologies: Python, Machine Learning, Scikit-learn, Pandas, NumPy

2. Online Shopping Cart System
   Python application with login system, shopping cart, billing, payment validation and file handling.
   Technologies: Python, File Handling, OOP

3. Online Cooking Classes Website
   Responsive website for managing cooking classes with SQL database integration.
   Technologies: HTML, CSS, SQL

TECHNICAL SKILLS
* Languages: Python, Java, C, C++, SQL
* Web: HTML5, CSS3, JavaScript, Tailwind CSS
* AI/ML: Machine Learning, Scikit-learn, Pandas, NumPy
* Core: Object Oriented Programming, Data Structures, File Handling

CERTIFICATIONS
* Artificial Intelligence Internship - Genesys Info X (May 2026)
=========================================
Generated from Polepalli Chandu's Developer Portfolio
    `;

    const blob = new Blob([resumeText.trim()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Polepalli_Chandu_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="resume" className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4 backdrop-blur-md"
        >
          <FileText className="w-4 h-4" />
          <span>Curriculum Vitae</span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4"
        >
          My Executive <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Summary Sheet</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-400 max-w-2xl text-base"
        >
          Download standard text logs or explore high-level qualifications catalog.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Narrative summary list */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-8"
        >
          <div>
            <h3 className="text-2xl sm:text-3xl font-sans font-bold text-white mb-4">
              Academic & Professional Highlights
            </h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
              Merging deep research structures in machine learning with robust software development methods. Dedicated to creating optimal, high-performance logic engines and responsive user interfaces.
            </p>
          </div>

          <div className="space-y-4">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex gap-3 items-start"
              >
                <div className="p-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-gray-300 text-sm font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right column: Graphic interactive CV card & Action */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 relative group"
        >
          {/* Neon gradient background card border glow */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 opacity-20 group-hover:opacity-35 blur transition duration-500" />
          
          <div className="relative bg-[#0b0b14]/90 border border-white/10 rounded-2xl p-8 backdrop-blur-xl flex flex-col justify-between min-h-[360px] text-center">
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/15 to-purple-600/15 border border-white/10 flex items-center justify-center text-blue-400 group-hover:text-purple-300 transition-colors mb-6 shadow-xl">
                <FileText className="w-8 h-8" />
              </div>

              <h4 className="text-white font-sans font-bold text-lg mb-2">Curriculum Vitae</h4>
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-6 font-mono">Size: ~2 KB | Format: TXT</p>
              
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-8 max-w-xs font-sans">
                Contains complete records of engineering modules, courses, certifications and professional experience logs.
              </p>
            </div>

            <button
              onClick={handleDownload}
              className="group w-full py-4 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white flex items-center justify-center gap-2 border border-white/10 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 cursor-pointer"
            >
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              <span>Download Ledger Copy</span>
            </button>

          </div>
        </motion.div>
      </div>
    </section>
  );
};
