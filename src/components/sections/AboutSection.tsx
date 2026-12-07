import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, BookOpen, BarChart2, Code2, ArrowUpRight } from 'lucide-react';
import { LINKS } from '../../data/site';

const interests = [
  'Distributed Systems', 'Backend Engineering', 'System Design', 'Concurrency',
  'Agentic AI', 'LLMs & RAG', 'LLM Evaluation', 'Machine Learning', 'Cloud & DevOps',
];

const profiles = [
  { icon: Github,    label: 'abhisri15',    sublabel: 'GitHub',       href: LINKS.github    },
  { icon: Linkedin,  label: 'abhikalp-sri', sublabel: 'LinkedIn',     href: LINKS.linkedin  },
  { icon: Code2,     label: 'abhikalpsri',  sublabel: 'LeetCode',     href: LINKS.leetcode  },
  { icon: BookOpen,  label: '8 articles',   sublabel: 'OpenGenus IQ', href: LINKS.opengenus },
  { icon: BarChart2, label: 'notebooks',    sublabel: 'Kaggle',       href: LINKS.kaggle    },
];

const stats = [
  { value: '~8M',  label: 'employees paid by the engine I build on' },
  { value: '$60M', label: 'financial risk mitigated with agentic AI' },
  { value: '2nd',  label: 'globally of 1000+ teams, UKG Hackathon' },
  { value: '9.27', label: 'CGPA · B.Tech CSE, IIIT Bhubaneswar' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay },
});

const Strong = ({ children }: { children: ReactNode }) => (
  <span className="text-gray-900 dark:text-gray-100 font-medium">{children}</span>
);

const AboutSection = () => (
  <div className="space-y-6">

    {/* Header */}
    <motion.div {...fadeUp()} className="space-y-2">
      <p className="eyebrow">// who_am_i.ts</p>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">About Me</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 max-w-2xl">
        Software Engineer at UKG, building backend systems that stay correct at scale, and AI that ships to production.
      </p>
    </motion.div>

    {/* Impact strip */}
    <motion.div {...fadeUp(0.05)} className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map(s => (
        <div key={s.value} className="card card-hover px-3 py-4 text-center">
          <div className="font-mono text-2xl font-bold text-accent-600 dark:text-accent-400">{s.value}</div>
          <div className="text-[11.5px] leading-snug text-gray-600 dark:text-gray-400 mt-1.5">{s.label}</div>
        </div>
      ))}
    </motion.div>

    {/* Story + side column */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

      <motion.div {...fadeUp(0.1)} className="lg:col-span-2 space-y-4">
        <div className="card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white">My Story</h3>
            <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500 select-none">story.md</span>
          </div>
          <div className="space-y-2.5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            <p>
              I'm <Strong>Abhikalp Srivastava</Strong>, a Software Engineer at{' '}
              <span className="text-accent-600 dark:text-accent-400 font-medium">UKG</span> in Pune, and a B.Tech CSE
              graduate from IIIT Bhubaneswar (CGPA 9.27 / 10.0). I work on <Strong>UKG Pro Pay</Strong>, the payroll
              calculation engine running multi-state, multi-jurisdiction payroll for ~5,000 customers and ~8M employees
              across North America.
            </p>
            <p>
              I work across two layers. In <Strong>Java backend services</Strong>, correctness is non-negotiable: I own
              tax-withholding logic across 50+ jurisdictions that ships every month. In <Strong>applied AI</Strong>, I build
              tools that remove real toil: <Strong>Gatekeeper</Strong>, an LLM-powered CI/CD root-cause analyzer now used
              org-wide, and an agentic reconciliation pipeline that mitigated $60M in financial risk and placed 2nd
              globally in UKG's Innovation Hackathon.
            </p>
            <p>
              Before UKG, I interned twice at NXP India and at MyParticipants, shipping ML pipelines, automation tools,
              and GCP infrastructure. Outside work: gym, badminton, and occasionally losing to my own AI bots.
            </p>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-2">Philosophy</h3>
          <blockquote className="border-l-2 border-accent-400 pl-3 text-sm text-gray-600 dark:text-gray-400 italic leading-relaxed">
            "Technology should be a force for good, making complex problems simple and impossible things achievable.
            I build systems that are correct first, fast second, and simple always, and reach for AI where it removes
            real toil, not just where it's novel."
          </blockquote>
        </div>
      </motion.div>

      <motion.div {...fadeUp(0.15)} className="space-y-4">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white">Find me on</h3>
            <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500 select-none">links[]</span>
          </div>
          <div className="space-y-0.5">
            {profiles.map(p => {
              const Icon = p.icon;
              return (
                <a
                  key={p.sublabel}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2 px-2.5 -mx-1 rounded-lg hover:bg-gray-50 dark:hover:bg-white/[0.04] group transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 text-gray-500 dark:text-gray-400 group-hover:text-accent-500 transition-colors flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-800 dark:text-gray-200 leading-none">{p.sublabel}</p>
                      <p className="font-mono text-[10px] text-gray-500 mt-1 truncate">{p.label}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-300 dark:text-gray-600 group-hover:text-accent-500 transition-colors flex-shrink-0" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white">Interests</h3>
            <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500 select-none">interests[]</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {interests.map(item => (
              <span
                key={item}
                className="text-xs px-2.5 py-1 rounded-full bg-accent-50 dark:bg-accent-500/10 text-accent-700 dark:text-accent-300 border border-accent-200 dark:border-accent-400/35"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>

  </div>
);

export default AboutSection;
