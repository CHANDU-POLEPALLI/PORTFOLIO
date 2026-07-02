import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Check, Info, ShieldCheck } from 'lucide-react';
import { personalDetails } from '../data';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate EmailJS or standard mailing channel submit
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1800);
  };

  return (
    <section id="contact" className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4 backdrop-blur-md"
        >
          <Mail className="w-4 h-4" />
          <span>Get in Touch</span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4"
        >
          Initialize <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Communications</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-400 max-w-2xl text-base"
        >
          Let's connect! Send a message or copy my coordinates to explore SDE openings.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Direct Coordinates Cards */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6 flex flex-col justify-between"
        >
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-sans font-bold text-white mb-2">
              Contact Information
            </h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Have an open role, feedback, or a collaborative project idea? Drop a line directly! I respond promptly.
            </p>

            <div className="space-y-4 pt-4">
              {/* Email Card */}
              <div className="bg-white/5 border border-white/5 hover:border-purple-500/20 p-4.5 rounded-2xl flex items-center justify-between gap-4 backdrop-blur-md transition-all group">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate max-w-[180px] sm:max-w-none">
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Direct Email</span>
                    <a href={`mailto:${personalDetails.email}`} className="text-white hover:text-blue-400 text-sm font-semibold transition-colors truncate block">
                      {personalDetails.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalDetails.email, 'email')}
                  className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white border border-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copiedType === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="bg-white/5 border border-white/5 hover:border-purple-500/20 p-4.5 rounded-2xl flex items-center justify-between gap-4 backdrop-blur-md transition-all group">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Call / WhatsApp</span>
                    <a href={`tel:${personalDetails.phone}`} className="text-white hover:text-purple-400 text-sm font-semibold transition-colors">
                      {personalDetails.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalDetails.phone, 'phone')}
                  className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white border border-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                  title="Copy phone to clipboard"
                >
                  {copiedType === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location Card */}
              <div className="bg-white/5 border border-white/5 p-4.5 rounded-2xl flex items-center gap-3 backdrop-blur-md">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Current Location</span>
                  <p className="text-white text-sm font-semibold">{personalDetails.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* EmailJS setup notification tips for deployment safety */}
          <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/15 flex items-start gap-3">
            <Info className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-gray-400 space-y-1">
              <span className="font-semibold text-gray-300 block">Integration Ready</span>
              <p>Form is ready to be bound with EmailJS triggers. Values can be added directly via process variables without risking visual leakage.</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 glass-card p-6 md:p-8 rounded-2xl border border-white/5 backdrop-blur-xl relative"
        >
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs uppercase tracking-wider text-gray-400 font-medium">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Polepalli"
                  className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-purple-500/40 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-xs uppercase tracking-wider text-gray-400 font-medium">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="chandu@domain.com"
                  className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-purple-500/40 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className="text-xs uppercase tracking-wider text-gray-400 font-medium">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Software Developer Position"
                className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-purple-500/40 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-xs uppercase tracking-wider text-gray-400 font-medium">Message Details</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Hi Chandu, we reviewed your machine learning forecasting repository..."
                className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-purple-500/40 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group w-full py-4 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white flex items-center justify-center gap-2 border border-white/10 hover:shadow-lg hover:shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                  <span>Configuring transmission...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>

          {/* Success Banner Overlay */}
          <AnimatePresence>
            {submitSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl rounded-2xl flex flex-col items-center justify-center text-center p-6"
              >
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4 shadow-lg shadow-emerald-500/10">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Message Encoded & Dispatched!</h3>
                <p className="text-gray-400 text-sm max-w-sm mb-6 leading-relaxed">
                  Thank you! Your communication has been dispatched safely. I will reach back to your inbox as soon as possible.
                </p>
                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold bg-white/5 border border-white/5 hover:border-white/10 text-white transition-all cursor-pointer"
                >
                  Return to Console
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>

      </div>
    </section>
  );
};
