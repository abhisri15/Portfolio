import { motion } from 'framer-motion';
import { Download, Briefcase, GraduationCap, Award, Code, Calendar, MapPin, ExternalLink, Trophy, Star, FileText } from 'lucide-react';
import type { FC } from 'react';
import { RESUME_URL } from '../../data/site';
import { educationData } from '../../data/educationData';

const experiences = [
  {
    company: 'UKG',
    role: 'Software Engineer',
    team: 'Pro Pay (Payroll)',
    period: 'Aug 2025 - Present',
    location: 'Pune, India',
    current: true,
    stack: ['Java', 'Microservices', 'Python', 'Flask', 'LLMs', 'RAG', 'n8n', 'GitHub Actions'],
    points: [
      'Build **tenant-aware services** powering the **payroll calculation engine** behind UKG Pro Pay: multi-state, multi-jurisdiction payroll for **~5,000 customers** and **~8M employees** in North America.',
      'Own Local Income Tax and W-4 withholding logic spanning **50+ state & local tax jurisdictions** across **12+ monthly compliance releases**; maintain the regression suite that validates calculation correctness before every release.',
      'Built and shipped **Gatekeeper**, an AI-powered CI/CD root-cause analysis service (Python, Flask, SQLite, GitHub REST API, LLM): **20+ REST endpoints** and an iterative tool-calling loop capped at 3 passes; **~85% of root causes accepted** without correction at **~$0.25/run**, cutting **2-3 hrs/day** of triage; adopted org-wide with **VP-level recognition**.',
      'Designed and built an **agentic AI reconciliation pipeline** (n8n, RAG, LLMs) automating worker-comp code mapping; shipped a production-ready MVP in **~2 weeks** at **75% accuracy**, mitigating **$60M financial risk** and $50M premium exposure; ranked **2nd globally (1000+ teams)** in the UKG Innovation Hackathon.',
    ],
  },
  {
    company: 'NXP India',
    role: 'Technical Intern',
    period: 'Jan 2025 - Jul 2025',
    location: 'Bangalore, India',
    current: false,
    stack: ['Python', 'REST APIs', 'Automation'],
    points: [
      'Engineered **Python automation** streamlining internal workflows for a **30%** team-efficiency gain and **200+ engineer-hours** saved; integrated proprietary systems with external **REST APIs**.',
      'Designed and delivered **AI/ML training** to global teams, enabling knowledge transfer across sites.',
    ],
  },
  {
    company: 'NXP India',
    role: 'Technical Intern',
    period: 'May 2024 - Jul 2024',
    location: 'Bangalore, India',
    current: false,
    stack: ['Python', 'Scikit-Learn', 'NLP', 'ML Pipelines'],
    points: [
      'Built an end-to-end **multi-label text classification pipeline** (Python, Scikit-Learn) at **78% accuracy / 92% recall**, cutting manual processing time by **60%**.',
      'Packaged top models (LogReg / RF / SVM) into reproducible **ML pipelines** for production use.',
    ],
  },
  {
    company: 'MyParticipants',
    role: 'Software Development Intern',
    period: 'Dec 2023 - Feb 2024',
    location: 'Remote',
    current: false,
    stack: ['Whisper API', 'PyAnnote', 'GCP', 'App Engine'],
    points: [
      'Built a **speech analytics platform** (Whisper API, PyAnnote-Audio) reducing WER by **15%** and improving speaker-diarization accuracy by **22%** across **500+ hours** of audio.',
      'Architected **GCP infrastructure** (Cloud Storage, App Engine), cutting cloud costs by **35%**.',
    ],
  },
];

const skillGroups = [
  { label: '// languages',     skills: ['Java', 'Python', 'C++', 'SQL'] },
  { label: '// backend & systems', skills: ['REST APIs', 'Microservices', 'Distributed Systems', 'Kafka', 'Redis', 'Multithreading', 'Concurrency', 'Design Patterns', 'System Design (HLD/LLD)', 'OOP', 'JUnit', 'Flask', 'Gradle'] },
  { label: '// cloud & devops', skills: ['GCP', 'Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'Git', 'Linux'] },
  { label: '// ai & ml',        skills: ['Generative AI', 'LLMs', 'RAG', 'Agentic AI', 'LLM Evaluation', 'n8n', 'PyTorch', 'TensorFlow', 'Scikit-Learn'] },
  { label: '// cs fundamentals', skills: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks'] },
];

const awards = [
  { icon: Trophy, title: 'UKG Innovation Hackathon: 2nd Globally', desc: 'Ranked 2nd among 1000+ teams (partnered with Tesla) for an agentic AI reconciliation solution built with n8n, RAG and LLMs.' },
  { icon: Star,   title: 'UKG Celebrate U Award (Bronze) ×2',      desc: 'Recognized twice for impact on production systems and cross-team delivery.' },
  { icon: Star,   title: 'NXP India Cheers for Peers Award ×2',    desc: 'Cross-team collaboration and automation that saved 200+ engineer-hours.' },
  { icon: FileText, title: 'IEEE-Published Researcher',            desc: 'CNN-based plant disease detection, presented at the ESIC 2024 International Conference.' },
  { icon: Award,  title: "Top 3, HackFest'23 ML Hackathon",       desc: 'Finished in the top 3 of 100+ competing teams.' },
];

/* Renders **text** as emphasized spans. */
const Rich = ({ text }: { text: string }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('**')
        ? <strong key={i} className="font-semibold text-gray-900 dark:text-gray-100">{part.slice(2, -2)}</strong>
        : <span key={i}>{part}</span>
    )}
  </>
);

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay },
});

const SectionLabel = ({ icon: Icon, title, comment }: { icon: FC<{className?:string}>, title: string, comment: string }) => (
  <div className="flex items-center gap-2.5 mb-4">
    <div className="w-7 h-7 rounded-lg bg-accent-500/10 dark:bg-accent-500/15 flex items-center justify-center flex-shrink-0">
      <Icon className="w-3.5 h-3.5 text-accent-500" />
    </div>
    <h3 className="font-bold text-lg text-gray-900 dark:text-white">{title}</h3>
    <span className="hidden sm:inline font-mono text-xs text-gray-400 dark:text-gray-500 select-none">{comment}</span>
  </div>
);

const ResumeSection = () => (
  <div className="space-y-10">

    {/* Header */}
    <motion.div {...fadeUp()} className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
      <div className="space-y-2">
        <p className="eyebrow">// resume.json</p>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Resume</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xl">
          Backend engineering, production AI, and the impact behind them: experience, skills and recognition.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 flex-shrink-0">
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent-600 hover:bg-accent-700 text-white text-sm font-medium rounded-lg shadow-md shadow-accent-500/20 transition-colors duration-200"
        >
          <ExternalLink className="w-4 h-4" />
          View Resume
        </a>
        <a
          href={RESUME_URL}
          download="Abhikalp_Srivastava_Resume.pdf"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.12] rounded-lg hover:border-accent-400/60 hover:text-accent-600 dark:hover:text-accent-400 transition-colors duration-200"
        >
          <Download className="w-4 h-4" />
          PDF
        </a>
      </div>
    </motion.div>

    {/* Experience */}
    <motion.section {...fadeUp(0.05)}>
      <SectionLabel icon={Briefcase} title="Experience" comment="// work_history[]" />
      <div className="relative pl-4 sm:pl-5 border-l-2 border-gray-200 dark:border-white/[0.08] space-y-4">
        {experiences.map((exp, i) => (
          <div key={i} className="relative">
            {/* Timeline node */}
            <div className={`absolute -left-[23px] sm:-left-[27px] top-6 w-3 h-3 rounded-full border-2 ${
              exp.current
                ? 'bg-orange-400 border-orange-500 shadow-[0_0_8px_rgba(251,146,60,0.6)]'
                : 'bg-white dark:bg-[#0e0e0e] border-gray-300 dark:border-gray-600'
            }`} />

            <div className={`card p-4 sm:p-6 ${exp.current ? 'border-l-[3px] border-l-orange-400 dark:border-l-orange-400' : ''}`}>
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h4 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white">{exp.role}</h4>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-orange-100 dark:bg-orange-900/25 text-orange-700 dark:text-orange-400 border border-orange-200 dark:border-orange-700/40">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />current
                      </span>
                    )}
                  </div>
                  <p className={`text-sm font-semibold mt-1 ${exp.current ? 'text-orange-600 dark:text-orange-400' : 'text-accent-600 dark:text-accent-400'}`}>
                    {exp.company}
                    {exp.team && <span className="font-normal text-gray-500 dark:text-gray-400"> · {exp.team}</span>}
                  </p>
                </div>
                <div className="flex sm:flex-col gap-x-4 gap-y-1 flex-wrap sm:items-end flex-shrink-0">
                  <p className="font-mono text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5"/>{exp.period}
                  </p>
                  <p className="font-mono text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5"/>{exp.location}
                  </p>
                </div>
              </div>
              {/* Points */}
              <ul className="space-y-2.5 border-t border-gray-200 dark:border-white/[0.07] pt-4">
                {exp.points.map((p, pi) => (
                  <li key={pi} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    <span className={`font-mono text-xs flex-shrink-0 mt-0.5 ${exp.current ? 'text-orange-500' : 'text-gray-400 dark:text-gray-600'}`}>
                      {String(pi + 1).padStart(2, '0')}
                    </span>
                    <span><Rich text={p} /></span>
                  </li>
                ))}
              </ul>
              {/* Stack */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {exp.stack.map(t => (
                  <span key={t} className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-gray-50 dark:bg-white/[0.04] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/[0.08]">{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.section>

    {/* Education */}
    <motion.section {...fadeUp(0.1)}>
      <SectionLabel icon={GraduationCap} title="Education" comment="// education[]" />
      <div className="space-y-3">
        {educationData.map((edu, i) => (
          <div key={i} className="card card-hover p-4 sm:p-6 flex items-start gap-4 sm:gap-5">
            <div className="w-10 h-10 rounded-xl bg-accent-500/10 dark:bg-accent-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
              <GraduationCap className="w-5 h-5 text-accent-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-base text-gray-900 dark:text-white">{edu.degree}</p>
              <p className="text-sm text-accent-600 dark:text-accent-400 mt-0.5 font-medium">{edu.institution}</p>
              <div className="flex flex-wrap gap-3 mt-2">
                <span className="font-mono text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3"/>{edu.date}
                </span>
                <span className="font-mono text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3"/>{edu.location}
                </span>
                {edu.gpa && (
                  <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2.5 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-700/40">
                    CGPA {edu.gpa}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.section>

    {/* Skills */}
    <motion.section {...fadeUp(0.15)}>
      <SectionLabel icon={Code} title="Technical Skills" comment="// skills{}" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        {skillGroups.map((g, i) => (
          <div
            key={g.label}
            className={`card card-hover p-4 sm:p-5 ${i === 1 ? 'md:row-span-2' : ''}`}
          >
            <p className="font-mono text-xs text-accent-600 dark:text-accent-400 mb-3 select-none font-medium">{g.label}</p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {g.skills.map(s => <span key={s} className="chip">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </motion.section>

    {/* Awards */}
    <motion.section {...fadeUp(0.2)}>
      <SectionLabel icon={Award} title="Awards & Recognition" comment="// awards[]" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        {awards.map((a, i) => {
          const Icon = a.icon;
          return (
            <div key={i} className="card card-hover flex items-start gap-4 p-4 sm:p-5">
              <div className="w-9 h-9 rounded-xl bg-accent-500/10 dark:bg-accent-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon className="w-4 h-4 text-accent-500" />
              </div>
              <div>
                <p className="font-semibold text-[15px] text-gray-900 dark:text-white">{a.title}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-1">{a.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>

  </div>
);

export default ResumeSection;
