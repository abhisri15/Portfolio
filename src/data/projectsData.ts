import { ProjectProps } from '../components/ui/ProjectCard';

// Pexels images use compression + resize params to serve ~50-80KB instead of 2-5MB originals
const px = (id: string) =>
  `https://images.pexels.com/photos/${id}?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop&dpr=1`;

export const featuredProject: ProjectProps = {
  title: 'NexusChat: Concurrent Chat Server',
  description:
    'A multi-protocol (TCP + WebSocket) concurrent chat server written in Java 17 with no frameworks, built to go deep on threads, sockets and shared-state correctness.',
  highlights: [
    'Serves **200 concurrent clients** on a fixed **100-thread pool**; TCP and WebSocket clients share the same rooms.',
    '**Producer-Consumer queues** (synchronized / wait / notifyAll) with **backpressure** handling and graceful JVM shutdown.',
    'Eliminated race conditions on broadcast paths with **CopyOnWriteArrayList**, **ConcurrentHashMap** and volatile flags.',
    '**43 JUnit 5 tests** running on every push via **GitHub Actions CI**.',
  ],
  terminal: [
    { p: '$', t: './gradlew run' },
    { p: '›', t: 'thread-pool ready · workers=100' },
    { p: '›', t: 'tcp :9090 · ws :9091 · http :8080 · listening' },
    { p: '›', t: 'clients=200 · producer-consumer queues · backpressure on' },
    { p: '✓', t: 'JUnit 5 · 43/43 tests passed' },
  ],
  technologies: ['Java 17', 'WebSocket', 'TCP', 'Concurrency', 'JUnit 5', 'GitHub Actions'],
  github: 'https://github.com/abhisri15/NexusChat',
};

export const projectsData: ProjectProps[] = [
  {
    title: 'PrepAI: AI Interview & Exam Prep Platform',
    description: 'LLM-powered interview prep platform: generates personalized mock interviews and adaptive Q&A, gives instant feedback on answers, and tracks progress across technical and behavioral rounds.',
    image: px('5905709/pexels-photo-5905709.jpeg'),
    technologies: ['Python', 'LLMs', 'RAG', 'Flask', 'React', 'TypeScript', 'Generative AI'],
    github: 'https://github.com/abhisri15/PrepAI',
  },
  {
    title: 'CropStop: AgroTech Analytics Platform',
    description: 'Agricultural analytics platform on GCP with Flask REST APIs; CNN (98% accuracy) for crop-disease detection and Random Forest (95%) for recommendations, serving 100+ daily users, plus crop-price forecasting (96%) with real-time news ingestion.',
    image: px('2049422/pexels-photo-2049422.jpeg'),
    technologies: ['Python', 'Flask', 'REST APIs', 'GCP', 'TensorFlow', 'CNN', 'Scikit-learn'],
    github: 'https://github.com/abhisri15/CropStop',
    video: 'https://drive.google.com/file/d/1Q3CF1kXaNLk1Q0Il5qsizlCl-fk7CLFW/view',
  },
  {
    title: 'Secure Apple Leaf Disease Detection',
    description: 'Benchmarked 5 CNN architectures (VGG16/19, ResNet50/101, MobileNetV2); a late-fusion hybrid (ResNet50 + MobileNetV2) reached 92.48% accuracy, 3.2% above individual baselines. IEEE-published, presented at ESIC 2024.',
    image: px('1463530/pexels-photo-1463530.jpeg'),
    technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Computer Vision', 'IEEE Research'],
    paper: 'https://ieeexplore.ieee.org/document/10481567',
  },
  {
    title: 'AI Self-Driving Car',
    description: 'Autonomous car agent using Deep Q-Learning with experience replay, navigating custom-designed maps; reinforcement learning applied to real-time control.',
    image: px('3802510/pexels-photo-3802510.jpeg'),
    technologies: ['Python', 'PyTorch', 'Deep Q-Learning', 'Reinforcement Learning', 'Neural Networks'],
    github: 'https://github.com/abhisri15/AI-Self-Driving-Car',
  },
  {
    title: 'Movie Recommendation System',
    description: 'Content-based recommender built on a precomputed cosine-similarity matrix and the TMDB API, serving instant suggestions with posters through a Streamlit UI.',
    image: px('7991579/pexels-photo-7991579.jpeg'),
    technologies: ['Python', 'Streamlit', 'TMDB API', 'Cosine Similarity', 'Data Science'],
    github: 'https://github.com/abhisri15/Movie_Recommender_System',
  },
];
