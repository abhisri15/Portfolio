import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, ExternalLink, Clock, ArrowRight, BookOpen } from 'lucide-react';

interface BlogPost { id: number; title: string; summary: string; date: string; url: string; image: string; tags: string[]; }

const px = (id: string) =>
  `https://images.pexels.com/photos/${id}?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop&dpr=1`;

const posts: BlogPost[] = [
  {
    id: 1,
    title: 'Gradient Checkpointing in Deep Learning',
    summary: 'A comprehensive guide to memory-efficient training of large neural networks — the trade-offs, when to use it, and a practical PyTorch implementation.',
    date: '2024-03-15',
    url: 'https://iq.opengenus.org/gradient-checkpointing/',
    image: px('1181671/pexels-photo-1181671.jpeg'),
    tags: ['Deep Learning', 'PyTorch'],
  },
  {
    id: 2,
    title: 'Multi-Head Attention in Deep Learning',
    summary: 'Detailed walkthrough of multi-head attention: the math, the intuition, and a step-by-step implementation from scratch.',
    date: '2024-02-20',
    url: 'https://iq.opengenus.org/multi-head-attention-in-deep-learning/',
    image: px('2004161/pexels-photo-2004161.jpeg'),
    tags: ['Transformers', 'NLP'],
  },
  {
    id: 3,
    title: 'Multi-Label Classification – Complete Guide',
    summary: 'From problem formulation to algorithm selection (BR, CC, Label Powerset) with practical code and evaluation metrics.',
    date: '2024-01-25',
    url: 'https://iq.opengenus.org/multi-label-classification/',
    image: px('577585/pexels-photo-577585.jpeg'),
    tags: ['ML', 'Scikit-Learn'],
  },
  {
    id: 4,
    title: 'Understanding Backpropagation Algorithm',
    summary: 'Step-by-step derivation, chain rule mechanics, and a from-scratch NumPy implementation to demystify how neural networks learn.',
    date: '2024-01-10',
    url: 'https://iq.opengenus.org/backpropagation-algorithm/',
    image: px('3861969/pexels-photo-3861969.jpeg'),
    tags: ['Neural Networks', 'Fundamentals'],
  },
];

const fmt = (d: string) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

const BlogSection = () => (
  <div className="space-y-10">

    {/* Header */}
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-2">
      <p className="font-mono text-xs text-accent-500/60 dark:text-accent-400/50 select-none">// articles.md</p>
      <h2 className="text-5xl font-bold text-gray-900 dark:text-white">My Blog</h2>
      <p className="text-base text-gray-500 dark:text-gray-400 max-w-xl">
        Technical articles on ML, deep learning, and software engineering — published on OpenGenus IQ.
      </p>
      <a
        href="https://iq.opengenus.org/author/abhikalp/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm text-accent-600 dark:text-accent-400 hover:underline font-medium"
      >
        <BookOpen className="w-3.5 h-3.5" />
        View all on OpenGenus
        <ExternalLink className="w-3 h-3" />
      </a>
    </motion.div>

    {/* Articles grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {posts.map((post, i) => (
        <motion.a
          key={post.id}
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
          className="group card card-hover overflow-hidden block rounded-2xl"
        >
          {/* Image */}
          <div className="relative h-44 overflow-hidden bg-gray-100 dark:bg-gray-800">
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              decoding="async"
              width={600}
              height={300}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-3 left-3 flex gap-2">
              {post.tags.map(t => (
                <span key={t} className="font-mono text-[10px] px-2 py-0.5 bg-black/50 backdrop-blur-sm text-white rounded">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-5 space-y-2.5">
            <div className="flex items-center gap-4 font-mono text-[10px] text-gray-400 dark:text-gray-500">
              <span className="flex items-center gap-1"><CalendarDays className="w-3 h-3"/>{fmt(post.date)}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3"/>5 min read</span>
            </div>
            <h3 className="font-semibold text-base text-gray-900 dark:text-white leading-snug group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
              {post.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">{post.summary}</p>
            <div className="flex items-center gap-1 text-xs font-medium text-accent-600 dark:text-accent-400 pt-1">
              Read article <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </motion.a>
      ))}
    </div>

  </div>
);

export default BlogSection;
