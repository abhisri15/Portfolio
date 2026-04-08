import React from 'react';
import { motion } from 'framer-motion';
import { Download, Briefcase, GraduationCap, Award, Code, Calendar, MapPin, ExternalLink, Trophy, Star } from 'lucide-react';
import { educationData } from '../../data/educationData';

const RESUME_LINK = 'https://drive.google.com/file/d/1xvys5_d_xIXIQPj0ZjBuZjKI0kFbvvXN/view?usp=sharing';

const experiences = [
  {
    company: 'UKG',
    role: 'Software Engineer',
    period: 'Aug 2025 – Present',
    location: 'Pune, India',
    current: true,
    points: [
      'Develop and maintain tenant-aware backend microservices for UKG WFM scheduling; own end-to-end feature delivery, production incident resolution, CI/CD pipelines (GitHub Actions), and cloud-native deployments with full observability.',
      'Co-designed an agentic AI reconciliation pipeline (n8n, RAG, LLMs) automating worker-comp code mapping; shipped production-ready MVP in ~2 weeks with 75% accuracy, mitigating $60M financial risk and $50M premium exposure.',
      'Ranked 2nd globally (1000+ teams) in UKG Innovation Hackathon partnered with Tesla.',
    ],
  },
  {
    company: 'NXP India',
    role: 'Technical Intern',
    period: 'Jan 2025 – Jul 2025',
    location: 'Bangalore, India',
    current: false,
    points: [
      'Engineered Python automation scripts improving team efficiency by 30% and saving 200+ engineer-hours; integrated proprietary systems with external REST APIs.',
      'Designed and delivered AI/ML training globally, enabling effective knowledge transfer across teams.',
    ],
  },
  {
    company: 'NXP India',
    role: 'Technical Intern',
    period: 'May 2024 – Jul 2024',
    location: 'Bangalore, India',
    current: false,
    points: [
      'Built an end-to-end multi-label text classification pipeline achieving 78% accuracy and 92% recall, reducing manual processing time by 60%.',
      'Packaged top-performing models (LogReg/RF/SVM) into reproducible ML pipelines for production deployment.',
    ],
  },
  {
    company: 'MyParticipants',
    role: 'Software Development Intern',
    period: 'Dec 2023 – Feb 2024',
    location: 'Remote',
    current: false,
    points: [
      'Engineered a speech analytics platform using Whisper API and PyAnnote-Audio clustering, reducing WER by 15% and improving speaker diarization accuracy by 22% across 500+ hours of audio.',
      'Architected scalable GCP infrastructure using Cloud Storage and App Engine, reducing cloud costs by 35%.',
    ],
  },
];

const skillGroups = [
  { label: '// languages',    skills: ['Python', 'Java', 'C++', 'SQL'] },
  { label: '// backend',      skills: ['Flask', 'REST APIs', 'Microservices', 'Multithreading', 'System Design', 'OOP', 'Gradle', 'JUnit'] },
  { label: '// cloud',        skills: ['GCP', 'Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'Git'] },
  { label: '// ml & ai',      skills: ['TensorFlow', 'PyTorch', 'Scikit-Learn', 'NLP', 'Deep Learning', 'Generative AI', 'LLMs', 'RAG'] },
  { label: '// fundamentals', skills: ['DSA', 'Operating Systems', 'DBMS', 'Computer Networks', 'Design Patterns'] },
];

const awards = [
  { icon: Trophy, title: 'UKG × Tesla AI Innovation Hackathon', desc: 'Ranked 2nd globally (1000+ teams) for an agentic AI reconciliation solution built with n8n, RAG, and LLMs.' },
  { icon: Star,   title: 'UKG Celebrate U Award (Bronze) ×2',   desc: 'Recognized for outstanding contributions to production systems and cross-team impact.' },
  { icon: Star,   title: 'NXP Cheers for Peers Award ×2',       desc: 'Cross-team collaboration and automation saving 200+ engineer-hours.' },
  { icon: Award,  title: "Top 3 – HackFest'23 ML Hackathon",    desc: 'Top 3 out of 100+ competing teams.' },
  { icon: ExternalLink, title: 'IEEE-Published Researcher',     desc: 'CNN-based plant disease detection; ESIC 2024 International Conference.' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay },
});

const SectionLabel = ({ icon: Icon, title, comment }: { icon: React.FC<{className?:string}>, title: string, comment: string }) => (
  <div className="flex items-center gap-2.5 mb-4">
    <div className="w-7 h-7 rounded-lg bg-accent-500/10 dark:bg-accent-500/15 flex items-center justify-center flex-shrink-0">
      <Icon className="w-3.5 h-3.5 text-accent-500" />
    </div>
    <h3 className="font-bold text-lg text-gray-900 dark:text-white">{title}</h3>
    <span className="font-mono text-xs text-gray-400 dark:text-gray-600 select-none">{comment}</span>
  </div>
);

const ResumeSection = () => (
  <div className="space-y-10">

    {/* Header */}
    <motion.div {...fadeUp()} className="space-y-3">
      <p className="font-mono text-xs text-accent-500/60 dark:text-accent-400/50 select-none">// resume.json</p>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Resume</h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xl">Professional journey, skills, and achievements.</p>
      <a
        href={RESUME_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-500 hover:bg-accent-600 text-white text-sm font-medium rounded-lg shadow-md shadow-accent-500/20 transition-all duration-200"
      >
        <Download className="w-4 h-4" />
        View Resume
        <ExternalLink className="w-3.5 h-3.5 opacity-70" />
      </a>
    </motion.div>

    {/* Education */}
    <motion.section {...fadeUp(0.05)}>
      <SectionLabel icon={GraduationCap} title="Education" comment="// education[]" />
      <div className="space-y-3">
        {educationData.map((edu, i) => (
          <div key={i} className="card card-hover p-6 flex items-start gap-5">
            <div className="w-10 h-10 rounded-xl bg-accent-500/10 dark:bg-accent-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
              <GraduationCap className="w-5 h-5 text-accent-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-base text-gray-900 dark:text-white">{edu.degree}</p>
              <p className="text-sm text-accent-600 dark:text-accent-400 mt-0.5 font-medium">{edu.institution}</p>
              <div className="flex flex-wrap gap-3 mt-2">
                <span className="font-mono text-xs text-gray-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3"/>{edu.date}
                </span>
                <span className="font-mono text-xs text-gray-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3"/>{edu.location}
                </span>
                {edu.gpa && (
                  <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2.5 py-0.5 rounded-md border border-emerald-200/50 dark:border-emerald-700/30">
                    {edu.gpa.includes('%') ? edu.gpa : `CGPA ${edu.gpa}`}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.section>

    {/* Experience */}
    <motion.section {...fadeUp(0.1)}>
      <SectionLabel icon={Briefcase} title="Experience" comment="// work_history[]" />
      <div className="relative pl-5 border-l-2 border-gray-100 dark:border-white/[0.06] space-y-5">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.07 }}
            className="relative"
          >
            {/* Timeline node */}
            <div className={`absolute -left-[21px] top-6 w-3 h-3 rounded-full border-2 ${
              exp.current
                ? 'bg-orange-400 border-orange-500 shadow-[0_0_8px_rgba(251,146,60,0.6)]'
                : 'bg-white dark:bg-[#0e0e0e] border-gray-300 dark:border-gray-600'
            }`} />

            <div className={`card p-6 ${exp.current ? 'border-l-2 border-l-orange-400' : ''}`}>
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">{exp.role}</h4>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-orange-100 dark:bg-orange-900/25 text-orange-600 dark:text-orange-400 border border-orange-200/60 dark:border-orange-700/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />live
                      </span>
                    )}
                  </div>
                  <p className={`text-sm font-semibold mt-1 ${exp.current ? 'text-orange-600 dark:text-orange-400' : 'text-accent-600 dark:text-accent-400'}`}>
                    {exp.company}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs text-gray-400 flex items-center gap-1.5 justify-end">
                    <Calendar className="w-3.5 h-3.5"/>{exp.period}
                  </p>
                  <p className="font-mono text-xs text-gray-400 flex items-center gap-1.5 justify-end mt-1">
                    <MapPin className="w-3.5 h-3.5"/>{exp.location}
                  </p>
                </div>
              </div>
              {/* Points */}
              <ul className="space-y-2.5 border-t border-gray-100 dark:border-white/[0.05] pt-4">
                {exp.points.map((p, pi) => (
                  <li key={pi} className="flex items-start gap-3 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    <span className={`font-mono text-xs flex-shrink-0 mt-0.5 ${exp.current ? 'text-orange-400' : 'text-gray-300 dark:text-gray-600'}`}>
                      {String(pi + 1).padStart(2, '0')}
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>

    {/* Skills */}
    <motion.section {...fadeUp(0.15)}>
      <SectionLabel icon={Code} title="Technical Skills" comment="// skills{}" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillGroups.map((g, i) => (
          <motion.div
            key={g.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.06 }}
            className="card card-hover p-5"
          >
            <p className="font-mono text-xs text-accent-500 dark:text-accent-400 mb-3.5 select-none font-medium">{g.label}</p>
            <div className="flex flex-wrap gap-2">
              {g.skills.map(s => (
                <span
                  key={s}
                  className="font-mono text-xs px-2.5 py-1 bg-gray-50 dark:bg-white/[0.04] text-gray-600 dark:text-gray-400 rounded-lg border border-gray-100 dark:border-white/[0.06] hover:border-accent-400/40 hover:text-accent-600 dark:hover:text-accent-400 transition-colors cursor-default"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>

    {/* Awards */}
    <motion.section {...fadeUp(0.2)}>
      <SectionLabel icon={Award} title="Awards & Recognition" comment="// awards[]" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {awards.map((a, i) => {
          const Icon = a.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.25 + i * 0.06 }}
              className="card card-hover flex items-start gap-4 p-6"
            >
              <div className="w-9 h-9 rounded-xl bg-accent-500/10 dark:bg-accent-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon className="w-4 h-4 text-accent-500" />
              </div>
              <div>
                <p className="font-semibold text-base text-gray-900 dark:text-white">{a.title}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mt-1.5">{a.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>

  </div>
);

export default ResumeSection;
