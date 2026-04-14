import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowRight, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const titles = ['Software Engineer', 'AI / ML Engineer', 'Backend Developer'];

const socials = [
  { icon: Github,   href: 'https://github.com/abhisri15',                               label: 'GitHub'   },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/abhikalp-srivastava-00ab4122a/', label: 'LinkedIn' },
  { icon: Mail,     href: 'mailto:abhikalp15092003@gmail.com',                          label: 'Email'    },
];

const stats = [
  { value: '9.27', label: 'CGPA' },
  { value: '4+',   label: 'Internships' },
  { value: '15+',  label: 'Projects' },
  { value: '5+',   label: 'Awards' },
];

const techStack = ['Python', 'Java', 'Flask', 'GCP', 'Docker', 'TensorFlow', 'LLMs', 'RAG'];

const HeroSection = () => {
  const [currentTitle, setCurrentTitle] = useState(0);
  const { theme } = useTheme();

  useEffect(() => {
    ['1', '2'].forEach(n => { const i = new window.Image(); i.src = `/${n}.jpeg`; });
  }, []);

  useEffect(() => {
    const id = setInterval(() => setCurrentTitle(p => (p + 1) % titles.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

      {/* ── Left ──────────────────────────────────────── */}
      <motion.div
        className="space-y-7"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/60"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-mono text-xs text-gray-600 dark:text-gray-400">SWE @ UKG · Pune</span>
        </motion.div>

        {/* Name */}
        <div>
          <h1 className="text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight">
            <span className="text-gray-900 dark:text-white">Abhikalp</span>
            <br />
            <span className="bg-gradient-to-r from-accent-500 to-violet-500 bg-clip-text text-transparent">
              Srivastava
            </span>
          </h1>
        </div>

        {/* Animated title */}
        <div className="flex items-center gap-2 h-9">
          <span className="font-mono text-lg text-accent-500 select-none">$</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={currentTitle}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="font-mono text-xl font-medium text-gray-700 dark:text-gray-300 cursor-blink"
            >
              {titles[currentTitle]}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Bio */}
        <p className="text-base text-gray-500 dark:text-gray-400 leading-relaxed max-w-md">
          Building production-grade backend systems and agentic AI pipelines at UKG.
          B.Tech CSE graduate from IIIT Bhubaneswar with a passion for ML, cloud-native
          architecture, and shipping things that matter.
        </p>

        {/* CTA row */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://drive.google.com/file/d/1GSVaicSiq2d1wvDKLEsF-aAPlbz7uK6e/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-500 hover:bg-accent-600 text-white text-sm font-medium rounded-lg shadow-md shadow-accent-500/20 hover:shadow-accent-500/30 transition-all duration-200"
          >
            View Resume <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="mailto:abhikalp15092003@gmail.com"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-transparent text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg border border-gray-300/60 dark:border-gray-600/50 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-200"
          >
            Say Hello
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-2">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2 rounded-lg text-gray-400 dark:text-gray-500 border border-transparent hover:text-accent-500 hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-200"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </motion.div>

      {/* ── Right ─────────────────────────────────────── */}
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        {/* Profile image */}
        <div className="relative mx-auto w-72 h-72 md:w-80 md:h-80">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-400/30 to-violet-400/30 blur-xl scale-110" />
          <div className="relative w-full h-full rounded-2xl overflow-hidden ring-1 ring-white/20 dark:ring-gray-700/40 shadow-xl">
            <img
              src={theme === 'dark' ? '/1.jpeg' : '/2.jpeg'}
              alt="Abhikalp Srivastava"
              className="w-full h-full object-cover"
              style={{ transition: 'opacity 0.15s' }}
            />
          </div>
          {/* Accent dot decorations */}
          <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-accent-500 ring-2 ring-white dark:ring-gray-900" />
          <div className="absolute -bottom-1.5 -left-1.5 w-3.5 h-3.5 rounded-full bg-violet-500 ring-2 ring-white dark:ring-gray-900" />
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-2">
          {stats.map(s => (
            <div
              key={s.label}
              className="card text-center py-4 px-2"
            >
              <div className="font-mono text-lg font-bold text-accent-600 dark:text-accent-400">{s.value}</div>
              <div className="font-mono text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 uppercase tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <div className="card p-4">
          <p className="font-mono text-[10px] text-gray-400 dark:text-gray-500 mb-3 select-none">// core stack</p>
          <div className="flex flex-wrap gap-1.5">
            {techStack.map(t => (
              <span
                key={t}
                className="font-mono text-[11px] px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded border border-gray-200/70 dark:border-gray-700/50"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

    </div>

    {/* Scroll hint */}
    <motion.div
      className="flex justify-center pt-16 md:pt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
    >
      <button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="flex flex-col items-center gap-1.5 text-gray-300 dark:text-gray-600 hover:text-accent-400 dark:hover:text-accent-500 transition-colors"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase select-none">scroll</span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>
    </motion.div>
    </>
  );
};

export default HeroSection;
