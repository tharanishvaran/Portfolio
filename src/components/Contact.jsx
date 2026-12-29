import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Linkedin,
  Github,
  Check,
  Copy,
  Sparkles,
  Loader2,
  AlertCircle,
  Briefcase,
  MessageCircle,
  FileText,
} from 'lucide-react';
import confetti from 'canvas-confetti';

const INQUIRY_TYPES = [
  'Freelance Project',
  'AI / ML Solution',
  'Full-Time / Internship',
  'General Query',
];

const PROJECT_SCOPES = [
  'Business / Shop Website',
  'Full-Stack Web App',
  'AI / RAG Chatbot',
  'E-Commerce Store',
  'Other Custom Build',
];

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'Freelance Project',
    projectScope: 'Business / Shop Website',
    budget: '',
    message: '',
  });

  const isFreelance = formData.inquiryType === 'Freelance Project' || formData.inquiryType === 'AI / ML Solution';

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('https://formsubmit.co/ajax/b926979f7dcdf8df6f8db5577f83dea7', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          inquiry_type: formData.inquiryType,
          ...(isFreelance
            ? {
                project_type: formData.projectScope,
                budget_timeline: formData.budget || 'Not specified',
              }
            : {}),
          message: formData.message,
          _subject: `[${formData.inquiryType}] New Portfolio Message from ${formData.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const result = await response.json();

      if (response.ok || result.success === 'true' || result.success === true) {
        setFormSubmitted(true);
        setIsSubmitting(false);
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#ff2a2a', '#ffffff', '#111111'],
        });
      } else {
        throw new Error(result.message || 'Failed to dispatch email. Please try again.');
      }
    } catch (error) {
      console.error('Email dispatch error:', error);
      setSubmitError('Unable to send automatically. Please use direct email or click below to open your email client.');
      setIsSubmitting(false);
    }
  };

  const mailtoUrl = `mailto:tharanishvaranr@gmail.com?subject=${encodeURIComponent(
    `[${formData.inquiryType}] Inquiry from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nInquiry Type: ${formData.inquiryType}${
      isFreelance ? `\nProject Type: ${formData.projectScope}\nBudget / Timeline: ${formData.budget || 'TBD'}` : ''
    }\n\nMessage:\n${formData.message}`
  )}`;

  const whatsappUrl = `https://wa.me/919994421390?text=${encodeURIComponent(
    `Hi Tharanish, I would like to hire you for a ${formData.inquiryType}${
      isFreelance ? ` (${formData.projectScope})` : ''
    }.`
  )}`;

  return (
    <section
      id="contact"
      className="relative w-full bg-[#0a0a0a] text-white py-28 px-6 md:px-12 border-t border-neutral-900 overflow-hidden"
    >
      {/* Background Animated Accent Gradients */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#ff2a2a]/15 rounded-full blur-[150px] pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 right-10 w-72 h-72 bg-[#ff2a2a]/10 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Info & Quick Copy */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff2a2a]/10 border border-[#ff2a2a]/35 backdrop-blur-md mb-4"
              >
                <Briefcase className="w-3.5 h-3.5 text-[#ff2a2a]" />
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#ff2a2a]">
                  Hire for Freelance &amp; Full-Time
                </span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl sm:text-5xl font-black font-display tracking-tight text-white"
              >
                Let's Build Your Next <span className="text-[#ff2a2a]">Project</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mt-4 text-neutral-400 font-sans text-base leading-relaxed"
              >
                Looking to hire a freelance developer for a business website, showroom storefront, full-stack web app, or AI/RAG solution? Reach out directly for a quote or to discuss full-time AI/ML roles.
              </motion.p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              {/* Email Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ x: 6, scale: 1.01 }}
                className="p-5 rounded-2xl bg-[#141414] border border-neutral-800 flex items-center justify-between group hover:border-[#ff2a2a]/60 hover:shadow-[0_10px_30px_rgba(255,42,42,0.15)] transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    className="p-3 rounded-xl bg-[#ff2a2a]/10 text-[#ff2a2a] border border-[#ff2a2a]/20 group-hover:bg-[#ff2a2a] group-hover:text-white transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-neutral-500 block">Direct Email</span>
                    <a
                      href="mailto:tharanishvaranr@gmail.com"
                      className="text-sm font-semibold text-white group-hover:text-[#ff2a2a] transition-colors"
                    >
                      tharanishvaranr@gmail.com
                    </a>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.85 }}
                  type="button"
                  onClick={() => handleCopy('tharanishvaranr@gmail.com', 'email')}
                  title="Copy email to clipboard"
                  className="p-2.5 rounded-xl bg-neutral-900 hover:bg-[#ff2a2a] text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </motion.button>
              </motion.div>

              {/* Phone Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                whileHover={{ x: 6, scale: 1.01 }}
                className="p-5 rounded-2xl bg-[#141414] border border-neutral-800 flex items-center justify-between group hover:border-[#ff2a2a]/60 hover:shadow-[0_10px_30px_rgba(255,42,42,0.15)] transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    className="p-3 rounded-xl bg-[#ff2a2a]/10 text-[#ff2a2a] border border-[#ff2a2a]/20 group-hover:bg-[#ff2a2a] group-hover:text-white transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-neutral-500 block">Telephone / WhatsApp</span>
                    <a
                      href="tel:+919994421390"
                      className="text-sm font-semibold text-white group-hover:text-[#ff2a2a] transition-colors"
                    >
                      +91 9994421390
                    </a>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.85 }}
                  type="button"
                  onClick={() => handleCopy('+919994421390', 'phone')}
                  title="Copy phone to clipboard"
                  className="p-2.5 rounded-xl bg-neutral-900 hover:bg-[#ff2a2a] text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </motion.button>
              </motion.div>

              {/* Location Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                whileHover={{ x: 6, scale: 1.01 }}
                className="p-5 rounded-2xl bg-[#141414] border border-neutral-800 flex items-center gap-4 group hover:border-[#ff2a2a]/60 transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  className="p-3 rounded-xl bg-[#ff2a2a]/10 text-[#ff2a2a] border border-[#ff2a2a]/20 group-hover:bg-[#ff2a2a] group-hover:text-white transition-colors"
                >
                  <MapPin className="w-5 h-5" />
                </motion.div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-neutral-500 block">Location</span>
                  <span className="text-sm font-semibold text-white">Villupuram, Tamil Nadu, India</span>
                </div>
              </motion.div>
            </div>

            {/* Quick Freelance WhatsApp + Resume + Socials */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-xs font-mono font-bold text-white flex items-center gap-2 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Hire on WhatsApp</span>
                </a>
                <a
                  href={`${import.meta.env.BASE_URL}Tharanishvaran-AIML-Resume.pdf`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white hover:text-black border border-white/15 text-xs font-mono font-bold text-white flex items-center gap-2 transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume PDF</span>
                </a>
              </div>

              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-3">
                  Verified Social Channels
                </span>
                <div className="flex flex-wrap gap-3">
                  <motion.a
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://www.linkedin.com/in/tharanishvaran"
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[#141414] border border-neutral-800 hover:border-[#ff2a2a] text-xs font-mono font-semibold text-white flex items-center gap-2 hover:bg-[#ff2a2a] transition-all shadow-md hover:shadow-[0_0_20px_rgba(255,42,42,0.4)]"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn Profile</span>
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://github.com/tharanishvaran"
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[#141414] border border-neutral-800 hover:border-[#ff2a2a] text-xs font-mono font-semibold text-white flex items-center gap-2 hover:bg-[#ff2a2a] transition-all shadow-md hover:shadow-[0_0_20px_rgba(255,42,42,0.4)]"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub Repos</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Email Dispatch Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 sm:p-10 rounded-3xl bg-[#121212] border border-neutral-800 shadow-2xl relative overflow-hidden group hover:border-neutral-700 transition-colors"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#ff2a2a] to-transparent" />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="text-2xl font-bold font-display text-white">
                  Hire Me / Send a Message
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold">
                  <Sparkles className="w-3 h-3" />
                  Open for Freelance
                </span>
              </div>
              <p className="text-xs font-mono text-neutral-400 mb-6">
                Delivers directly to <span className="text-[#ff2a2a] font-semibold">tharanishvaranr@gmail.com</span>.
              </p>

              {formSubmitted ? (
                <div className="p-8 rounded-2xl bg-neutral-900/80 border border-[#ff2a2a]/50 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#ff2a2a]/20 border border-[#ff2a2a] text-[#ff2a2a] flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-bold font-display text-white">Inquiry Delivered!</h4>
                  <p className="text-sm text-neutral-300 max-w-md mx-auto">
                    Thank you for reaching out, <strong className="text-white">{formData.name || 'Friend'}</strong>. Your <strong className="text-white">{formData.inquiryType}</strong> message has been dispatched directly to <span className="text-[#ff2a2a] font-mono">tharanishvaranr@gmail.com</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        inquiryType: 'Freelance Project',
                        projectScope: 'Business / Shop Website',
                        budget: '',
                        message: '',
                      });
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-mono uppercase tracking-wider text-white transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {submitError && (
                    <div className="p-4 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                      <a
                        href={mailtoUrl}
                        className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-mono font-bold uppercase text-[11px] whitespace-nowrap transition-colors"
                      >
                        Open Email App
                      </a>
                    </div>
                  )}

                  {/* Inquiry Type Selector */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                      What would you like to discuss?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {INQUIRY_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, inquiryType: type })}
                          className={`px-3.5 py-2 rounded-full text-xs font-mono font-semibold border transition-all cursor-pointer ${
                            formData.inquiryType === type
                              ? 'bg-[#ff2a2a] border-[#ff2a2a] text-white shadow-[0_0_15px_rgba(255,42,42,0.4)]'
                              : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-600 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Freelance Project Extra Fields */}
                  {isFreelance && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                          Project Type
                        </label>
                        <select
                          disabled={isSubmitting}
                          value={formData.projectScope}
                          onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-[#ff2a2a] focus:ring-1 focus:ring-[#ff2a2a] transition-colors text-sm font-sans disabled:opacity-50"
                        >
                          {PROJECT_SCOPES.map((scope) => (
                            <option key={scope} value={scope}>
                              {scope}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                          Budget / Timeline (Optional)
                        </label>
                        <input
                          type="text"
                          disabled={isSubmitting}
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          placeholder="e.g. ₹15k–₹30k • 2 weeks"
                          className="w-full px-4 py-3.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-[#ff2a2a] focus:ring-1 focus:ring-[#ff2a2a] transition-colors text-sm font-sans disabled:opacity-50"
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        disabled={isSubmitting}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Karthik S."
                        className="w-full px-4 py-3.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-[#ff2a2a] focus:ring-1 focus:ring-[#ff2a2a] transition-colors text-sm font-sans disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        disabled={isSubmitting}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. karthik@business.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-[#ff2a2a] focus:ring-1 focus:ring-[#ff2a2a] transition-colors text-sm font-sans disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                      Project or Message Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      disabled={isSubmitting}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        isFreelance
                          ? 'Tell me about your business, website/app features you need, and preferred launch date...'
                          : 'Describe the role, opportunity, or message...'
                      }
                      className="w-full px-4 py-3.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-[#ff2a2a] focus:ring-1 focus:ring-[#ff2a2a] transition-colors text-sm font-sans resize-none disabled:opacity-50"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-[#ff2a2a] hover:bg-[#d91e1e] disabled:bg-neutral-800 text-white font-bold text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,42,42,0.4)] hover:shadow-[0_0_35px_rgba(255,42,42,0.7)] active:scale-[0.98] cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>{isFreelance ? 'Request Freelance Quote' : 'Send Message'}</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
