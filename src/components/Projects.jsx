import React from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Activity,
  Wrench,
  Briefcase,
  Truck,
  Gem,
  Crown,
  MessageCircle,
  Globe,
} from 'lucide-react';

const PROJECTS = [
  {
    id: 'pondy-techfix',
    title: 'Pondy TechFix',
    tagline: 'Full-Stack Computer Service & E-Commerce Platform',
    category: 'Freelance Client Project',
    isClient: true,
    image: null,
    description:
      'Built and deployed a production-grade computer service and e-commerce platform for a freelance client in Puducherry. Includes online appointment booking, service requests, product browsing, custom system builder, location-based service tracking, JWT authentication, and an admin dashboard for managing offers.',
    highlights: [
      'Real-time service request & location-based repair tracking with booking flow',
      'Custom PC / system builder module with compatibility checks & product browsing',
      'Secure JWT-based authentication & user feedback system',
      'Admin dashboard for managing services, offers, and live Render deployment',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs', 'JWT', 'Render'],
    github: 'https://github.com/tharanishvaran/PondyTechFix',
    liveUrl: 'https://pondy-techfix.onrender.com/',
    metrics: 'Freelance Client Platform',
    badge: 'Freelance Client Project',
  },
  {
    id: 'smartdoc-ai',
    title: 'SmartDoc AI',
    tagline: 'AI-Powered RAG Learning & Document Q&A Platform',
    category: 'Personal AI / ML Project',
    isClient: false,
    image: `${import.meta.env.BASE_URL}smartdoc_preview.jpg`,
    description:
      'Engineered an AI-powered Retrieval-Augmented Generation (RAG) learning platform that answers questions across multiple uploaded documents using vector search and the Anthropic Claude API, complete with automated quiz generation, custom context extraction, and per-user performance tracking.',
    highlights: [
      'Multi-document Retrieval-Augmented Generation using ChromaDB vector search',
      'Semantic embeddings via Sentence-Transformers & Anthropic Claude API integration',
      'Automated quiz generation, custom context extraction & per-user analytics',
      'React.js frontend integrated with FastAPI backend and MySQL, deployed on Render',
    ],
    tech: ['Python', 'FastAPI', 'React.js', 'MySQL', 'ChromaDB', 'Sentence-Transformers', 'Claude API'],
    github: 'https://github.com/tharanishvaran',
    liveUrl: 'https://smart-document-ai-icgg.onrender.com',
    metrics: 'Full-Stack RAG Platform',
    badge: 'AI / ML RAG Project',
  },
  {
    id: 'angalamman-blue-metals',
    title: 'Angalamman Blue Metals',
    tagline: 'Construction Materials & Building Supplies Shop Website',
    category: 'Freelance Client Project',
    isClient: true,
    image: null,
    description:
      'Designed and delivered a responsive business website for Sri Angalamman Blue Metals, a Puducherry construction materials supplier. Showcases 20mm & 40mm blue metal aggregates, M-Sand, P-Sand, river sand, red bricks, gravel, and crusher powder with instant phone/WhatsApp tipper delivery booking.',
    highlights: [
      'Clean product showcase covering aggregates, M-Sand, P-Sand, bricks & gravel',
      'Direct phone & WhatsApp quick-order flow for site tipper deliveries',
      'Yard location & Puducherry service area details for local builders',
      'Mobile-first responsive layout deployed and maintained on Render',
    ],
    tech: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive Design', 'Render'],
    github: 'https://github.com/tharanishvaran',
    liveUrl: 'https://angalamman-blue-metals.onrender.com/',
    metrics: 'Live Client Business Site',
    badge: 'Freelance Client Project',
  },
  {
    id: 'subam-pattu-center',
    title: 'Subam Pattu Center',
    tagline: 'Traditional Silk Saree Retail Showroom Website',
    category: 'Freelance Client Project',
    isClient: true,
    image: null,
    description:
      'Crafted a custom digital storefront for Subam Pattu Center, a traditional silk saree shop in Siruvanthadu, Villupuram. Highlights Kanchipuram silk, semi-silk, cotton fabrics, and bridal collections with elegant visual presentation, store details, and custom domain deployment.',
    highlights: [
      'Elegant catalog presentation tailored for Kanchipuram & bridal silk collections',
      'Seamless browsing across mobile and desktop for showroom & online shoppers',
      'Direct customer inquiry, store location & ethnic wear category navigation',
      'Production deployment configured on live custom domain (subampattucenter.in)',
    ],
    tech: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'Custom Domain', 'SEO'],
    github: 'https://github.com/tharanishvaran',
    liveUrl: 'https://subampattucenter.in/',
    metrics: 'Live Custom Domain Site',
    badge: 'Freelance Client Project',
  },
  {
    id: 'bakkiyam-pattu-center',
    title: 'Bakkiyam Pattu Center',
    tagline: 'Heritage Silk Saree Showroom & Bridal Storefront',
    category: 'Freelance Client Project',
    isClient: true,
    image: null,
    description:
      'Built a refined showroom website for Bakkiyam Pattu Center in Siruvanthadu, Tamil Nadu. Showcases traditional Indian textile artistry including Kanchipuram and soft silk sarees, personal bridal consultations, heirloom saree care guidance, and convenient showroom contact flows.',
    highlights: [
      'Heritage-inspired UI showcasing Kanchipuram silk, soft silk & festive sarees',
      'Dedicated sections for bridal consultations & heirloom saree care services',
      'Fast, mobile-friendly customer experience with direct showroom contact',
      'Live cloud deployment hosted and verified on Render',
    ],
    tech: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive Design', 'Render'],
    github: 'https://github.com/tharanishvaran',
    liveUrl: 'https://bakkiyam-pattu-center.onrender.com/',
    metrics: 'Live Client Showroom Site',
    badge: 'Freelance Client Project',
  },
  {
    id: 'cricket-scorer',
    title: 'Cricket Scorer',
    tagline: 'Real-Time Ball-by-Ball Match Scoring & Scorecard App',
    category: 'Freelance Client Project',
    isClient: true,
    image: null,
    description:
      'Developed a responsive cricket scoring web application for a freelance client with ball-by-ball match tracking, automatically generated scorecards, PHP-based authentication, MySQL record persistence, and localStorage session recovery so match state survives page refreshes.',
    highlights: [
      'Real-time ball-by-ball tracking with strike rates, economy & run rate math',
      'Automatically generated player scorecards & match summaries',
      'PHP authentication paired with MySQL database record storage',
      'Browser localStorage state persistence to resume live sessions anytime',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'localStorage', 'Netlify'],
    github: 'https://github.com/tharanishvaran',
    liveUrl: 'https://cricketscorertharanish.netlify.app',
    metrics: 'Live Match Score Engine',
    badge: 'Freelance Client Project',
  },
];

function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <motion.img
        whileHover={{ scale: 1.07 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        src={project.image}
        alt={`${project.title} — ${project.category} by Tharanish Varan`}
        className="w-full h-full object-cover object-top"
      />
    );
  }

  if (project.id === 'pondy-techfix') {
    return (
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.4 }}
        className="w-full h-full p-4 bg-gradient-to-br from-[#1c1917] via-[#0f172a] to-[#0a0a0a] flex flex-col justify-between text-xs font-mono select-none"
      >
        <div className="flex items-center justify-between border-b border-amber-500/30 pb-2">
          <div className="flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[10px] text-amber-300 font-bold ml-1">
              Pondy TechFix &bull; Client Platform
            </span>
          </div>
          <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
            LIVE DEMO
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 my-1">
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
            <span className="text-[9px] text-neutral-400 block uppercase">Service Tracking</span>
            <span className="text-xs font-bold text-amber-400">Online Booking</span>
            <span className="text-[9px] text-emerald-400 block mt-0.5">&bull; Location-Based</span>
          </div>
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
            <span className="text-[9px] text-neutral-400 block uppercase">Custom Builder</span>
            <span className="text-xs font-bold text-white">JWT &bull; REST APIs</span>
            <span className="text-[9px] text-sky-400 block mt-0.5">&bull; Admin Dashboard</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-1 border-t border-amber-500/20">
          <span className="text-neutral-300">React &bull; Node.js &bull; MySQL</span>
          <span className="text-emerald-400 font-bold">Status: Live</span>
        </div>
      </motion.div>
    );
  }

  if (project.id === 'angalamman-blue-metals') {
    return (
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.4 }}
        className="w-full h-full p-4 bg-gradient-to-br from-[#1f2937] via-[#111827] to-[#0c0a09] flex flex-col justify-between text-xs font-mono select-none"
      >
        <div className="flex items-center justify-between border-b border-orange-500/30 pb-2">
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-orange-400" />
            <span className="text-[10px] text-orange-300 font-bold ml-1">
              Angalamman Blue Metals
            </span>
          </div>
          <span className="text-[9px] px-2 py-0.5 rounded bg-orange-500/20 text-orange-300 border border-orange-500/30 font-bold">
            LIVE SHOP
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 my-1">
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
            <span className="text-[9px] text-neutral-400 block uppercase">Materials</span>
            <span className="text-xs font-bold text-orange-300">20mm / 40mm Metal</span>
            <span className="text-[9px] text-neutral-300 block mt-0.5">&bull; M-Sand &amp; P-Sand</span>
          </div>
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
            <span className="text-[9px] text-neutral-400 block uppercase">Delivery</span>
            <span className="text-xs font-bold text-white">Tipper Dispatch</span>
            <span className="text-[9px] text-emerald-400 block mt-0.5">&bull; Phone / WhatsApp</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-1 border-t border-orange-500/20">
          <span className="text-neutral-300">Puducherry Building Supplies</span>
          <span className="text-emerald-400 font-bold">Render: Live</span>
        </div>
      </motion.div>
    );
  }

  if (project.id === 'subam-pattu-center') {
    return (
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.4 }}
        className="w-full h-full p-4 bg-gradient-to-br from-[#4c0519] via-[#2e0514] to-[#0f0a0c] flex flex-col justify-between text-xs font-mono select-none"
      >
        <div className="flex items-center justify-between border-b border-amber-400/30 pb-2">
          <div className="flex items-center gap-1.5">
            <Gem className="w-3.5 h-3.5 text-amber-300" />
            <span className="text-[10px] text-amber-200 font-bold ml-1">
              Subam Pattu Center &bull; Silk Shop
            </span>
          </div>
          <span className="text-[9px] px-2 py-0.5 rounded bg-amber-400/20 text-amber-200 border border-amber-300/30 font-bold">
            CUSTOM DOMAIN
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 my-1">
          <div className="p-2.5 rounded-lg bg-white/5 border border-amber-400/20">
            <span className="text-[9px] text-amber-200/70 block uppercase">Collection</span>
            <span className="text-xs font-bold text-amber-200">Kanchipuram Silk</span>
            <span className="text-[9px] text-rose-200 block mt-0.5">&bull; Bridal &amp; Semi-Silk</span>
          </div>
          <div className="p-2.5 rounded-lg bg-white/5 border border-amber-400/20">
            <span className="text-[9px] text-amber-200/70 block uppercase">Storefront</span>
            <span className="text-xs font-bold text-white">Siruvanthadu</span>
            <span className="text-[9px] text-emerald-300 block mt-0.5">&bull; subampattucenter.in</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-rose-200/80 pt-1 border-t border-amber-400/20">
          <span>Traditional Ethnic Wear Retail</span>
          <span className="text-amber-300 font-bold">Status: Live</span>
        </div>
      </motion.div>
    );
  }

  if (project.id === 'bakkiyam-pattu-center') {
    return (
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.4 }}
        className="w-full h-full p-4 bg-gradient-to-br from-[#3b0764] via-[#4a044e] to-[#120714] flex flex-col justify-between text-xs font-mono select-none"
      >
        <div className="flex items-center justify-between border-b border-yellow-400/30 pb-2">
          <div className="flex items-center gap-1.5">
            <Crown className="w-3.5 h-3.5 text-yellow-300" />
            <span className="text-[10px] text-yellow-200 font-bold ml-1">
              Bakkiyam Pattu Center
            </span>
          </div>
          <span className="text-[9px] px-2 py-0.5 rounded bg-yellow-400/20 text-yellow-200 border border-yellow-300/30 font-bold">
            LIVE SHOP
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 my-1">
          <div className="p-2.5 rounded-lg bg-white/5 border border-yellow-300/20">
            <span className="text-[9px] text-purple-200/70 block uppercase">Heritage Silks</span>
            <span className="text-xs font-bold text-yellow-200">Soft &amp; Pure Silk</span>
            <span className="text-[9px] text-pink-200 block mt-0.5">&bull; Wedding &amp; Festive</span>
          </div>
          <div className="p-2.5 rounded-lg bg-white/5 border border-yellow-300/20">
            <span className="text-[9px] text-purple-200/70 block uppercase">Services</span>
            <span className="text-xs font-bold text-white">Bridal Consults</span>
            <span className="text-[9px] text-emerald-300 block mt-0.5">&bull; Saree Care Guide</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-purple-200/80 pt-1 border-t border-yellow-400/20">
          <span>Siruvanthadu, Tamil Nadu</span>
          <span className="text-yellow-300 font-bold">Render: Live</span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.4 }}
      className="w-full h-full p-4 bg-gradient-to-br from-[#064e3b] via-[#022c22] to-[#0f172a] flex flex-col justify-between text-xs font-mono select-none"
    >
      <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-[10px] font-bold text-emerald-300">LIVE MATCH SCORING (PHP/MySQL)</span>
        </div>
        <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
          LIVE DEMO
        </span>
      </div>

      <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/30 flex items-center justify-between">
        <div>
          <span className="text-[10px] text-neutral-400 block uppercase">Target: 178 Runs</span>
          <span className="text-lg font-black font-display text-white">164 / 4</span>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-neutral-400 block">Req. Run Rate</span>
          <span className="text-xs font-bold text-emerald-400">10.50 RPO</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-emerald-200/80 pt-1 border-t border-emerald-500/20">
        <span>Auto Scorecard &bull; localStorage</span>
        <span className="text-white font-semibold">Netlify: Live</span>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="projects" className="relative w-full bg-[#0d0d0d] text-white py-32 px-6 md:px-12 overflow-hidden scroll-mt-20">
      {/* Dynamic Animated Background Glows */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -left-48 w-96 h-96 rounded-full bg-[#ff2a2a]/15 blur-[140px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 -right-48 w-96 h-96 rounded-full bg-[#ff2a2a]/15 blur-[140px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#ff2a2a] animate-pulse" />
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-white/80">
                5 Freelance Client Projects &bull; 1 AI/ML RAG Project
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white">
              Live <span className="text-[#ff2a2a]">Projects</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-sm md:text-base text-neutral-400 font-sans max-w-md leading-relaxed"
          >
            Real-world deployed websites and full-stack applications by Tharanish Varan — including 5 freelance client deliveries and an AI-powered RAG learning platform, all with live demonstrations.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: (idx % 2) * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{
                y: -8,
                scale: 1.015,
                transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
              }}
              style={{ willChange: 'transform, opacity' }}
              className="flex flex-col justify-between rounded-3xl bg-[#141414] border border-neutral-800 p-6 sm:p-7 hover:border-[#ff2a2a]/70 transition-colors duration-500 shadow-xl hover:shadow-[0_25px_60px_rgba(255,42,42,0.2)] group relative overflow-hidden"
            >
              {/* Subtle Card Corner Highlight */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-tr-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div>
                {/* Visual Preview / Interactive Card Mockup */}
                <div className="relative w-full h-48 sm:h-52 rounded-2xl overflow-hidden mb-6 bg-neutral-900 border border-neutral-800 shadow-inner">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full h-full relative cursor-pointer group/link"
                    title={`Open ${project.title} Live Demonstration`}
                  >
                    <ProjectVisual project={project} />
                    <div className="absolute inset-0 bg-black/55 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-mono text-xs font-bold backdrop-blur-[2px]">
                      <ExternalLink className="w-4 h-4 text-[#ff2a2a]" />
                      <span>Open Live Demonstration</span>
                    </div>
                  </a>

                  {/* Order Number + Client / AI Pill */}
                  <div className="absolute bottom-2 left-2 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-black/85 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-[#ff2a2a]">
                      0{idx + 1}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-black/85 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white flex items-center gap-1">
                      {project.isClient ? (
                        <>
                          <Briefcase className="w-3 h-3 text-emerald-400" />
                          <span>Client Project &bull; Freelance</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3 h-3 text-[#ff2a2a]" />
                          <span>AI / ML Project</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>

                {/* Top Badge & Action Links */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full border inline-flex items-center gap-1.5 ${
                      project.isClient
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-[#ff2a2a]/10 border-[#ff2a2a]/35 text-[#ff2a2a]'
                    }`}
                  >
                    {project.isClient ? (
                      <Briefcase className="w-3 h-3" />
                    ) : (
                      <Sparkles className="w-3 h-3" />
                    )}
                    <span>{project.badge}</span>
                  </span>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ff2a2a] hover:bg-[#d91e1e] text-white text-[11px] font-mono font-bold transition-all duration-300 hover:scale-105 shadow-[0_0_15px_rgba(255,42,42,0.35)]"
                      title={`Launch ${project.title} Live Demonstration`}
                    >
                      <Globe className="w-3 h-3" />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-full bg-white/5 hover:bg-white hover:text-black text-white/70 transition-all duration-300 hover:scale-110"
                      title="View GitHub Profile / Code"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Project Title & Tagline */}
                <h3 className="text-2xl font-extrabold font-display tracking-tight text-white group-hover:text-[#ff2a2a] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-neutral-400 font-medium tracking-wide mt-1 mb-4">
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="text-sm text-neutral-300 leading-relaxed font-sans mb-6">
                  {project.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 mb-6">
                  {project.highlights.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.06 * i + 0.15 }}
                      className="flex items-start gap-2 text-xs text-neutral-400"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#ff2a2a] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Tech Stack Pills & Direct Live Demo Link */}
              <div className="pt-6 border-t border-neutral-800/80">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-300 group-hover:border-neutral-700 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-neutral-400">
                  <span>
                    Type:{' '}
                    <strong className={project.isClient ? 'text-emerald-300 font-semibold' : 'text-white font-semibold'}>
                      {project.isClient ? 'Freelance Client' : 'AI / ML Project'}
                    </strong>
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#ff2a2a] hover:text-white font-bold transition-colors"
                    >
                      <span>Live Demonstration</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-400 hover:text-white font-semibold transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hire for Freelance Projects Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#1a1212] via-[#221010] to-[#141414] border border-[#ff2a2a]/40 shadow-[0_20px_60px_rgba(255,42,42,0.12)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff2a2a]/15 border border-[#ff2a2a]/35 text-[#ff2a2a] text-[11px] font-mono font-bold uppercase tracking-wider mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Available for Freelance Projects</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
              Need a Website, Business Portal, or AI Solution Built?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-neutral-300 font-sans leading-relaxed">
              From local retail &amp; showroom websites to full-stack web apps and AI/RAG tools — hire me directly to design, build, and deploy your project end-to-end.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollToContact}
              className="px-6 py-3.5 rounded-full bg-[#ff2a2a] hover:bg-[#d91e1e] text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-[0_0_25px_rgba(255,42,42,0.5)] flex items-center gap-2 cursor-pointer"
            >
              <span>Hire Me for Freelance</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="https://wa.me/919994421390?text=Hi%20Tharanish%2C%20I%20would%20like%20to%20hire%20you%20to%20build%20a%20freelance%20project."
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
