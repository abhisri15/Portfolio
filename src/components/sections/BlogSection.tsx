import { BookOpen, ArrowUpRight } from 'lucide-react';
import { LINKS } from '../../data/site';

/* Compact list of published articles (OpenGenus IQ), shown under Projects. */
const posts = [
  { title: 'Gradient Checkpointing in Deep Learning',    url: 'https://iq.opengenus.org/gradient-checkpointing/',                 tags: ['Deep Learning', 'PyTorch'],        date: 'Mar 2024' },
  { title: 'Multi-Head Attention in Deep Learning',      url: 'https://iq.opengenus.org/multi-head-attention-in-deep-learning/',  tags: ['Transformers', 'NLP'],             date: 'Feb 2024' },
  { title: 'Multi-Label Classification: Complete Guide', url: 'https://iq.opengenus.org/multi-label-classification/',            tags: ['ML', 'Scikit-Learn'],              date: 'Jan 2024' },
  { title: 'Understanding the Backpropagation Algorithm', url: 'https://iq.opengenus.org/backpropagation-algorithm/',             tags: ['Neural Networks', 'Fundamentals'], date: 'Jan 2024' },
];

const WritingList = () => (
  <div className="card p-4 sm:p-5">
    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
      <div className="flex items-center gap-2">
        <BookOpen className="w-4 h-4 text-accent-500" />
        <h3 className="font-semibold text-sm text-gray-900 dark:text-white">Technical Writing</h3>
        <span className="hidden sm:inline font-mono text-[10px] text-gray-500">· published on OpenGenus IQ</span>
      </div>
      <a
        href={LINKS.opengenus}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 font-mono text-[11px] text-accent-600 dark:text-accent-400 hover:underline"
      >
        All articles <ArrowUpRight className="w-3 h-3" />
      </a>
    </div>
    <ul className="divide-y divide-gray-200 dark:divide-white/[0.12]">
      {posts.map(p => (
        <li key={p.url}>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 py-2.5 -mx-2 px-2 rounded-lg hover:bg-gray-50 dark:hover:bg-white/[0.03] transition-colors"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors truncate">
                {p.title}
              </p>
              <p className="font-mono text-[10.5px] text-gray-500 mt-0.5">{p.date} · {p.tags.join(' · ')}</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-accent-500 transition-colors flex-shrink-0" />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default WritingList;
