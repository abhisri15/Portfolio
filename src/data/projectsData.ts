import { ProjectProps } from '../components/ui/ProjectCard';

// Pexels images use compression + resize params to serve ~50-80KB instead of 2-5MB originals
const px = (id: string) =>
  `https://images.pexels.com/photos/${id}?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop&dpr=1`;

export const projectsData: ProjectProps[] = [
  {
    title: 'PrepAI – AI Interview & Exam Prep Platform',
    description: 'An intelligent interview preparation platform powered by LLMs. Generates personalized mock interviews, adaptive Q&A sessions, instant feedback on answers, and tracks your progress — helping candidates ace technical and behavioral interviews.',
    image: px('5905709/pexels-photo-5905709.jpeg'),
    technologies: ['Python', 'LLMs', 'RAG', 'Flask', 'React', 'TypeScript', 'Generative AI'],
    github: 'https://github.com/abhisri15/PrepAI',
  },
  {
    title: 'CropStop – AgroTech Analytics Platform',
    description: 'Agricultural analytics platform on GCP with Flask REST APIs; integrated CNN (98% accuracy) for crop disease detection and Random Forest (95%) for recommendations, serving 100+ daily users. Includes crop-price forecasting (96% accuracy) with real-time news ingestion.',
    image: px('2049422/pexels-photo-2049422.jpeg'),
    technologies: ['Python', 'TensorFlow', 'Flask', 'GCP', 'Scikit-learn', 'CNN', 'REST APIs'],
    github: 'https://github.com/abhisri15/CropStop',
    video: 'https://drive.google.com/file/d/1Q3CF1kXaNLk1Q0Il5qsizlCl-fk7CLFW/view',
  },
  {
    title: 'Secure Apple Leaf Disease Detection',
    description: 'Benchmarked 5 CNN architectures (VGG16/19, ResNet50/101, MobileNetV2); developed a late-fusion hybrid (ResNet50 + MobileNetV2) achieving 92.48% accuracy, 3.2% above individual baselines. IEEE-published, presented at ESIC 2024 International Conference.',
    image: px('1463530/pexels-photo-1463530.jpeg'),
    technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Computer Vision', 'IEEE Research'],
    paper: 'https://ieeexplore.ieee.org/document/10481567',
  },
  {
    title: 'AI Self-Driving Car',
    description: 'Autonomous car agent using Deep Q-Learning and neural networks with experience replay. Navigates custom-designed maps, demonstrating reinforcement learning applied to real-time control systems.',
    image: px('3802510/pexels-photo-3802510.jpeg'),
    technologies: ['Python', 'PyTorch', 'Deep Q-Learning', 'Reinforcement Learning', 'Neural Networks'],
    github: 'https://github.com/abhisri15/AI-Self-Driving-Car',
  },
  {
    title: 'Movie Recommendation System',
    description: 'Streamlit-based Movie Recommendation System using a pretrained similarity matrix and TMDB API to deliver instant movie suggestions with posters.',
    image: px('7991579/pexels-photo-7991579.jpeg'),
    technologies: ['Python', 'Streamlit', 'TMDB API', 'Cosine Similarity', 'Data Science'],
    github: 'https://github.com/abhisri15/Movie_Recommender_System',
  },
];
