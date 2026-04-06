import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Sun, Moon, Menu, X, ArrowUpRight, ExternalLink } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import AboutSection from '../components/sections/AboutSection';
import ResumeSection from '../components/sections/ResumeSection';
import ContactSection from '../components/sections/ContactSection';
import ErrorBoundary from '../components/utils/ErrorBoundary';

const PortfolioSection = lazy(() => import('../components/sections/PortfolioSection'));
const BlogSection     = lazy(() => import('../components/sections/BlogSection'));

const navItems = [
  { id: 'about',     label: 'About',   num: '01' },
  { id: 'resume',    label: 'Resume',  num: '02' },
  { id: 'portfolio', label: 'Work',    num: '03' },
  { id: 'blog',      label: 'Blog',    num: '04' },
  { id: 'contact',   label: 'Contact', num: '05' },
];

const titles   = ['Software Engineer', 'AI / ML Engineer', 'Backend Developer'];

const socials = [
  { icon: Github,   href: 'https://github.com/abhisri15',                               label: 'GitHub'   },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/abhikalp-srivastava-00ab4122a/', label: 'LinkedIn' },
  { icon: Mail,     href: 'mailto:abhikalp15092003@gmail.com',                          label: 'Email'    },
];

const Spinner = () => (
  <div className="py-32 flex justify-center">
    <div className="w-5 h-5 border-2 border-accent-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

const Divider = () => (
  <div className="border-t border-gray-100 dark:border-white/[0.04]" />
);

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const [active,       setActive]       = useState('about');
  const [titleIdx,     setTitleIdx]     = useState(0);
  const [progress,     setProgress]     = useState(0);
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [sectionPositions, setSectionPositions] = useState<Record<string, number>>({});

  /* Preload images */
  useEffect(() => {
    ['1', '2'].forEach(n => { const i = new window.Image(); i.src = `/${n}.jpeg`; });
  }, []);

  /* Title cycling */
  useEffect(() => {
    const id = setInterval(() => setTitleIdx(p => (p + 1) % titles.length), 3000);
    return () => clearInterval(id);
  }, []);

  /* Scroll progress + spy + section position tracking */
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);

      const positions: Record<string, number> = {};
      const mainEl = document.querySelector('main');
      if (mainEl) {
        const mainRect = mainEl.getBoundingClientRect();
        const mainHeight = mainEl.scrollHeight;
        navItems.forEach(({ id }) => {
          const el = document.getElementById(id);
          if (el) {
            const elRect = el.getBoundingClientRect();
            const headingOffset = 80;
            const elTop = elRect.top + headingOffset - mainRect.top + mainEl.offsetTop;
            positions[id] = (elTop / mainHeight) * 100;
          }
        });
        setSectionPositions(positions);
      }

      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          setActive(navItems[i].id);
          return;
        }
      }
      setActive('about');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <ErrorBoundary>

      {/* ── Top scroll-progress bar ───────────── */}
      <div
        className="fixed top-0 left-0 h-[2px] z-[200] transition-all duration-75"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #8b5cf6, #c084fc, #f472b6)',
        }}
      />

      {/* ── Fixed theme toggle (top-right) ───── */}
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-[201] hidden lg:flex items-center justify-center w-11 h-11 rounded-xl bg-white/80 dark:bg-white/[0.07] border border-gray-200/60 dark:border-white/[0.08] shadow-lg shadow-accent-500/10 hover:shadow-accent-500/20 hover:border-accent-400/50 text-gray-500 dark:text-gray-400 hover:text-accent-600 dark:hover:text-accent-400 backdrop-blur-md transition-all duration-200"
        aria-label="Toggle theme"
      >
        <AnimatePresence mode="wait">
          {theme === 'dark' ? (
            <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <Sun className="w-5 h-5" />
            </motion.div>
          ) : (
            <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <Moon className="w-5 h-5" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* ── Mobile header ─────────────────────── */}
      <header className="lg:hidden sticky top-0 z-50 bg-[#f8f8f9]/90 dark:bg-[#080808]/90 backdrop-blur border-b border-gray-100 dark:border-white/[0.04]">
        <div className="flex items-center justify-between px-5 h-14">
          <span className="font-mono font-bold text-sm text-gray-900 dark:text-white">
            Abhikalp<span className="text-accent-500">.</span>dev
          </span>
          <div className="flex items-center gap-1">
            <button onClick={toggleTheme} className="p-2 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => setMenuOpen(v => !v)} className="p-2 rounded-lg text-gray-400">
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden border-t border-gray-100 dark:border-white/[0.04] bg-[#f8f8f9] dark:bg-[#080808]"
            >
              <div className="px-5 py-3 flex flex-col gap-0.5">
                {navItems.map(({ id, label }) => (
                  <button key={id} onClick={() => scrollTo(id)}
                    className={`text-left py-2.5 px-3 rounded-lg text-sm font-mono transition-colors ${
                      active === id
                        ? 'text-accent-600 dark:text-accent-400 bg-accent-50 dark:bg-accent-500/10'
                        : 'text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Split layout ──────────────────────── */}
      <div className="max-w-[1440px] mx-auto lg:flex lg:items-start">

        {/* ══ LEFT PANEL ══════════════════════════ */}
        <aside className="
          lg:sticky lg:top-0 lg:h-screen lg:w-[520px] lg:flex-shrink-0
          lg:flex lg:flex-col lg:py-14 lg:pl-12 lg:pr-10
          px-6 pt-10 pb-8
        ">

          {/* ─ Hero block ───── */}
          <motion.div
            className="flex-1 flex flex-col gap-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            {/* Profile image */}
            <div className="relative w-[220px] h-[220px] flex-shrink-0">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent-400/20 to-fuchsia-400/15 blur-2xl pointer-events-none" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden ring-[3px] ring-accent-400/30 shadow-2xl shadow-accent-500/20">
                <img
                  src={theme === 'dark' ? '/1.jpeg' : '/2.jpeg'}
                  alt="Abhikalp Srivastava"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  style={{ transition: 'opacity 0.15s' }}
                />
              </div>
            </div>

            {/* Status */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.07] w-fit shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="font-mono text-sm text-gray-600 dark:text-gray-400">SWE @ UKG · Pune</span>
            </div>

            {/* Name */}
            <div>
              <h1 className="font-bold leading-[1.08] tracking-tight">
                <span className="block text-6xl lg:text-[4.2rem] text-gray-900 dark:text-white">Abhikalp</span>
                <span className="block text-6xl lg:text-[4.2rem] gradient-text">Srivastava</span>
              </h1>
            </div>

            {/* Animated role */}
            <div className="flex items-center gap-2.5 h-8">
              <span className="font-mono text-accent-500 text-lg select-none">$</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={titleIdx}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.18 }}
                  className="font-mono text-lg text-gray-600 dark:text-gray-400 cursor-blink"
                >
                  {titles[titleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Bio */}
            <p className="text-[1.05rem] text-gray-500 dark:text-gray-400 leading-relaxed max-w-[400px]">
              Building production-grade backend systems and agentic AI pipelines at UKG.
              B.Tech CSE · IIIT Bhubaneswar · CGPA&nbsp;9.27.
            </p>

            {/* CTA links */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://drive.google.com/file/d/1xvys5_d_xIXIQPj0ZjBuZjKI0kFbvvXN/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent-500 hover:bg-accent-600 text-white text-sm font-mono rounded-xl shadow-lg shadow-accent-500/25 transition-all duration-200"
              >
                View Resume <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-mono text-gray-600 dark:text-gray-400 rounded-xl border border-gray-200 dark:border-white/[0.08] hover:border-accent-400/50 hover:text-accent-600 dark:hover:text-accent-400 transition-all duration-200"
              >
                Say Hello
              </button>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 pt-3">
              {[
                { v: '9.27', l: 'CGPA'       },
                { v: '15+',  l: 'Projects'   },
                { v: '5+',   l: 'Awards'     },
              ].map(s => (
                <div key={s.l} className="card card-hover text-center py-6 px-3">
                  <div className="font-mono text-3xl font-bold text-accent-600 dark:text-accent-400">{s.v}</div>
                  <div className="font-mono text-xs text-gray-400 uppercase tracking-widest mt-1.5">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ─ Nav (desktop only) ───── */}
          <motion.nav
            className="hidden lg:flex flex-col gap-1.5 pt-8 pb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            {navItems.map(({ id, label, num }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="group flex items-center gap-4 py-2 text-left"
              >
                {/* Animated line */}
                <div className={`h-[1.5px] rounded-full transition-all duration-300 ${
                  active === id
                    ? 'w-12 bg-accent-500'
                    : 'w-5 bg-gray-300 dark:bg-gray-700 group-hover:w-8 group-hover:bg-gray-400 dark:group-hover:bg-gray-500'
                }`} />
                <span className={`font-mono text-xs tracking-[0.12em] uppercase transition-all duration-200 ${
                  active === id
                    ? 'text-accent-600 dark:text-accent-400 font-semibold'
                    : 'text-gray-400 dark:text-gray-600 group-hover:text-gray-700 dark:group-hover:text-gray-300'
                }`}>
                  {label}
                </span>
                {active === id && (
                  <span className="ml-auto font-mono text-[9px] text-accent-400/60">{num}</span>
                )}
              </button>
            ))}
          </motion.nav>

          {/* ─ Bottom bar ───── */}
          <motion.div
            className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-white/[0.05]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-lg text-gray-400 dark:text-gray-500 hover:text-accent-500 dark:hover:text-accent-400 hover:bg-accent-50 dark:hover:bg-accent-500/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

        </aside>

        {/* ══ RIGHT PANEL ═════════════════════════ */}
        <main className="flex-1 min-w-0 lg:border-l lg:border-gray-100 dark:lg:border-white/[0.04] relative">

          {/* ── Vertical section tracker ─────── */}
          <div className="hidden lg:block absolute top-0 right-0 w-8 h-full z-30 pointer-events-none">
            {/* Rail line */}
            <div className="absolute top-0 right-3 w-[2px] h-full bg-gray-200/50 dark:bg-white/[0.04]" />

            {/* Section dots */}
            {navItems.map(({ id, label }) => {
              const pos = sectionPositions[id];
              if (pos === undefined) return null;
              const isActive = active === id;
              return (
                <div
                  key={id}
                  className="absolute right-0 w-8 flex items-center justify-center pointer-events-auto cursor-pointer group"
                  style={{ top: `${pos}%`, transform: 'translateY(-50%)' }}
                  onClick={() => scrollTo(id)}
                >
                  <div className={`relative flex items-center justify-center transition-all duration-300 ${isActive ? 'scale-100' : 'scale-75 opacity-50'}`}>
                    {isActive && (
                      <div className="absolute w-7 h-7 rounded-full bg-amber-400/20 animate-ping" style={{ animationDuration: '2s' }} />
                    )}
                    <div className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? 'bg-amber-400 border-amber-500 shadow-[0_0_10px_rgba(251,191,36,0.6)]'
                        : 'bg-white dark:bg-[#141414] border-gray-300 dark:border-gray-600 group-hover:border-amber-400'
                    }`} />
                  </div>
                  {/* Label tooltip */}
                  <div className={`absolute right-10 whitespace-nowrap font-mono text-[10px] tracking-wider uppercase px-2 py-1 rounded-md transition-all duration-200 ${
                    isActive
                      ? 'opacity-100 bg-amber-400/10 text-amber-600 dark:text-amber-400 border border-amber-400/20'
                      : 'opacity-0 group-hover:opacity-100 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-gray-200/50 dark:border-gray-700/50'
                  }`}>
                    {label}
                  </div>
                </div>
              );
            })}

            {/* Active section glow trail */}
            {sectionPositions[active] !== undefined && (
              <motion.div
                className="absolute right-[9px] w-[6px] rounded-full"
                style={{ height: '40px' }}
                animate={{ top: `calc(${sectionPositions[active]}% - 20px)` }}
                transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              >
                <div className="w-full h-full rounded-full bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 shadow-[0_0_12px_rgba(251,191,36,0.5)]" />
              </motion.div>
            )}
          </div>

          <section id="about" className="px-6 lg:px-14 py-16 lg:py-20">
            <div className="section-box"><AboutSection /></div>
          </section>
          <Divider />
          <section id="resume" className="px-6 lg:px-14 py-16 lg:py-20">
            <div className="section-box"><ResumeSection /></div>
          </section>
          <Divider />
          <section id="portfolio" className="px-6 lg:px-14 py-16 lg:py-20">
            <div className="section-box"><Suspense fallback={<Spinner />}><PortfolioSection /></Suspense></div>
          </section>
          <Divider />
          <section id="blog" className="px-6 lg:px-14 py-16 lg:py-20">
            <div className="section-box"><Suspense fallback={<Spinner />}><BlogSection /></Suspense></div>
          </section>
          <Divider />
          <section id="contact" className="px-6 lg:px-14 py-16 lg:py-20">
            <div className="section-box"><ContactSection /></div>
          </section>

          {/* Footer */}
          <div className="border-t border-gray-100 dark:border-white/[0.04] px-6 lg:px-14 py-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <p className="font-mono text-xs text-gray-400 dark:text-gray-600">
                © 2025 Abhikalp Srivastava
              </p>
              <div className="flex items-center gap-5">
                {[
                  { l: 'GitHub',   h: 'https://github.com/abhisri15' },
                  { l: 'LinkedIn', h: 'https://www.linkedin.com/in/abhikalp-srivastava-00ab4122a/' },
                  { l: 'Email',    h: 'mailto:abhikalp15092003@gmail.com' },
                ].map(({ l, h }) => (
                  <a key={l} href={h} target="_blank" rel="noopener noreferrer"
                    className="font-mono text-xs text-gray-400 dark:text-gray-600 hover:text-accent-500 dark:hover:text-accent-400 transition-colors">
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </div>

        </main>
      </div>

    </ErrorBoundary>
  );
}
