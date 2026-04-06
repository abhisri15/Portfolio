import React, { useState } from 'react';
import { ExternalLink, Github, Play, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export interface ProjectProps {
  title: string; description: string; image: string;
  technologies: string[];
  github?: string; demo?: string; video?: string; paper?: string;
}

const toFilename = (t: string) =>
  t.toLowerCase().replace(/[–—]/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.py';

const ProjectCard: React.FC<ProjectProps> = ({ title, description, image, technologies, github, demo, video, paper }) => {
  const [loaded, setLoaded] = useState(false);

  const links = [
    github && { href: github, icon: Github,      label: 'Code'  },
    demo   && { href: demo,   icon: ExternalLink, label: 'Demo'  },
    video  && { href: video,  icon: Play,         label: 'Video' },
    paper  && { href: paper,  icon: FileText,     label: 'Paper' },
  ].filter(Boolean) as { href: string; icon: React.FC<{className?:string}>; label: string }[];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.18 }}
      className="group flex flex-col bg-white dark:bg-[#141414] rounded-2xl overflow-hidden border border-gray-100 dark:border-white/[0.06] shadow-sm hover:shadow-lg hover:border-gray-200 dark:hover:border-white/[0.11] transition-all duration-200"
    >
      {/* Terminal bar */}
      <div className="term-bar flex-shrink-0">
        <span className="term-dot bg-red-400/80"    />
        <span className="term-dot bg-yellow-400/80" />
        <span className="term-dot bg-green-400/80"  />
        <span className="ml-auto font-mono text-[10px] text-gray-400 dark:text-gray-500 truncate max-w-[55%]">
          {toFilename(title)}
        </span>
      </div>

      {/* Image */}
      <div className="relative h-44 overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-800">
        {!loaded && <div className="absolute inset-0 animate-pulse bg-gray-200 dark:bg-gray-700" />}
        <img
          src={image} alt={title} loading="lazy" decoding="async" width={600} height={300}
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        {/* Hover link overlay */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {links.map(({ href, icon: Icon, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              onClick={e => e.stopPropagation()} title={label}
              className="p-2.5 bg-white/90 dark:bg-gray-900/90 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-accent-500 hover:text-white transition-all duration-150 shadow-md"
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-base text-gray-900 dark:text-white leading-snug mb-1.5 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3 line-clamp-3 flex-1">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {technologies.slice(0, 4).map(t => (
            <span key={t} className="font-mono text-xs px-2.5 py-0.5 bg-gray-50 dark:bg-white/[0.04] text-gray-500 dark:text-gray-400 rounded-lg border border-gray-100 dark:border-white/[0.06]">
              {t}
            </span>
          ))}
          {technologies.length > 4 && (
            <span className="font-mono text-xs px-2 py-0.5 text-gray-400 dark:text-gray-500">+{technologies.length - 4}</span>
          )}
        </div>

        {/* Links */}
        {links.length > 0 && (
          <div className="flex items-center gap-4 pt-2.5 border-t border-gray-100 dark:border-gray-800">
            {links.map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1 font-mono text-[10px] text-gray-400 dark:text-gray-500 hover:text-accent-500 dark:hover:text-accent-400 transition-colors"
              >
                <Icon className="w-3 h-3" />{label}
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
