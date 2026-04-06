import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, BookOpen, BarChart2 } from 'lucide-react';

const interests = [
  'Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP',
  'Cloud Computing', 'Backend Systems', 'System Design', 'Generative AI', 'LLMs & RAG', 'MLOps',
];

const profiles = [
  { icon: Github,    label: 'abhisri15',     sublabel: 'GitHub',    href: 'https://github.com/abhisri15' },
  { icon: Linkedin,  label: 'abhikalp-srivastava', sublabel: 'LinkedIn', href: 'https://www.linkedin.com/in/abhikalp-srivastava-00ab4122a/' },
  { icon: BookOpen,  label: 'OpenGenus IQ',  sublabel: '8 articles', href: 'https://iq.opengenus.org/author/abhikalp/' },
  { icon: BarChart2, label: 'Kaggle',        sublabel: 'Notebooks',  href: 'https://www.kaggle.com/abhisri15' },
];

const stats = [
  { value: '9.27', label: 'CGPA'        },
  { value: '4+',   label: 'Internships' },
  { value: '15+',  label: 'Projects'    },
  { value: '5+',   label: 'Awards'      },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

const AboutSection = () => (
  <div className="space-y-10">

    {/* Header */}
    <motion.div {...fadeUp()} className="space-y-2">
      <p className="font-mono text-xs text-accent-500/60 dark:text-accent-400/50 select-none">// who_am_i.ts</p>
      <h2 className="text-5xl font-bold text-gray-900 dark:text-white">About Me</h2>
      <p className="text-base text-gray-500 dark:text-gray-400 max-w-2xl">
        Software Engineer at UKG — building systems that scale and models that learn.
      </p>
    </motion.div>

    {/* Stats strip */}
    <motion.div {...fadeUp(0.1)} className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map(s => (
        <div key={s.label} className="card card-hover text-center py-6">
          <div className="font-mono text-3xl font-bold text-accent-600 dark:text-accent-400">{s.value}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
        </div>
      ))}
    </motion.div>

    {/* Story + interests */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

      {/* Story - 2 cols */}
      <motion.div {...fadeUp(0.15)} className="lg:col-span-2 space-y-5">

        <div className="card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white">My Story</h3>
            <span className="font-mono text-[10px] text-gray-400 dark:text-gray-600 select-none">story.md</span>
          </div>
          <div className="space-y-3 text-base text-gray-500 dark:text-gray-400 leading-relaxed">
            <p>
              I'm <span className="text-gray-900 dark:text-white font-medium">Abhikalp Srivastava</span> — Software Engineer at{' '}
              <span className="text-accent-600 dark:text-accent-400 font-medium">UKG</span> in Pune, and a B.Tech CSE graduate
              from IIIT Bhubaneswar (CGPA 9.27 / 10.0). My journey started with curiosity about how computers learn —
              and grew into a career building production backend systems and agentic AI pipelines.
            </p>
            <p>
              At UKG I co-designed an agentic AI reconciliation system that mitigated $60M in financial risk and ranked
              2nd globally in UKG's Innovation Hackathon. Before that, I interned at NXP India and MyParticipants,
              shipping ML pipelines, automation tools, and scalable GCP infrastructure.
            </p>
            <p>
              Outside work — gym, badminton, and occasionally losing to my own AI bots.
            </p>
          </div>
        </div>

        {/* Philosophy */}
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Philosophy</h3>
          <blockquote className="border-l-2 border-accent-400 pl-4 text-base text-gray-500 dark:text-gray-400 italic leading-relaxed">
            "Technology should be a force for good — making complex problems simple and impossible things achievable.
            Every line of code is a step toward a smarter, more connected future."
          </blockquote>
        </div>
      </motion.div>

      {/* Right col: interests + profiles */}
      <motion.div {...fadeUp(0.2)} className="space-y-5">

        {/* Profiles */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white">Find me on</h3>
            <span className="font-mono text-[10px] text-gray-400 dark:text-gray-600 select-none">links[]</span>
          </div>
          <div className="space-y-1.5">
            {profiles.map(p => {
              const Icon = p.icon;
              return (
                <a
                  key={p.label}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2 px-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/[0.04] group transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-3.5 h-3.5 text-gray-400 group-hover:text-accent-500 transition-colors flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors leading-none">{p.sublabel}</p>
                      <p className="font-mono text-[10px] text-gray-400 mt-0.5 truncate max-w-[130px]">{p.label}</p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Interests */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white">Interests</h3>
            <span className="font-mono text-[10px] text-gray-400 dark:text-gray-600 select-none">interests[]</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {interests.map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.04 }}
                className="text-xs px-2.5 py-1 rounded-full bg-accent-50 dark:bg-accent-900/20 text-accent-700 dark:text-accent-300 border border-accent-200/60 dark:border-accent-700/30 hover:bg-accent-100 dark:hover:bg-accent-900/30 transition-colors cursor-default"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </div>

      </motion.div>
    </div>

  </div>
);

export default AboutSection;
