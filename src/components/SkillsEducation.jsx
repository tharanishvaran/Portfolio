import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  Code2,
  Terminal,
  ExternalLink,
  Sparkles,
  FileText,
  Download,
} from 'lucide-react';

const RESUME_URL = `${import.meta.env.BASE_URL}Tharanishvaran-AIML-Resume.pdf`;

const SKILL_CATEGORIES = [
  {
    title: 'AI / ML & Generative AI',
    skills: [
      { name: 'Retrieval-Augmented Generation (RAG)', level: 'Advanced', highlight: 'SmartDoc AI Pipeline' },
      { name: 'Anthropic Claude API', level: 'Proficient', highlight: 'LLM Integration & Q&A' },
      { name: 'Sentence-Transformers', level: 'Proficient', highlight: 'Semantic Embeddings' },
      { name: 'ChromaDB (Vector DB)', level: 'Proficient', highlight: 'Vector Search & Persistence' },
    ],
  },
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', level: 'Advanced', highlight: 'AI/ML, FastAPI & Automation' },
      { name: 'Java', level: 'Advanced', highlight: '100% TCS NQT Hands-On & OOP' },
      { name: 'JavaScript (ES6+)', level: 'Advanced', highlight: 'Interactive Web & Client Apps' },
      { name: 'SQL & HTML5 / CSS3', level: 'Expert', highlight: 'Relational Logic & Markup' },
    ],
  },
  {
    title: 'Frontend & Client Websites',
    skills: [
      { name: 'React.js', level: 'Advanced', highlight: 'SPAs, Showrooms & Dashboards' },
      { name: 'Tailwind CSS', level: 'Advanced', highlight: 'Modern Responsive Styling' },
      { name: 'Responsive & Mobile-First UI', level: 'Expert', highlight: 'Shop & Business Storefronts' },
      { name: 'SEO & Custom Domains', level: 'Proficient', highlight: 'subampattucenter.in & Live Sites' },
    ],
  },
  {
    title: 'Backend, APIs & Auth',
    skills: [
      { name: 'FastAPI', level: 'Proficient', highlight: 'SmartDoc AI Backend APIs' },
      { name: 'Node.js & Express.js', level: 'Proficient', highlight: 'Pondy TechFix Full-Stack' },
      { name: 'PHP', level: 'Proficient', highlight: 'Cricket Scorer Auth & Backend' },
      { name: 'RESTful APIs & JWT Auth', level: 'Proficient', highlight: 'Secure Client-Server Flows' },
    ],
  },
  {
    title: 'Databases & Storage',
    skills: [
      { name: 'MySQL', level: 'Advanced', highlight: 'Pondy TechFix, SmartDoc & Scorer' },
      { name: 'MongoDB', level: 'Intermediate', highlight: 'NoSQL Document Modeling' },
      { name: 'ChromaDB', level: 'Proficient', highlight: 'Vector Similarity Search' },
      { name: 'localStorage & DBMS', level: 'Advanced', highlight: 'Session Recovery & ACID Design' },
    ],
  },
  {
    title: 'Cloud, Testing & CS Core',
    skills: [
      { name: 'Render & Netlify Hosting', level: 'Advanced', highlight: '6 Live Deployed Applications' },
      { name: 'AWS (Cloud Foundations)', level: 'Proficient', highlight: '20-Hr Verified Training Badge' },
      { name: 'Git / GitHub & Postman', level: 'Proficient', highlight: 'Version Control & API Testing' },
      { name: 'Playwright & DSA / OOP', level: 'Proficient', highlight: 'Web Automation & 40+ LeetCode' },
    ],
  },
];

const EDUCATION_HISTORY = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Sri Manakula Vinayagar Engineering College, Pondicherry',
    duration: '2025 – 2027 (Pursuing)',
    score: 'CGPA: 9.33 / 10',
    current: true,
    desc: 'Advanced software engineering, database management systems, algorithms, distributed computing, and emerging AI architectures.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: "St. Joseph's College of Arts and Science, Cuddalore",
    duration: '2022 – 2025',
    score: 'CGPA: 7.38 / 10',
    current: false,
    desc: 'Comprehensive computer science foundation, C & Java programming, web systems, database design, and mathematics.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC) — Tamil Nadu State Board',
    institution: 'Holy Flowers Higher Secondary School, Pondicherry',
    duration: '2020 – 2022',
    score: 'Marks: 85%',
    current: false,
    desc: 'Mathematics and Computer Science discipline with high academic standing.',
  },
];

const CERTIFICATIONS = [
  {
    title: 'TCS iON NQT – IT',
    issuer: 'Tata Consultancy Services',
    year: 'Aug 2026',
    badge: '71.43% Score',
    desc: '2143/3000 overall | Hands-On Programming: 600/600 (100% in Java) | Adv. Quant & Reasoning: 75.55%.',
  },
  {
    title: 'AWS – Cloud Foundations',
    issuer: 'Amazon Web Services (Credly Badge)',
    year: 'Apr 2026',
    badge: 'Cloud Certified',
    desc: 'Completed 20-hour training badge covering core cloud architecture, compute, storage, and security fundamentals.',
  },
  {
    title: 'Python Essentials',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    badge: 'Python Certified',
    desc: 'Comprehensive Python programming, data structures, modular logic, and application development.',
  },
  {
    title: 'Java Programming Certification',
    issuer: 'CSE Institute',
    year: '2024',
    badge: 'Java Certified',
    desc: 'Object-Oriented paradigms, exception handling, multithreading, and core Java engineering.',
  },
];

export default function SkillsEducation() {
  return (
    <section
      id="skills"
      className="relative w-full bg-[#0a0a0a] text-white py-32 px-6 md:px-12 border-t border-neutral-900 overflow-hidden scroll-mt-20"
    >
      {/* Floating Animated Ambient Glow Orbs */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -25, 0],
          opacity: [0.12, 0.2, 0.12],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -left-28 w-96 h-96 bg-[#ff2a2a]/20 rounded-full blur-[140px] pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 35, 0],
          opacity: [0.1, 0.18, 0.1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-1/3 -right-28 w-96 h-96 bg-[#ff2a2a]/15 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ff2a2a] animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-white/80">
              Skills From All Projects &amp; Credentials
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white"
          >
            Skills &amp; <span className="text-[#ff2a2a]">Education</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-4 text-neutral-400 font-sans text-base sm:text-lg leading-relaxed"
          >
            Battle-tested across 5 freelance client deployments and SmartDoc AI — spanning AI/ML RAG pipelines, full-stack React, Node.js, FastAPI, PHP, databases, and cloud hosting.
          </motion.p>
        </div>

        {/* LeetCode Special Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.015, y: -2 }}
          style={{ willChange: 'transform, opacity' }}
          className="mb-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#161616] via-[#1f1414] to-[#161616] border border-neutral-800 hover:border-[#ff2a2a]/60 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl transition-all duration-300 relative overflow-hidden group"
        >
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />

          <div className="flex items-center gap-4 relative z-10">
            <motion.div
              whileHover={{ rotate: 12, scale: 1.1 }}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="w-14 h-14 rounded-2xl bg-[#ff2a2a]/20 border border-[#ff2a2a]/50 flex items-center justify-center text-[#ff2a2a] shrink-0 shadow-lg shadow-[#ff2a2a]/20"
            >
              <Terminal className="w-7 h-7" />
            </motion.div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-widest text-[#ff2a2a] font-bold">
                  Coding Profile
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a2a] animate-ping" />
                <span className="text-xs font-mono text-neutral-300 font-semibold">
                  40+ LeetCode Solved &bull; 100% Java Hands-On (TCS NQT)
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-0.5">
                LeetCode Algorithmic Problem Solving
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                Active practice across arrays, strings, searching, sorting, and core object-oriented logic.
              </p>
            </div>
          </div>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://leetcode.com/u/tharanishvaran/"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-full bg-white hover:bg-[#ff2a2a] text-black hover:text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-2 shrink-0 shadow-lg hover:shadow-[0_0_25px_rgba(255,42,42,0.5)] cursor-pointer relative z-10"
          >
            <span>View LeetCode Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </motion.a>
        </motion.div>

        {/* Technical Capabilities Grid (3x2 Balanced Layout) */}
        <div className="mb-24">
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-extrabold font-display tracking-tight text-white mb-8 flex items-center gap-2"
          >
            <Code2 className="w-6 h-6 text-[#ff2a2a] animate-pulse" />
            <span>Technical Capabilities</span>
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 35, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6, scale: 1.02 }}
                style={{ willChange: 'transform, opacity' }}
                className="p-6 rounded-3xl bg-[#141414] border border-neutral-800/90 hover:border-[#ff2a2a]/60 transition-all duration-300 flex flex-col justify-between shadow-xl hover:shadow-[0_15px_40px_rgba(255,42,42,0.18)] group relative overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff2a2a]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div>
                  <h4 className="text-base font-bold font-display text-white border-b border-neutral-800 pb-3 mb-4 group-hover:text-[#ff2a2a] transition-colors flex items-center justify-between">
                    <span>{cat.title}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a2a] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                  <div className="space-y-3.5">
                    {cat.skills.map((s, i) => {
                      const proficiency =
                        s.level === 'Expert'
                          ? 96
                          : s.level === 'Advanced'
                          ? 90
                          : s.level === 'Proficient'
                          ? 84
                          : s.level === 'Intermediate'
                          ? 78
                          : 72;

                      return (
                        <motion.div
                          key={s.name}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.04 * i + 0.1 }}
                          className="flex flex-col gap-1"
                        >
                          <div className="flex items-center justify-between gap-2 text-sm">
                            <span className="font-semibold text-neutral-200 group-hover:text-white transition-colors">
                              {s.name}
                            </span>
                            <span className="text-[10px] font-mono text-[#ff2a2a] font-bold px-2 py-0.5 rounded bg-[#ff2a2a]/10 border border-[#ff2a2a]/20 shrink-0">
                              {s.level}
                            </span>
                          </div>

                          <div className="w-full h-1 bg-neutral-800/80 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${proficiency}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.9, delay: 0.15 + i * 0.05, ease: 'easeOut' }}
                              className="h-full bg-gradient-to-r from-[#ff2a2a] to-[#ff6666] rounded-full"
                            />
                          </div>

                          {s.highlight && (
                            <span className="text-[10px] font-mono text-neutral-400">{s.highlight}</span>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education & Certifications Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Education Timeline (Col 7) */}
          <div className="lg:col-span-7">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-extrabold font-display tracking-tight text-white mb-8 flex items-center gap-2"
            >
              <GraduationCap className="w-6 h-6 text-[#ff2a2a]" />
              <span>Academic Timeline</span>
            </motion.h3>

            <div className="space-y-6 relative border-l-2 border-neutral-800 pl-6 ml-3">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
                className="absolute -left-[2px] top-0 w-[2px] bg-gradient-to-b from-[#ff2a2a] via-[#ff5555] to-transparent pointer-events-none"
              />

              {EDUCATION_HISTORY.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ x: 6 }}
                  style={{ willChange: 'transform, opacity' }}
                  className="relative group transition-transform"
                >
                  <div
                    className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 transition-all ${
                      edu.current
                        ? 'bg-[#ff2a2a] border-white shadow-[0_0_20px_#ff2a2a] animate-pulse scale-110'
                        : 'bg-neutral-900 border-neutral-600 group-hover:border-[#ff2a2a] group-hover:bg-[#ff2a2a]'
                    }`}
                  />

                  <div className="p-6 rounded-2xl bg-[#141414] border border-neutral-800/90 group-hover:border-[#ff2a2a]/50 transition-all shadow-lg group-hover:shadow-[0_10px_30px_rgba(255,42,42,0.1)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-bold text-[#ff2a2a] uppercase tracking-wider flex items-center gap-1.5">
                        {edu.current && <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a2a] animate-ping" />}
                        <span>{edu.duration}</span>
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-xs font-mono font-semibold text-white border border-white/10">
                        {edu.score}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold font-display text-white group-hover:text-white">
                      {edu.degree}
                    </h4>
                    <p className="text-xs font-mono text-neutral-400 mt-1 mb-2">{edu.institution}</p>
                    <p className="text-xs text-neutral-300 font-sans leading-relaxed">{edu.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Dedicated Resume Download & Preview Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#1b1212] to-[#121212] border border-[#ff2a2a]/40 shadow-xl"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#ff2a2a]/15 border border-[#ff2a2a]/40 text-[#ff2a2a] shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#ff2a2a] font-bold">
                    AI / ML &amp; Full-Stack Resume
                  </span>
                  <h4 className="text-xl font-bold font-display text-white mt-0.5">
                    Tharanishvaran R — Resume (PDF)
                  </h4>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                    Download or view my complete AI/ML &amp; Full-Stack Developer resume including TCS iON NQT scores, AWS Cloud Foundations badge, and deployed projects.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={RESUME_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black hover:bg-[#ff2a2a] hover:text-white text-xs font-bold uppercase tracking-wider transition-all duration-300"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>View Resume</span>
                    </a>
                    <a
                      href={RESUME_URL}
                      download="Tharanishvaran-AIML-Resume.pdf"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff2a2a] hover:bg-[#d91e1e] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(255,42,42,0.4)]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Certifications (Col 5) */}
          <div className="lg:col-span-5">
            <motion.h3
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-extrabold font-display tracking-tight text-white mb-8 flex items-center gap-2"
            >
              <Award className="w-6 h-6 text-[#ff2a2a]" />
              <span>Verified Certifications</span>
            </motion.h3>

            <div className="space-y-5">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.02, y: -3 }}
                  style={{ willChange: 'transform, opacity' }}
                  className="p-5 sm:p-6 rounded-2xl bg-[#141414] border border-neutral-800/90 hover:border-[#ff2a2a]/60 transition-all shadow-lg hover:shadow-[0_12px_35px_rgba(255,42,42,0.18)] relative overflow-hidden group"
                >
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono text-[#ff2a2a] font-bold uppercase">{cert.year}</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#ff2a2a]/20 text-[#ff2a2a] border border-[#ff2a2a]/30">
                      {cert.badge}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold font-display text-white">{cert.title}</h4>
                  <p className="text-xs font-mono text-neutral-400 mt-0.5 mb-2">{cert.issuer}</p>
                  <p className="text-xs text-neutral-300 leading-relaxed font-sans">{cert.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
