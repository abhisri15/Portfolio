import { useState, type FC } from 'react';
import { ExternalLink, Github, Play, FileText, Star, ArrowUpRight } from 'lucide-react';

export interface ProjectProps {
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  github?: string; demo?: string; video?: string; paper?: string;
  /** Featured-card extras */
  highlights?: string[];
  terminal?: { p: string; t: string }[];
}

type LinkItem = { href: string; icon: FC<{ className?: string }>; label: string };

const toFilename = (t: string) =>
  t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.py';

const linksOf = ({ github, demo, video, paper }: ProjectProps) =>
  [
    github && { href: github, icon: Github,       label: 'Code'  },
    demo   && { href: demo,   icon: ExternalLink, label: 'Demo'  },
    video  && { href: video,  icon: Play,         label: 'Video' },
    paper  && { href: paper,  icon: FileText,     label: 'Paper' },
  ].filter(Boolean) as LinkItem[];

const Rich = ({ text }: { text: string }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('**')
        ? <strong key={i} className="font-semibold text-gray-900 dark:text-gray-100">{part.slice(2, -2)}</strong>
        : <span key={i}>{part}</span>
    )}
  </>
);

/* ── Featured (wide) card ─────────────────────────────── */
export const FeaturedProjectCard: FC<ProjectProps> = (p) => {
  const links = linksOf(p);
  return (
    <article className="card overflow-hidden border-accent-300/70 dark:border-accent-400/45">
      <div className="grid grid-cols-1 lg:grid-cols-5">
        {/* Terminal visual */}
        <div className="lg:col-span-2 bg-[#0d0d12] text-gray-300 font-mono text-[11.5px] leading-relaxed flex flex-col">
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/[0.08] bg-[#15151c]">
            <span className="term-dot bg-red-400/80" />
            <span className="term-dot bg-yellow-400/80" />
            <span className="term-dot bg-green-400/80" />
            <span className="ml-auto text-[10px] text-gray-500">NexusChatServer.java</span>
          </div>
          <div className="p-4 space-y-1.5 flex-1">
            {p.terminal?.map((l, i) => (
              <div key={i} className="flex gap-2">
                <span className={l.p === '✓' ? 'text-emerald-400' : l.p === '$' ? 'text-accent-400' : 'text-gray-500'}>{l.p}</span>
                <span className={`break-words min-w-0 ${l.p === '$' ? 'text-gray-100' : l.p === '✓' ? 'text-emerald-300' : 'text-gray-400'}`}>{l.t}</span>
              </div>
            ))}
            <div className="flex gap-2"><span className="text-accent-400">$</span><span className="cursor-blink text-gray-500" /></div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3 p-5 sm:p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent-50 dark:bg-accent-500/10 text-accent-700 dark:text-accent-300 border border-accent-200 dark:border-accent-400/35">
              <Star className="w-3 h-3" /> Featured · Systems
            </span>
          </div>
          <h3 className="font-bold text-lg text-gray-900 dark:text-white leading-snug">{p.title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-1.5">{p.description}</p>

          {p.highlights && (
            <ul className="mt-3 space-y-1.5">
              {p.highlights.map((h, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  <span className="text-accent-500 mt-[3px] text-xs">▹</span>
                  <span><Rich text={h} /></span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-1.5 mt-4">
            {p.technologies.map(t => <span key={t} className="chip !text-[11px] !py-0.5">{t}</span>)}
          </div>

          {links.length > 0 && (
            <div className="flex items-center gap-2 pt-4 mt-auto">
              {links.map(({ href, icon: Icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-accent-600 dark:hover:bg-accent-300 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" /> View {label} <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

/* ── Standard card ────────────────────────────────────── */
const ProjectCard: FC<ProjectProps> = (p) => {
  const { title, description, image, technologies } = p;
  const [loaded, setLoaded] = useState(false);
  const links = linksOf(p);

  return (
    <article className="group card card-hover flex flex-col overflow-hidden hover:-translate-y-1">
      {/* Terminal bar */}
      <div className="term-bar flex-shrink-0">
        <span className="term-dot bg-red-400/80"    />
        <span className="term-dot bg-yellow-400/80" />
        <span className="term-dot bg-green-400/80"  />
        <span className="ml-auto font-mono text-[10px] text-gray-500 truncate max-w-[60%]">
          {toFilename(title)}
        </span>
      </div>

      {/* Image */}
      {image && (
        <div className="relative h-40 overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-800">
          {!loaded && <div className="absolute inset-0 animate-pulse bg-gray-200 dark:bg-gray-700" />}
          <img
            src={image} alt="" loading="lazy" decoding="async" width={600} height={300}
            onLoad={() => setLoaded(true)}
            className={`w-full h-full object-cover transition-[opacity,transform] duration-500 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-[15px] text-gray-900 dark:text-white leading-snug mb-1.5 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3 line-clamp-4 flex-1">
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {technologies.slice(0, 4).map(t => (
            <span key={t} className="font-mono text-[11px] px-2 py-0.5 bg-gray-50 dark:bg-white/[0.04] text-gray-600 dark:text-gray-400 rounded-md border border-gray-200 dark:border-white/[0.13]">
              {t}
            </span>
          ))}
          {technologies.length > 4 && (
            <span className="font-mono text-[11px] px-1.5 py-0.5 text-gray-500">+{technologies.length - 4}</span>
          )}
        </div>

        {links.length > 0 && (
          <div className="flex items-center gap-4 pt-3 border-t border-gray-200 dark:border-white/[0.12]">
            {links.map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-mono text-[11px] text-gray-600 dark:text-gray-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors py-1"
              >
                <Icon className="w-3.5 h-3.5" />{label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
