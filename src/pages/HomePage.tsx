import { useState, useEffect, useRef, useCallback, Suspense, lazy, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Sun, Moon, Menu, X, ArrowUpRight, Code2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import AboutSectionBase from '../components/sections/AboutSection';
import ResumeSectionBase from '../components/sections/ResumeSection';
import ContactSectionBase from '../components/sections/ContactSection';
import ErrorBoundary from '../components/utils/ErrorBoundary';
import { RESUME_URL, EMAIL, LINKS } from '../data/site';

// Sections take no props, so memo() keeps them from re-rendering when the shell's
// scroll-spy state changes.
const AboutSection     = memo(AboutSectionBase);
const ResumeSection    = memo(ResumeSectionBase);
const ContactSection   = memo(ContactSectionBase);
const PortfolioSection = memo(lazy(() => import('../components/sections/PortfolioSection')));

const navItems = [
  { id: 'about',     label: 'About',    num: '01' },
  { id: 'resume',    label: 'Resume',   num: '02' },
  { id: 'portfolio', label: 'Projects', num: '03' },
  { id: 'contact',   label: 'Contact',  num: '04' },
];

const titles = ['Software Engineer', 'Backend · Distributed Systems', 'AI / ML Engineer'];

const socials = [
  { icon: Github,   href: LINKS.github,      label: 'GitHub'   },
  { icon: Linkedin, href: LINKS.linkedin,    label: 'LinkedIn' },
  { icon: Code2,    href: LINKS.leetcode,    label: 'LeetCode' },
  { icon: Mail,     href: `mailto:${EMAIL}`, label: 'Email'    },
];

const Spinner = () => (
  <div className="py-32 flex justify-center">
    <div className="w-5 h-5 border-2 border-accent-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

/* Owns its own timer so the rest of the page doesn't re-render every 3s. */
const RotatingTitle = () => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx(p => (p + 1) % titles.length), 3000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex items-center gap-2 h-6">
      <span className="font-mono text-accent-500 text-sm select-none">$</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={idx}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.18 }}
          className="font-mono text-sm text-gray-700 dark:text-gray-300 cursor-blink"
        >
          {titles[idx]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const [active,   setActive]   = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);
  const [sectionPositions, setSectionPositions] = useState<Record<string, number>>({});
  const progressRef = useRef<HTMLDivElement>(null);
  const mainRef     = useRef<HTMLElement>(null);

  /* Section positions (as % of <main>) only change on layout, not on scroll. */
  const measure = useCallback(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;
    const mainTop = mainEl.getBoundingClientRect().top;
    const h = mainEl.scrollHeight || 1;
    const positions: Record<string, number> = {};
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) positions[id] = ((el.getBoundingClientRect().top - mainTop + 80) / h) * 100;
    });
    setSectionPositions(positions);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(() => measure());
    if (mainRef.current) ro.observe(mainRef.current);
    return () => ro.disconnect();
  }, [measure]);

  /* Scroll progress + scroll-spy, throttled to one update per frame. */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const p = total > 0 ? window.scrollY / total : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;

      let current = 'about';
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          current = navItems[i].id;
          break;
        }
      }
      // At the very bottom, the last section is active even if it is short.
      if (total > 0 && window.scrollY >= total - 4) current = navItems[navItems.length - 1].id;
      setActive(prev => (prev === current ? prev : current));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scrollTo = (id: string) => {
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    // The mobile menu's collapse animation cancels an in-flight smooth scroll,
    // so close it first and scroll once it has finished.
    if (menuOpen) {
      setMenuOpen(false);
      setTimeout(go, 220);
      return;
    }
    go();
  };

  return (
    <ErrorBoundary>

      {/* ── Top scroll-progress bar ───────────── */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 w-full h-[2px] z-[200] origin-left will-change-transform"
        style={{ transform: 'scaleX(0)', background: 'linear-gradient(90deg, #8b5cf6, #c084fc, #f472b6)' }}
      />

      {/* ── Fixed theme toggle (desktop) ─────── */}
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-[201] hidden lg:flex items-center justify-center w-11 h-11 rounded-xl bg-white dark:bg-[#151518] border border-gray-200 dark:border-white/[0.12] shadow-lg shadow-accent-500/10 hover:border-accent-400/60 text-gray-600 dark:text-gray-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors duration-200"
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <AnimatePresence mode="wait" initial={false}>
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
      <header className="lg:hidden sticky top-0 z-50 bg-[#f8f8f9]/95 dark:bg-[#080808]/95 border-b border-gray-200 dark:border-white/[0.08]">
        <div className="flex items-center justify-between px-4 h-14">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="font-mono font-bold text-sm text-gray-900 dark:text-white">
            Abhikalp<span className="text-accent-500">.</span>dev
          </button>
          <div className="flex items-center gap-1">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>
            <button
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="p-2.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors"
            >
              {menuOpen ? <X className="w-[18px] h-[18px]" /> : <Menu className="w-[18px] h-[18px]" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute top-full inset-x-0 overflow-hidden border-b border-gray-200 dark:border-white/[0.08] bg-[#f8f8f9] dark:bg-[#080808] shadow-xl shadow-black/10"
            >
              <div className="px-4 py-3 flex flex-col gap-0.5">
                {navItems.map(({ id, label, num }) => (
                  <button key={id} onClick={() => scrollTo(id)}
                    className={`flex items-center justify-between text-left py-3 px-3 rounded-lg text-sm font-mono transition-colors ${
                      active === id
                        ? 'text-accent-600 dark:text-accent-400 bg-accent-50 dark:bg-accent-500/10'
                        : 'text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {label}
                    <span className="text-[10px] opacity-50">{num}</span>
                  </button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* ── Split layout ──────────────────────── */}
      <div className="max-w-[1320px] mx-auto lg:flex lg:items-start">

        {/* ══ LEFT PANEL ══════════════════════════ */}
        <aside className="
          lg:sticky lg:top-0 lg:h-screen lg:w-[380px] lg:flex-shrink-0
          lg:flex lg:flex-col lg:py-7 lg:pl-7 lg:pr-5
          lg:overflow-y-auto lg:scrollbar-hide
          px-4 sm:px-6 pt-7 pb-5
        ">

          {/* ─ Hero block ───── */}
          <motion.div
            className="flex-1 flex flex-col gap-3 lg:gap-3.5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {/* Profile image */}
            <div className="relative w-[120px] h-[120px] lg:w-[130px] lg:h-[130px] flex-shrink-0">
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-accent-400/25 to-fuchsia-400/20 blur-xl pointer-events-none" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden ring-[3px] ring-accent-400/40 shadow-2xl shadow-accent-500/20 bg-gray-200 dark:bg-gray-800">
                <img
                  src="/profile.webp"
                  alt="Abhikalp Srivastava"
                  width={320}
                  height={320}
                  {...{ fetchpriority: 'high' }}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Status */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.10] w-fit shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-xs text-gray-700 dark:text-gray-300">SWE @ UKG · Pune</span>
            </div>

            {/* Name */}
            <h1 className="font-bold leading-[1.08] tracking-tight">
              <span className="block text-[2rem] lg:text-[2.4rem] text-gray-900 dark:text-white">Abhikalp</span>
              <span className="block text-[2rem] lg:text-[2.4rem] gradient-text">Srivastava</span>
            </h1>

            <RotatingTitle />

            {/* Bio */}
            <p className="text-[13.5px] text-gray-600 dark:text-gray-400 leading-relaxed max-w-[310px]">
              Building <span className="text-gray-900 dark:text-gray-200 font-medium">Java backend services</span> for
              UKG's payroll engine (~8M employees) and shipping{' '}
              <span className="text-gray-900 dark:text-gray-200 font-medium">production AI tooling</span> with LLMs,
              RAG and agentic pipelines.
              <span className="block mt-1.5 font-mono text-[11.5px] text-gray-500 dark:text-gray-500">
                B.Tech CSE · IIIT Bhubaneswar · CGPA&nbsp;9.27
              </span>
            </p>

            {/* CTA links */}
            <div className="flex flex-wrap gap-2 pt-0.5">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-accent-600 hover:bg-accent-700 text-white text-xs font-mono rounded-lg shadow-md shadow-accent-500/25 transition-colors duration-200"
              >
                View Resume <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-mono text-gray-700 dark:text-gray-300 bg-white dark:bg-white/[0.03] rounded-lg border border-gray-200 dark:border-white/[0.12] hover:border-accent-400/60 hover:text-accent-600 dark:hover:text-accent-400 transition-colors duration-200"
              >
                Say Hello
              </button>
            </div>

          </motion.div>

          {/* ─ Nav (desktop only) ───── */}
          <nav className="hidden lg:flex flex-col gap-1 pt-6 pb-4" aria-label="Sections">
            {navItems.map(({ id, label, num }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                aria-current={active === id ? 'true' : undefined}
                className="group flex items-center gap-3 py-1.5 text-left"
              >
                <div className={`h-[1.5px] rounded-full transition-all duration-300 ${
                  active === id
                    ? 'w-12 bg-accent-500'
                    : 'w-5 bg-gray-300 dark:bg-gray-700 group-hover:w-8 group-hover:bg-gray-400 dark:group-hover:bg-gray-500'
                }`} />
                <span className={`font-mono text-[11px] tracking-[0.12em] uppercase transition-colors duration-200 ${
                  active === id
                    ? 'text-accent-600 dark:text-accent-400 font-semibold'
                    : 'text-gray-500 dark:text-gray-500 group-hover:text-gray-800 dark:group-hover:text-gray-300'
                }`}>
                  {label}
                </span>
                {active === id && (
                  <span className="ml-auto font-mono text-[9px] text-accent-500/70">{num}</span>
                )}
              </button>
            ))}
          </nav>

          {/* ─ Bottom bar ───── */}
          <div className="flex items-center justify-between pt-4 mt-4 lg:mt-0 border-t border-gray-200 dark:border-white/[0.08]">
            <div className="flex items-center gap-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="p-2.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-accent-600 dark:hover:text-accent-400 hover:bg-accent-50 dark:hover:bg-accent-500/10 transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

        </aside>

        {/* ══ RIGHT PANEL ═════════════════════════ */}
        <main ref={mainRef} className="flex-1 min-w-0 lg:border-l lg:border-gray-200/80 dark:lg:border-white/[0.06] relative lg:pr-6">

          {/* ── Vertical section tracker (desktop) ─────── */}
          <div className="hidden lg:block absolute top-0 right-0 w-8 h-full z-30 pointer-events-none" aria-hidden="true">
            <div className="absolute top-0 right-3 w-[2px] h-full bg-gray-200/70 dark:bg-white/[0.05]" />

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
                  <div className={`relative flex items-center justify-center transition-all duration-300 ${isActive ? 'scale-100' : 'scale-75 opacity-60'}`}>
                    <div className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? 'bg-amber-400 border-amber-500 shadow-[0_0_10px_rgba(251,191,36,0.6)]'
                        : 'bg-white dark:bg-[#141414] border-gray-300 dark:border-gray-600 group-hover:border-amber-400'
                    }`} />
                  </div>
                  <div className={`absolute right-10 whitespace-nowrap font-mono text-[10px] tracking-wider uppercase px-2 py-1 rounded-md transition-opacity duration-200 ${
                    isActive
                      ? 'opacity-100 bg-amber-50 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 border border-amber-400/30'
                      : 'opacity-0 group-hover:opacity-100 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
                  }`}>
                    {label}
                  </div>
                </div>
              );
            })}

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

          <section id="about" className="px-3 sm:px-5 lg:px-8 py-5 lg:py-8">
            <div className="section-box"><AboutSection /></div>
          </section>
          <section id="resume" className="px-3 sm:px-5 lg:px-8 py-5 lg:py-8">
            <div className="section-box"><ResumeSection /></div>
          </section>
          <section id="portfolio" className="px-3 sm:px-5 lg:px-8 py-5 lg:py-8">
            <div className="section-box"><Suspense fallback={<Spinner />}><PortfolioSection /></Suspense></div>
          </section>
          <section id="contact" className="px-3 sm:px-5 lg:px-8 py-5 lg:py-8">
            <div className="section-box"><ContactSection /></div>
          </section>

          {/* Footer */}
          <footer className="border-t border-gray-200 dark:border-white/[0.06] px-5 lg:px-10 py-8 mt-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <p className="font-mono text-xs text-gray-500 dark:text-gray-500">
                © {new Date().getFullYear()} Abhikalp Srivastava · Built with React, TypeScript & Tailwind
              </p>
              <div className="flex items-center gap-5">
                {socials.map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="font-mono text-xs text-gray-500 dark:text-gray-500 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </footer>

        </main>
      </div>

    </ErrorBoundary>
  );
}
