import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from '../ui/ProjectCard';
import { projectsData } from '../../data/projectsData';

const tags = ['All', 'ML / AI', 'Backend', 'LLMs', 'Research'];

const tagMap: Record<string, string[]> = {
  'ML / AI':  ['TensorFlow', 'Scikit-learn', 'PyTorch', 'CNN', 'Deep Q-Learning', 'Collaborative Filtering', 'CycleGAN', 'Computer Vision'],
  'Backend':  ['Flask', 'REST APIs', 'SQLite', 'CRUD', 'Authentication', 'WTForms'],
  'LLMs':     ['LLMs', 'RAG', 'LangChain', 'Llama2', 'Pinecone', 'OpenAI GPT', 'Generative AI'],
  'Research': ['IEEE Research'],
};

const PortfolioSection = () => {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? projectsData
    : projectsData.filter(p => p.technologies.some(t => (tagMap[active] ?? []).includes(t)));

  return (
    <div className="space-y-8">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-2">
        <p className="font-mono text-xs text-accent-500/60 dark:text-accent-400/50 select-none">// projects[]</p>
        <h2 className="text-5xl font-bold text-gray-900 dark:text-white">My Projects</h2>
        <p className="text-base text-gray-500 dark:text-gray-400 max-w-xl">
          Technical projects across ML, AI, backend systems, and research.
        </p>
      </motion.div>

      {/* Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap gap-2"
      >
        {tags.map(tag => (
          <button
            key={tag}
            onClick={() => setActive(tag)}
            className={`font-mono text-xs px-4 py-1.5 rounded border transition-all duration-200 ${
              active === tag
                ? 'bg-accent-500 text-white border-accent-500 shadow-sm'
                : 'text-gray-500 dark:text-gray-400 border-gray-200/70 dark:border-gray-700/50 hover:border-accent-400/50 hover:text-accent-600 dark:hover:text-accent-400 bg-white/50 dark:bg-gray-900/30'
            }`}
          >
            {tag}
          </button>
        ))}
        <span className="font-mono text-[10px] text-gray-400 dark:text-gray-600 self-center ml-1">
          {filtered.length} result{filtered.length !== 1 ? 's' : ''}
        </span>
      </motion.div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filtered.map(p => <ProjectCard key={p.title} {...p} />)}
        </motion.div>
      </AnimatePresence>

    </div>
  );
};

export default PortfolioSection;
