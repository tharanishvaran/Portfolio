import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ChevronDown, Sparkles, ArrowRight, Volume2, VolumeX, RotateCcw, FileText } from 'lucide-react';

export default function Hero({ isReady }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isEnded, setIsEnded] = useState(false);

  // Initialize video element directly on mount with muted properties to guarantee browser autoplay compliance
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
    }
  }, []);

  // Synchronize playback with Preloader completion
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!isReady) {
      // While preloader is active, keep video paused at 0:00 so speech isn't wasted
      try {
        video.pause();
        video.currentTime = 0;
      } catch (_) {}
    } else {
      // Preloader animation has finished: start smooth muted background reel from 0:00
      video.currentTime = 0;
      video.muted = true;
      video.defaultMuted = true;
      setIsMuted(true);
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsEnded(false);
          })
          .catch((err) => {
            console.warn('Muted background autoplay note:', err);
          });
      }
    }
  }, [isReady]);

  // Handle video ending naturally
  const handleVideoEnded = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isMuted) {
      // Ambient background mode: loop seamlessly so the hero background stays alive
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      // Audio speech mode: intro finished cleanly! Pause and invite user to replay
      video.pause();
      setIsPlaying(false);
      setIsEnded(true);
    }
  };

  // Dedicated Audio Mute / Unmute Toggle Handler
  const handleToggleMute = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const video = videoRef.current;
    if (!video) return;

    if (isMuted) {
      // User tapped to UNMUTE and listen!
      video.muted = false;
      video.volume = 1.0;
      setIsMuted(false);

      // If video had ended, was paused, or near end, restart from beginning so speech is heard in full
      if (video.paused || isEnded || video.ended || video.currentTime >= (video.duration || 10.0) - 0.3) {
        video.currentTime = 0;
        setIsEnded(false);
      }
      video
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.warn('Audio play request error:', err);
        });
    } else {
      // User tapped to MUTE
      video.muted = true;
      setIsMuted(true);
    }
  };

  // Primary Reel Controller: Single-Click Play with Sound / Pause / Replay
  const handleTogglePlayPause = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const video = videoRef.current;
    if (!video) return;

    if (isEnded || video.ended) {
      // Replay speech with sound from beginning
      video.currentTime = 0;
      video.muted = false;
      video.volume = 1.0;
      setIsMuted(false);
      setIsEnded(false);
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else if (video.paused) {
      // Resuming from pause: play with sound
      video.muted = false;
      video.volume = 1.0;
      setIsMuted(false);
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else if (isMuted) {
      // Video is running as muted background: user clicked Play Reel to hear it!
      // Start from 0:00 with full sound!
      video.currentTime = 0;
      video.muted = false;
      video.volume = 1.0;
      setIsMuted(false);
      setIsEnded(false);
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      // Currently playing with sound: pause it
      video.pause();
      setIsPlaying(false);
    }
  };

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[100svh] lg:h-[100dvh] lg:min-h-[640px] flex flex-col justify-end lg:justify-center overflow-hidden bg-[#0a0a0a] select-none"
    >
      {/* Full-Screen Background AI Video (Responsive for Mobile & Desktop) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          playsInline
          webkit-playsinline="true"
          preload="auto"
          muted
          poster={`${import.meta.env.BASE_URL}hero-poster.jpg`}
          onLoadedData={() => setVideoLoaded(true)}
          onCanPlay={() => setVideoLoaded(true)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={handleVideoEnded}
          className="w-full h-full object-cover object-[50%_15%] sm:object-[50%_18%] lg:object-center transition-opacity duration-700"
          style={{ opacity: videoLoaded ? 1 : 0.9 }}
        >
          <source src={`${import.meta.env.BASE_URL}ai-video.mp4`} type="video/mp4" />
          <img
            src={`${import.meta.env.BASE_URL}hero-poster.jpg`}
            alt="Tharanish Varan — Freelance Full-Stack Developer and MCA Student from Pondicherry"
            className="w-full h-full object-cover object-[50%_15%] lg:object-center"
          />
        </video>

        {/* Responsive Gradient Overlays (Keep face clear & ensure crisp text readability) */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-0 bg-gradient-to-b from-black/45 via-transparent via-35% to-[#0a0a0a]/95 to-82% pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/90 via-[#0a0a0a]/55 via-36% to-transparent to-64% pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent via-25% to-black/35 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-gradient-to-l from-black/45 via-transparent via-22% to-transparent pointer-events-none"
        />
      </div>

      {/* Floating Audio Toggle Button (Top-Right below Navbar) */}
      <div className="absolute top-20 sm:top-24 right-4 sm:right-6 md:right-12 z-20">
        <AnimatePresence mode="wait">
          {isMuted ? (
            <motion.button
              key="btn-unmute"
              initial={{ opacity: 0, scale: 0.9, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -8 }}
              type="button"
              onClick={handleToggleMute}
              aria-label="Unmute audio"
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#ff2a2a] hover:bg-[#d91e1e] text-white font-mono font-bold text-[10px] sm:text-xs uppercase tracking-wider shadow-[0_0_24px_rgba(255,42,42,0.65)] flex items-center gap-1.5 sm:gap-2 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Unmute Audio</span>
            </motion.button>
          ) : (
            <motion.button
              key="btn-mute"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              type="button"
              onClick={handleToggleMute}
              aria-label="Mute audio"
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-black/65 hover:bg-black/85 border border-white/25 hover:border-[#ff2a2a] backdrop-blur-xl text-white shadow-xl flex items-center gap-1.5 sm:gap-2 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ff2a2a] animate-pulse" />
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-white font-bold">
                Sound On &bull; Mute
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Foreground Hero Content (Bottom on Mobile, Left on Desktop to Keep Face Clear) */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-12 pt-28 pb-8 sm:pb-12 lg:py-0 lg:pt-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12">
        {/* Left Column: Bio Content & Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:max-w-[42%] xl:max-w-[44%] text-left"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-black/50 lg:bg-white/10 border border-white/15 backdrop-blur-md mb-2.5 sm:mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#ff2a2a] animate-pulse" />
            <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-wider text-white uppercase">
              Tharanish Varan &bull; MCA Student &bull; Freelance Developer
            </span>
          </div>

          {/* Headings */}
          <div className="space-y-0.5 sm:space-y-1.5">
            <h2 className="text-2xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold font-display tracking-tight text-white/95 drop-shadow-md">
              Hi, I'm a
            </h2>
            <h1 className="text-[28px] sm:text-5xl md:text-6xl xl:text-6xl font-black font-display tracking-tight uppercase text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/80 leading-[1.05] drop-shadow-md">
              Software Developer
            </h1>
          </div>

          {/* Subheading Intro */}
          <p className="mt-2.5 sm:mt-4 text-[13px] sm:text-base xl:text-[17px] text-neutral-200 font-sans leading-snug sm:leading-relaxed max-w-md xl:max-w-lg font-normal drop-shadow">
            I'm <strong className="text-white">Tharanish Varan</strong> — a freelance full-stack developer and MCA student from Pondicherry, passionate about building intelligent, practical, and scalable software solutions with React, Python, Java, and AI/ML technologies.
          </p>

          {/* Action CTAs & Mobile Reel Control */}
          <div className="mt-4 sm:mt-6 lg:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            {/* Primary CTA: View My Work */}
            <button
              type="button"
              onClick={() => scrollTo('#projects')}
              className="px-5 py-3 sm:px-7 sm:py-3.5 rounded-full bg-white text-black font-bold text-[11px] sm:text-sm uppercase tracking-wider transition-all duration-300 hover:bg-[#ff2a2a] hover:text-white hover:scale-105 hover:shadow-[0_0_25px_rgba(255,42,42,0.6)] active:scale-95 flex items-center gap-2 group cursor-pointer"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            {/* Secondary CTA: Hire for Freelance */}
            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="px-5 py-3 sm:px-7 sm:py-3.5 rounded-full bg-black/60 border border-white/25 backdrop-blur-xl text-white font-semibold text-[11px] sm:text-sm uppercase tracking-wider transition-all duration-300 hover:bg-white/20 hover:border-white/50 active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <span>Hire for Freelance</span>
              <Sparkles className="w-4 h-4 text-[#ff2a2a]" />
            </button>

            {/* Resume PDF Link */}
            <a
              href={`${import.meta.env.BASE_URL}Tharanishvaran-AIML-Resume.pdf`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl text-white font-semibold text-[11px] sm:text-sm uppercase tracking-wider transition-all duration-300 hover:bg-white hover:text-black active:scale-95 flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#ff2a2a]" />
              <span>Resume</span>
            </a>

            {/* Mobile Play / Pause / Replay Pill Button */}
            <button
              type="button"
              onClick={handleTogglePlayPause}
              aria-label={
                isEnded
                  ? 'Replay reel'
                  : isPlaying && !isMuted
                  ? 'Pause reel'
                  : 'Play reel with sound'
              }
              className="lg:hidden px-4 py-3 rounded-full bg-black/65 border border-white/30 backdrop-blur-xl text-white font-mono font-bold text-[11px] uppercase tracking-wider flex items-center gap-1.5 active:scale-95 hover:border-[#ff2a2a] cursor-pointer"
            >
              {isEnded ? (
                <RotateCcw className="w-3.5 h-3.5 text-white" />
              ) : isPlaying && !isMuted ? (
                <Pause className="w-3.5 h-3.5 text-[#ff2a2a]" />
              ) : (
                <Play className="w-3.5 h-3.5 ml-0.5 text-white" />
              )}
              <span>
                {isEnded
                  ? 'Replay'
                  : isPlaying && !isMuted
                  ? 'Pause'
                  : 'Play Audio'}
              </span>
            </button>
          </div>
        </motion.div>

        {/* Right Side: Desktop-Only Circular Glassmorphic Play Reel Controller */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex flex-col items-center justify-center gap-3 lg:pr-4 xl:pr-8 lg:mb-12"
        >
          <div className="relative group">
            {/* Outer Pulsing Glow Ring */}
            <div
              className={`absolute -inset-4 rounded-full bg-[#ff2a2a]/25 blur-xl transition-opacity duration-500 group-hover:opacity-100 ${
                isPlaying && !isMuted ? 'opacity-80 animate-pulse' : 'opacity-20'
              }`}
            />

            {/* Orbiting Rotating Dashed Ring */}
            <svg
              className="absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] animate-spin-slow pointer-events-none text-white/30"
              viewBox="0 0 120 120"
            >
              <circle
                cx="60"
                cy="60"
                r="56"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
            </svg>

            {/* Play/Pause/Replay Button Circle */}
            <button
              type="button"
              onClick={handleTogglePlayPause}
              aria-label={
                isEnded
                  ? 'Replay video'
                  : isPlaying && !isMuted
                  ? 'Pause video'
                  : 'Play video with sound'
              }
              className="relative w-24 h-24 xl:w-28 xl:h-28 rounded-full bg-black/50 border border-white/40 backdrop-blur-2xl flex items-center justify-center text-white transition-all duration-500 hover:scale-110 hover:border-[#ff2a2a] hover:shadow-[0_0_35px_rgba(255,42,42,0.8)] shadow-2xl cursor-pointer"
            >
              {isEnded ? (
                <RotateCcw className="w-9 h-9 xl:w-10 xl:h-10 text-white fill-none transition-transform duration-300" />
              ) : isPlaying && !isMuted ? (
                <Pause className="w-9 h-9 xl:w-10 xl:h-10 text-white fill-current transition-transform duration-300" />
              ) : (
                <Play className="w-9 h-9 xl:w-10 xl:h-10 text-white fill-current ml-1 transition-transform duration-300" />
              )}
            </button>
          </div>

          {/* Status Label */}
          <div className="text-center">
            <span className="text-[11px] font-mono font-bold tracking-[0.22em] uppercase text-white/95 drop-shadow">
              {isEnded
                ? 'REPLAY REEL'
                : isPlaying && !isMuted
                ? 'PAUSE REEL'
                : 'PLAY WITH SOUND'}
            </span>
            <p className="text-[10px] font-mono text-white/60 tracking-wider mt-0.5 drop-shadow">
              {isPlaying && !isMuted ? 'AUDIO PLAYING' : 'AI INTRO SHOWCASE'}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Desktop Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="hidden md:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 z-20 cursor-pointer"
        onClick={() => scrollTo('#about')}
      >
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-white/65 drop-shadow">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="p-1.5 rounded-full border border-white/25 bg-black/45 backdrop-blur-md text-white/85 hover:text-white hover:border-[#ff2a2a] transition-colors"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
