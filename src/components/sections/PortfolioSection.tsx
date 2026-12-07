import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard, { FeaturedProjectCard } from '../ui/ProjectCard';
import { featuredProject, projectsData } from '../../data/projectsData';
import WritingList from './BlogSection';

const tags = ['All', 'Backend', 'LLMs & GenAI', 'ML / CV', 'Research'];

const tagMap: Record<string, string[]> = {
  'Backend':      ['Flask', 'REST APIs', 'GCP', 'Streamlit', 'TMDB API'],
  'LLMs & GenAI': ['LLMs', 'RAG', 'Generative AI'],
  'ML / CV':      ['TensorFlow', 'PyTorch', 'CNN', 'Deep Q-Learning', 'Computer Vision', 'Cosine Similarity', 'Scikit-learn'],
  'Research':     ['IEEE Research'],
};

const PortfolioSection = () => {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? projectsData
    : projectsData.filter(p => p.technologies.some(t => (tagMap[active] ?? []).includes(t)));

  return (
    <div className="space-y-6">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-2">
        <p className="eyebrow">// projects[]</p>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Projects</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xl">
          Systems built to go deep: concurrency, backend services, LLM applications and applied ML research.
        </p>
      </motion.div>

      {/* Featured */}
      <FeaturedProjectCard {...featuredProject} />

      {/* Filter */}
      <div className="flex flex-wrap items-center gap-2 pt-2" role="tablist" aria-label="Filter projects">
        {tags.map(tag => (
          <button
            key={tag}
            role="tab"
            aria-selected={active === tag}
            onClick={() => setActive(tag)}
            className={`font-mono text-xs px-3.5 py-1.5 rounded-lg border transition-colors duration-200 ${
              active === tag
                ? 'bg-accent-600 text-white border-accent-600 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 border-gray-200 dark:border-white/[0.15] hover:border-accent-400/60 hover:text-accent-600 dark:hover:text-accent-400 bg-white dark:bg-white/[0.02]'
            }`}
          >
            {tag}
          </button>
        ))}
        <span className="font-mono text-[10px] text-gray-500 ml-1">
          {filtered.length} result{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Grid */}
      <motion.div
        key={active}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
      >
        {filtered.map(p => <ProjectCard key={p.title} {...p} />)}
      </motion.div>

      {/* Technical writing */}
      <WritingList />

    </div>
  );
};

export default PortfolioSection;
