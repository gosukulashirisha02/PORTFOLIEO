/**
 * Centralized Portfolio Data for Gosukula Shirisha.
 * Update links, profile image path, repo URLs, and certificates here
 * without needing to edit component code.
 */

export const PERSONAL_INFO = {
  name: 'Gosukula Shirisha',
  shortName: 'GS',
  role: 'AI & Machine Learning Enthusiast',
  titles: [
    'AI & Machine Learning Enthusiast',
    'Python Developer',
    'Data Analyst',
    'Generative AI Builder',
  ],
  graduationBadge: 'B.Tech CSE · Class of 2026',
  heroIntro:
    'I build intelligent, practical applications using Artificial Intelligence, Machine Learning, Generative AI, Python, and Data Analytics — turning ideas and data into real-world solutions.',
  /**
   * Place your photo inside /public/profile.jpg and set profileImage to '/profile.jpg'.
   * When left empty (''), a clean monogram portrait placeholder is displayed.
   */
  profileImage: '',
  location: 'Hyderabad, Telangana, India',
  email: 'gosukulashirisha02@gmail.com',
  phone: '+91-7671093291',
  social: {
    linkedin: 'https://www.linkedin.com/in/gosukula-shirisha',
    github: 'https://github.com/gosukulashirisha02',
  },
  about: {
    headline: 'Turning data and AI concepts into thoughtful, working software.',
    paragraphs: [
      'I am a recent Computer Science and Engineering graduate (2026) from Joginpally B.R Engineering College, Hyderabad, with a deep passion for Artificial Intelligence, Machine Learning, Deep Learning, and Data Analytics.',
      'My hands-on work spans building end-to-end AI applications with Python, Generative AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), LangChain, FastAPI, ChromaDB, and interactive dashboards in Power BI and Streamlit.',
      'I genuinely enjoy learning emerging technologies, breaking down complex problems into clean architectures, and building practical real-world projects that deliver meaningful insights and automation.',
    ],
    objective:
      'Seeking a Junior AI Application Developer, Python Developer, or Data Analyst opportunity where I can contribute to real-world AI solutions, intelligent assistants, and data-driven workflows.',
    highlights: [
      { value: '2026', label: 'B.Tech CSE Graduate' },
      { value: '7.8', label: 'CGPA (2022–2026)' },
      { value: '5', label: 'Featured Projects' },
      { value: '1', label: 'Published Paper' },
    ],
    strengths: [
      'Analytical Thinking & Problem-Solving',
      'Attention to Detail',
      'Teamwork & Collaboration',
      'Time Management & Task Prioritization',
    ],
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Learning' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'ai-genai',
    title: 'AI & Generative AI',
    icon: 'Sparkles',
    accent: 'from-violet-500 to-fuchsia-500',
    description: 'Building intelligent LLM workflows, document Q&A, and tool-calling agents.',
    focusLabel: 'Primary Focus',
    level: 4, // out of 4 qualitative steps
    skills: [
      'Generative AI',
      'LLMs',
      'Prompt Engineering',
      'RAG',
      'LangChain',
      'ChromaDB',
      'AI Agents',
      'LangGraph',
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    accent: 'from-indigo-500 to-blue-500',
    description: 'Writing clean, readable logic for AI pipelines, APIs, and relational queries.',
    focusLabel: 'Core Foundation',
    level: 4,
    skills: ['Python', 'SQL'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    icon: 'BrainCircuit',
    accent: 'from-purple-500 to-indigo-500',
    description: 'Supervised and unsupervised modeling, feature prep, and performance evaluation.',
    focusLabel: 'Applied',
    level: 3,
    skills: [
      'Scikit-learn',
      'Supervised Learning',
      'Unsupervised Learning',
      'Regression',
      'Classification',
      'Clustering',
      'Random Forest',
      'XGBoost',
      'Model Evaluation',
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    icon: 'BarChart3',
    accent: 'from-sky-500 to-cyan-500',
    description: 'Transforming raw datasets into clean models and interactive business dashboards.',
    focusLabel: 'Applied',
    level: 3,
    skills: [
      'Power BI',
      'Microsoft Excel',
      'DAX',
      'Power Query',
      'Pandas',
      'NumPy',
      'Data Cleaning',
      'Data Preprocessing',
      'EDA',
    ],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    icon: 'Layers',
    accent: 'from-fuchsia-500 to-pink-500',
    description: 'Neural network fundamentals and image classification with convolutional models.',
    focusLabel: 'Hands-On',
    level: 2,
    skills: ['CNN', 'TensorFlow', 'Keras'],
  },
  {
    id: 'web-dev',
    title: 'Web & Backend Development',
    icon: 'Globe',
    accent: 'from-blue-500 to-sky-500',
    description: 'Serving AI models and data workflows through responsive interfaces and REST APIs.',
    focusLabel: 'Applied',
    level: 3,
    skills: ['FastAPI', 'REST APIs', 'JSON', 'Streamlit', 'HTML', 'CSS'],
  },
  {
    id: 'tools',
    title: 'Tools & Databases',
    icon: 'Wrench',
    accent: 'from-slate-500 to-indigo-400',
    description: 'Everyday development, version control, notebook experimentation, and databases.',
    focusLabel: 'Everyday Stack',
    level: 3,
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'VS Code', 'MySQL'],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI & GenAI',
  'Machine Learning',
  'Deep Learning',
  'Data Analytics',
];

/**
 * NOTE: Individual project repository URLs are intentionally left blank ('')
 * so no fake repository links are fabricated. Paste each real GitHub repository
 * URL into `repoUrl` once published. Until then, buttons gracefully link to your
 * real GitHub profile.
 */
export const PROJECTS = [
  {
    id: 'ai-travel-planner-agent',
    title: 'AI Travel Planner Agent',
    category: 'AI & GenAI',
    subtitle: 'Multi-Tool LLM Travel Assistant',
    icon: 'Compass',
    gradient: 'from-indigo-600/90 via-violet-600/80 to-sky-500/80',
    summary:
      'An AI-powered travel planning application using LangChain and LLM-powered tool calling to build personalized trips based on destination, weather, and budget.',
    highlights: [
      'Engineered a multi-tool AI travel assistant with LangChain, Groq LLM, and tool calling.',
      'Integrated OpenWeatherMap API for live forecasting and Tavily API for real-time web search.',
      'Added budget estimation workflows combining external REST API responses into tailored itineraries.',
      'Built a FastAPI backend service paired with an interactive Streamlit interface.',
    ],
    technologies: [
      'Python',
      'LangChain',
      'FastAPI',
      'Streamlit',
      'Groq LLM',
      'OpenWeatherMap API',
      'Tavily API',
    ],
    repoUrl: '',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'ai-pdf-interview-helper',
    title: 'AI PDF Interview Helper Bot',
    category: 'AI & GenAI',
    subtitle: 'RAG-Powered Document Q&A',
    icon: 'FileText',
    gradient: 'from-purple-600/90 via-fuchsia-600/80 to-indigo-500/80',
    summary:
      'An AI-powered PDF question-answering application built with a Retrieval-Augmented Generation (RAG) pipeline, allowing users to upload documents and query their contents.',
    highlights: [
      'Implemented a complete RAG pipeline covering document chunking, embeddings, and semantic search.',
      'Used ChromaDB as a vector store to retrieve relevant context from uploaded PDF documents.',
      'Generated accurate, context-aware answers grounded directly in retrieved document passages.',
      'Exposed document upload and query endpoints via FastAPI with a clean Streamlit UI.',
    ],
    technologies: ['Python', 'FastAPI', 'LangChain', 'RAG', 'ChromaDB', 'Streamlit'],
    repoUrl: '',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'traffic-accident-severity',
    title: 'Traffic Accident Severity Prediction',
    category: 'Machine Learning',
    subtitle: 'Multi-Class Classification & EDA',
    icon: 'Activity',
    gradient: 'from-sky-600/90 via-indigo-600/80 to-violet-600/80',
    summary:
      'A machine learning classification project predicting accident severity as Minor, Moderate, or Severe from ~20,000 preprocessed traffic accident records.',
    highlights: [
      'Cleaned and preprocessed ~20,000 records, resolving missing and inconsistent entries.',
      'Conducted EDA across accident hour, weather, road conditions, vehicle type, speed limit, and traffic volume.',
      'Trained and evaluated classification models including Random Forest and XGBoost.',
      'Built an interactive Streamlit application to surface severity predictions.',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Random Forest',
      'XGBoost',
      'Streamlit',
    ],
    repoUrl: '',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'crop-production-dashboard',
    title: 'Crop Production Analysis Dashboard',
    category: 'Data Analytics',
    subtitle: 'Interactive Power BI Analytics (1997–2014)',
    icon: 'PieChart',
    gradient: 'from-emerald-600/85 via-teal-600/80 to-sky-600/80',
    summary:
      'An interactive Power BI dashboard analyzing Indian crop production data from 1997 to 2014 with actionable production, cultivated area, and yield insights.',
    highlights: [
      'Cleaned and shaped historical Indian agricultural records using Power Query.',
      'Authored custom DAX measures to track production volume, area, and crop yield trends.',
      'Designed interactive visual views allowing exploration across years, regions, and crop types.',
      'Highlighted meaningful longitudinal patterns from 1997 through 2014.',
    ],
    technologies: ['Power BI', 'Power Query', 'DAX', 'Data Cleaning', 'Data Visualization'],
    repoUrl: '',
    liveUrl: '',
    featured: false,
  },
  {
    id: 'animal-breed-cnn',
    title: 'Animal Breed Classification Using CNN',
    category: 'Deep Learning',
    subtitle: 'Image Classification with TensorFlow & Keras',
    icon: 'ScanEye',
    gradient: 'from-fuchsia-600/85 via-purple-600/80 to-blue-600/80',
    summary:
      'A deep learning image classification project leveraging Convolutional Neural Networks (CNNs) in TensorFlow and Keras to identify animal breeds from uploaded images.',
    highlights: [
      'Designed and trained a Convolutional Neural Network architecture using TensorFlow and Keras.',
      'Prepared image inputs for multi-class animal breed recognition.',
      'Built an inference workflow enabling breed prediction from user-uploaded images.',
    ],
    technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Deep Learning'],
    repoUrl: '',
    liveUrl: '',
    featured: false,
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    institution: 'Joginpally B.R Engineering College',
    location: 'Hyderabad, Telangana',
    period: '2022 – 2026',
    graduationYear: '2026',
    grade: 'CGPA: 7.8',
    focus: [
      'Artificial Intelligence & Machine Learning',
      'Generative AI & LLM Applications',
      'Data Structures & Algorithms',
      'Database Management & SQL',
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Published Research Paper',
    subtitle: '“Unified Volunteer Engagement and Community Support Platform”',
    venue: 'IJVRA',
    date: 'April 2026',
    description:
      'Peer-reviewed publication detailing a unified platform for coordinating volunteer engagement and community support initiatives.',
  },
];

/**
 * Verified training + clearly labeled editable certification slots.
 * Replace placeholder items with real credential names, issuers, dates, and URLs
 * as you complete them — no fabricated certificates are included.
 */
export const CERTIFICATIONS = [
  {
    id: 'setwin-python',
    title: 'Skill Upgradation Training in Python',
    domain: 'Python Programming',
    issuer: 'SETWIN, Telangana Government',
    duration: '3 Months',
    status: 'Completed',
    credentialUrl: '',
    isPlaceholder: false,
    note: 'Verified training completed as listed in resume.',
  },
  {
    id: 'cert-ml',
    title: 'Machine Learning Certification',
    domain: 'Machine Learning',
    issuer: 'Add Issuing Organization',
    duration: 'Editable Entry',
    status: 'To Be Added',
    credentialUrl: '',
    isPlaceholder: true,
    note: 'Placeholder slot — add your real certificate title, issuer, and URL in src/data/portfolioData.js.',
  },
  {
    id: 'cert-dl',
    title: 'Deep Learning Certification',
    domain: 'Deep Learning',
    issuer: 'Add Issuing Organization',
    duration: 'Editable Entry',
    status: 'To Be Added',
    credentialUrl: '',
    isPlaceholder: true,
    note: 'Placeholder slot — add your real Deep Learning certificate details here.',
  },
  {
    id: 'cert-nlp',
    title: 'Natural Language Processing (NLP)',
    domain: 'NLP',
    issuer: 'Add Issuing Organization',
    duration: 'Ongoing Learning',
    status: 'In Progress',
    credentialUrl: '',
    isPlaceholder: true,
    note: 'Placeholder slot — update once you complete an NLP course or certification.',
  },
  {
    id: 'cert-genai',
    title: 'Generative AI & LLMs',
    domain: 'Generative AI',
    issuer: 'Add Issuing Organization',
    duration: 'Ongoing Learning',
    status: 'In Progress',
    credentialUrl: '',
    isPlaceholder: true,
    note: 'Placeholder slot — update with your verified Generative AI credential.',
  },
  {
    id: 'cert-analytics',
    title: 'Data Analytics & Power BI',
    domain: 'Data Analytics',
    issuer: 'Add Issuing Organization',
    duration: 'Editable Entry',
    status: 'To Be Added',
    credentialUrl: '',
    isPlaceholder: true,
    note: 'Placeholder slot — add your verified Data Analytics certificate here.',
  },
];

export const CURRENTLY_LEARNING = [
  {
    title: 'Natural Language Processing (NLP)',
    icon: 'MessageSquareText',
    description: 'Text preprocessing, embeddings, transformers, and semantic language understanding.',
    tag: 'Exploring',
  },
  {
    title: 'Speech-to-Text Applications',
    icon: 'Mic',
    description: 'Voice transcription pipelines and building accessible audio-driven AI interfaces.',
    tag: 'Hands-On',
  },
  {
    title: 'Generative AI',
    icon: 'Sparkles',
    description: 'Prompt optimization, RAG evaluation, and grounded LLM application design.',
    tag: 'Deepening',
  },
  {
    title: 'AI Agents & LangGraph',
    icon: 'GitBranch',
    description: 'Stateful multi-step agent workflows, tool routing, and reliable orchestration.',
    tag: 'Building',
  },
];
