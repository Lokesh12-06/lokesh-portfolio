export type ViewerProfileId = 'lokesh' | 'recruiter' | 'developer';

export interface ViewerProfile {
  id: ViewerProfileId;
  name: string;
  tagline: string;
  description: string;
  badge: string;
  focusSection: string;
  accent: string;
  cardBg: string;
  recommendedOrder: string[];
  nowWatching: string;
}

export interface ExploringCard {
  id: string;
  episode: string;
  title: string;
  subtitle: string;
  watermark: string;
  target: string;
  gradient: string;
  accent: string;
  glow: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  highlight?: string;
}

export interface InternshipItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
  topics: string[];
}

export interface AchievementItem {
  id: string;
  tag: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  metric?: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  year: string;
  category: string;
  note: string;
  accent: string;
  credentialUrl?: string;
  certificateFile?: string;
}

export interface SkillItem {
  code: string;
  name: string;
  context: string;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  subtitle: string;
  accent: string;
  threeColor: string;
  items: SkillItem[];
}

export interface ProjectArchNode {
  label: string;
  sub: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: string;
  status: 'In Development' | 'GitHub Project' | 'Academic Project';
  statusColor: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  contribution: string;
  stack: string[];
  features: string[];
  architecture: ProjectArchNode[];
  repoUrl?: string;
  honestyNote: string;
  palette: {
    from: string;
    via: string;
    to: string;
    accent: string;
    glow: string;
    wireframe: 'neural' | 'campus' | 'library' | 'iot';
  };
}

export interface JourneyEpisode {
  code: string;
  title: string;
  period: string;
  summary: string;
  tags: string[];
  accent: string;
}

export interface JourneySeason {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  span: string;
  tagline: string;
  episodes: JourneyEpisode[];
}

export const PROFILE = {
  brandName: 'LOKESH',
  seriesLabel: 'L SERIES',
  fullName: 'Lokesh Nimmagadda',
  headline: 'Computer Science Engineering | AI & ML',
  shortRole: 'B.Tech CSE (AI & ML) · Developer',
  location: 'Hyderabad, Telangana, India',
  email: 'lokeshnimmagadda2006@gmail.com',
  phone: '+91 7032867404',
  github: 'https://github.com/Lokesh12-06',
  linkedin: 'https://www.linkedin.com/in/lokesh-nimmagadda-67b620307/',
  resumePdf: '/Lokesh-Resume.pdf',
  portraitSrc: '/profile-portrait.jpg',
  fullPhotoSrc: '/profile.jpg',
  summary:
    'Computer Science and Engineering (AI & ML) undergraduate with a foundation in Java, Python, databases, and machine learning. Interested in applying programming and problem-solving skills to practical AI/ML projects and software development.',
  heroMeta: ['AI & ML', '2022–2028', 'B.Tech CSE', '4 Projects', '12 Credentials'],
  aboutQuote:
    'I like understanding how systems work beneath the surface — then turning classroom theory in AI, Java, databases, and engineering fundamentals into working applications people can actually use.',
};

export const VIEWER_PROFILES: ViewerProfile[] = [
  {
    id: 'lokesh',
    name: 'Lokesh',
    tagline: 'The full series, in order',
    description: 'Explore my complete professional journey, story, projects, and growth.',
    badge: 'MAIN',
    focusSection: '#home',
    accent: '#e50914',
    cardBg: 'from-[#2f0d16] via-[#17090f] to-[#0b0b12]',
    recommendedOrder: ['full-story', 'achievements', 'skills', 'projects', 'certifications', 'journey'],
    nowWatching: 'Complete Series — Every episode in order',
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    tagline: 'Resume, trainings & credentials first',
    description: 'Fast path to education, 3 internships & industrial trainings, 12 credentials, and PDF resume.',
    badge: 'CV',
    focusSection: '#full-story',
    accent: '#2f80ed',
    cardBg: 'from-[#0d3b66] via-[#0e2642] to-[#0a1424]',
    recommendedOrder: ['full-story', 'achievements', 'certifications', 'skills', 'projects', 'journey'],
    nowWatching: 'Recruiter Cut — Resume, Trainings & 12 Credentials first',
  },
  {
    id: 'developer',
    name: 'Developer',
    tagline: 'Projects, stack & GitHub first',
    description: 'Jump straight into JARVIS, SmartCampusPlacement, architecture, and source repositories.',
    badge: 'DEV',
    focusSection: '#projects',
    accent: '#18a87f',
    cardBg: 'from-[#0a4a3f] via-[#0b2a2a] to-[#09171a]',
    recommendedOrder: ['projects', 'skills', 'journey', 'full-story', 'certifications', 'achievements'],
    nowWatching: 'Engineering Cut — Projects, 3D Stack & Repositories first',
  },
];

export const EXPLORING_CARDS: ExploringCard[] = [
  {
    id: 'story',
    episode: 'EPISODE 01',
    title: 'THE FULL STORY',
    subtitle: 'Resume · Education · 3 Trainings',
    watermark: 'CV',
    target: '#full-story',
    gradient: 'from-[#2d1a52] via-[#1b1236] to-[#0c0a16]',
    accent: '#b48bff',
    glow: 'rgba(139, 92, 246, 0.35)',
  },
  {
    id: 'achievements',
    episode: 'EPISODE 02',
    title: 'MY ACHIEVEMENTS',
    subtitle: '8.96 Diploma · 9.7 SSC · Trainings',
    watermark: '★',
    target: '#achievements',
    gradient: 'from-[#5a1418] via-[#2c0d11] to-[#11080a]',
    accent: '#f0b95b',
    glow: 'rgba(216, 166, 72, 0.35)',
  },
  {
    id: 'skills',
    episode: 'EPISODE 03',
    title: 'MY SKILLS',
    subtitle: 'Java · Python · AI/ML · Databases',
    watermark: '{ }',
    target: '#skills',
    gradient: 'from-[#103854] via-[#0c2235] to-[#09101c]',
    accent: '#59c3ff',
    glow: 'rgba(56, 189, 248, 0.3)',
  },
  {
    id: 'projects',
    episode: 'EPISODE 04',
    title: 'MY PROJECTS',
    subtitle: 'JARVIS · Campus · Library · IoT',
    watermark: '</>',
    target: '#projects',
    gradient: 'from-[#631018] via-[#340910] to-[#120709]',
    accent: '#ff4d58',
    glow: 'rgba(229, 9, 20, 0.42)',
  },
  {
    id: 'certifications',
    episode: 'EPISODE 05',
    title: 'CERTIFICATIONS',
    subtitle: 'Cisco · HP LIFE · Simplilearn · AI',
    watermark: '12',
    target: '#certifications',
    gradient: 'from-[#442514] via-[#23140c] to-[#0f0a07]',
    accent: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.28)',
  },
  {
    id: 'journey',
    episode: 'EPISODE 06',
    title: 'MY JOURNEY',
    subtitle: '5 Seasons · 2021 to 2027',
    watermark: '05',
    target: '#journey',
    gradient: 'from-[#0d3b38] via-[#0b2223] to-[#081214]',
    accent: '#34d399',
    glow: 'rgba(16, 185, 129, 0.28)',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in CSE (AI & ML)',
    institution: 'CMR Institute of Technology, Kandlakoya',
    location: 'Telangana, India',
    period: '2025–2028 (Expected)',
    score: 'CGPA: 7.15/10',
    highlight: 'Currently pursuing undergraduate degree specializing in AI & ML.',
  },
  {
    degree: 'Diploma in AI & ML',
    institution: 'Samskruti College of Engineering & Technology, Ghatkesar',
    location: 'Telangana, India',
    period: '2022–2025',
    score: 'CGPA: 8.96/10',
    highlight: 'Built core foundations in programming, ML workflows, and IoT systems.',
  },
  {
    degree: 'Secondary School (10th)',
    institution: 'Geetha High School, Hyderabad',
    location: 'Telangana, India',
    period: '2021–2022',
    score: 'Grade: 9.7',
    highlight: 'Strong academic foundation across mathematics and sciences.',
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    role: 'ServiceNow Virtual Internship Program',
    organization: 'ServiceNow University, AICTE & SmartBridge',
    period: 'July 2026',
    summary:
      'Training in ServiceNow administration fundamentals, Flows, Reports, Automated Test Framework (ATF), and Agentic AI, including CSA exam preparation.',
    topics: ['ServiceNow', 'Administration', 'Flows', 'Reports', 'ATF', 'Agentic AI', 'CSA Prep'],
  },
  {
    role: 'Industrial Trainee – Java',
    organization: 'Intern Vision Technology Pvt. Ltd.',
    period: 'January–March 2026',
    summary:
      'Completed Java-focused industrial training with exposure to programming and project-related activities.',
    topics: ['Java', 'Programming', 'Project Activities'],
  },
  {
    role: 'Industrial Trainee – AI & ML',
    organization: 'Nacharam Industrial Projects Training Division, Hyderabad',
    period: 'May–October 2024',
    summary:
      'Worked on identifying traffic signals and road signs using AI; gained exposure to Python, Cloud Computing, and SQL.',
    topics: ['AI & ML', 'Traffic Signals & Road Signs', 'Python', 'Cloud Computing', 'SQL'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'diploma-cgpa',
    tag: 'ACADEMIC DISTINCTION',
    title: 'DIPLOMA IN AI & ML',
    organization: 'Samskruti College of Engineering & Technology',
    date: '2022–2025',
    metric: '8.96/10 CGPA',
    description:
      'Completed the three-year Diploma in AI & ML with a CGPA of 8.96/10.',
  },
  {
    id: 'ssc-grade',
    tag: 'ACADEMIC EXCELLENCE',
    title: 'SECONDARY SCHOOL (10TH)',
    organization: 'Geetha High School, Hyderabad',
    date: '2021–2022',
    metric: '9.7 GRADE',
    description:
      'Achieved a 9.7 grade in Secondary School (10th), building strong analytical foundations.',
  },
  {
    id: 'servicenow',
    tag: 'VIRTUAL INTERNSHIP',
    title: 'SERVICENOW INTERNSHIP',
    organization: 'ServiceNow University, AICTE & SmartBridge',
    date: 'July 2026',
    description:
      'Training in ServiceNow administration fundamentals, Flows, Reports, ATF, Agentic AI, and CSA exam preparation.',
  },
  {
    id: 'ai-track',
    tag: 'APPLIED AI CREDENTIALS',
    title: '4 APPLIED AI CREDENTIALS',
    organization: 'LangChain · Claude Academy · OpenAI Academy',
    date: 'Date not specified',
    description:
      'Completed Quickstart: LangChain Essentials, Claude Code 101, Building Effective Human-Agent Teams (Beta), and Apply AI at Work.',
  },
  {
    id: 'industrial-training',
    tag: 'INDUSTRIAL TRAINING',
    title: 'JAVA & AI/ML TRAINING',
    organization: 'Intern Vision · Nacharam Division',
    date: '2024 & 2026',
    description:
      'Completed AI & ML industrial training (May–October 2024) on traffic signal/road sign identification and Java industrial training (January–March 2026).',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cisco-python-essentials-1',
    issuer: 'Cisco Networking Academy',
    title: 'Python Essentials 1',
    year: 'Date not specified',
    category: 'Programming',
    note: 'Listed on latest resume · Cisco Networking Academy',
    accent: '#38bdf8',
  },
  {
    id: 'cisco-core-genai',
    issuer: 'Cisco Networking Academy',
    title: 'Core Generative AI Skills',
    year: 'Date not specified',
    category: 'Generative AI',
    note: 'Listed on latest resume · Cisco Networking Academy',
    accent: '#a855f7',
  },
  {
    id: 'cisco-ai-power-user',
    issuer: 'Cisco Networking Academy',
    title: 'AI Power User Launchpad',
    year: 'Date not specified',
    category: 'Applied AI',
    note: 'Listed on latest resume · Cisco Networking Academy',
    accent: '#38bdf8',
  },
  {
    id: 'cisco-optimizing-genai',
    issuer: 'Cisco Networking Academy',
    title: 'Optimizing Generative AI',
    year: 'Date not specified',
    category: 'Generative AI',
    note: 'Listed on latest resume · Cisco Networking Academy',
    accent: '#e879f9',
  },
  {
    id: 'cisco-modern-ai',
    issuer: 'Cisco Networking Academy',
    title: 'Introduction to Modern AI',
    year: '2026–2027',
    category: 'Artificial Intelligence',
    note: 'Listed on latest resume · 2026–2027',
    accent: '#e50914',
  },
  {
    id: 'cmrit-cisco-data-science',
    issuer: 'CMR Institute of Technology / Cisco Networking Academy',
    title: 'Introduction to Data Science',
    year: 'Date not specified',
    category: 'Data Science',
    note: 'Listed on latest resume · CMRIT / Cisco Networking Academy',
    accent: '#2dd4bf',
  },
  {
    id: 'hp-life-data-science',
    issuer: 'HP LIFE',
    title: 'Data Science & Analytics',
    year: 'Date not specified',
    category: 'Data & Analytics',
    note: 'Listed on latest resume · HP LIFE',
    accent: '#60a5fa',
  },
  {
    id: 'simplilearn-ml',
    issuer: 'Simplilearn SkillUp',
    title: 'Machine Learning for Beginners',
    year: 'Date not specified',
    category: 'Machine Learning',
    note: 'Listed on latest resume · Simplilearn SkillUp',
    accent: '#f59e0b',
  },
  {
    id: 'langchain-essentials',
    issuer: 'LangChain',
    title: 'Quickstart: LangChain Essentials',
    year: 'Date not specified',
    category: 'LLM Frameworks',
    note: 'Listed on latest resume · LangChain',
    accent: '#34d399',
  },
  {
    id: 'claude-code-101',
    issuer: 'Claude Academy',
    title: 'Claude Code 101',
    year: 'Date not specified',
    category: 'AI-Assisted Dev',
    note: 'Listed on latest resume · Claude Academy',
    accent: '#f59e0b',
  },
  {
    id: 'claude-human-agent-teams',
    issuer: 'Claude Academy',
    title: 'Building Effective Human-Agent Teams (Beta)',
    year: 'Date not specified',
    category: 'Agentic AI',
    note: 'Listed on latest resume · Claude Academy',
    accent: '#fb7185',
  },
  {
    id: 'openai-apply-ai',
    issuer: 'OpenAI Academy',
    title: 'Apply AI at Work',
    year: 'Date not specified',
    category: 'Applied AI',
    note: 'Listed on latest resume · OpenAI Academy',
    accent: '#38bdf8',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    subtitle: 'Core languages & web fundamentals (resume)',
    accent: '#e50914',
    threeColor: '#e50914',
    items: [
      { code: 'JV', name: 'Java', context: 'SmartCampusPlacement, Library System & industrial training', tag: 'Resume' },
      { code: 'PY', name: 'Python', context: 'AI/ML projects, JARVIS & industrial training', tag: 'Resume' },
      { code: 'JS', name: 'JavaScript', context: 'Interactive web development', tag: 'Resume' },
      { code: 'HT', name: 'HTML', context: 'Semantic web markup & structure', tag: 'Resume' },
      { code: 'CS', name: 'CSS', context: 'Responsive layout & styling', tag: 'Resume' },
      { code: 'BS', name: 'Bootstrap', context: 'Responsive UI grid & components', tag: 'Resume' },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    subtitle: 'ML foundations & generative AI (resume)',
    accent: '#a855f7',
    threeColor: '#9b5de5',
    items: [
      { code: 'ML', name: 'Machine Learning Fundamentals', context: 'Core supervised & workflow concepts', tag: 'Resume' },
      { code: 'DP', name: 'Data Preprocessing', context: 'Preparing datasets for ML workflows', tag: 'Resume' },
      { code: 'MT', name: 'Model Training', context: 'Training and evaluating ML models', tag: 'Resume' },
      { code: 'GA', name: 'Generative AI', context: 'Core generative AI concepts & local LLMs', tag: 'Resume' },
    ],
  },
  {
    id: 'libraries-tools',
    label: 'Libraries & Tools',
    subtitle: 'Python ML libraries & LLM tooling (resume)',
    accent: '#f59e0b',
    threeColor: '#f59e0b',
    items: [
      { code: 'NP', name: 'NumPy', context: 'Numerical computing & array operations', tag: 'Resume' },
      { code: 'PD', name: 'Pandas', context: 'Data manipulation & tabular analysis', tag: 'Resume' },
      { code: 'TF', name: 'TensorFlow', context: 'Machine learning framework', tag: 'Resume' },
      { code: 'OL', name: 'Ollama', context: 'Local LLM runtime used in JARVIS', tag: 'Resume' },
      { code: 'QW', name: 'Qwen2.5:3B', context: 'Local model explored via Ollama', tag: 'Resume' },
      { code: 'LC', name: 'LangChain', context: 'LLM orchestration & essentials credential', tag: 'Resume' },
      { code: 'CC', name: 'Claude Code', context: 'AI-assisted development tooling', tag: 'Resume' },
    ],
  },
  {
    id: 'database-platforms',
    label: 'Database & Platforms',
    subtitle: 'Relational storage & dev platforms (resume)',
    accent: '#10b981',
    threeColor: '#10b981',
    items: [
      { code: 'MY', name: 'MySQL', context: 'SmartCampusPlacement & Library System', tag: 'Resume' },
      { code: 'GT', name: 'Git', context: 'Version control & branching', tag: 'Resume' },
      { code: 'GH', name: 'GitHub', context: 'Repositories & project hosting', tag: 'Resume' },
      { code: 'VS', name: 'Visual Studio Code', context: 'Primary code editor', tag: 'Resume' },
    ],
  },
  {
    id: 'project-exposure',
    label: 'Project & Training Exposure',
    subtitle: 'Additional tools from projects & training',
    accent: '#38bdf8',
    threeColor: '#38bdf8',
    items: [
      { code: 'P6', name: 'PySide6', context: 'Desktop UI framework explored in JARVIS', tag: 'Project' },
      { code: 'RC', name: 'React', context: 'Used to build this portfolio interface', tag: 'Portfolio' },
      { code: 'SN', name: 'ServiceNow (Flows, Reports, ATF)', context: 'Virtual internship training (July 2026)', tag: 'Training' },
      { code: 'CL', name: 'Cloud Computing & SQL', context: 'Exposure during Nacharam AI/ML training', tag: 'Training' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jarvis',
    code: 'ORIGINAL 01',
    title: 'JARVIS — Local AI Assistant',
    shortTitle: 'JARVIS',
    category: 'AI / DESKTOP APPLICATION',
    status: 'In Development',
    statusColor: '#f59e0b',
    tagline: 'A Windows-first personal assistant exploring local LLMs, voice interaction, and approval-first automation.',
    overview:
      'JARVIS is an active engineering project exploring how a desktop AI assistant can run locally using Ollama (Qwen2.5:3B) and Python without silently performing risky actions on the user’s computer.',
    problem:
      'Most personal AI assistants depend entirely on cloud APIs and raise privacy or safety concerns when connected to desktop actions.',
    solution:
      'A local-first desktop assistant architecture combining a PySide6 interface, local model inference via Ollama, and an approval-first workflow before executing sensitive actions.',
    contribution:
      'Designed and actively developing the assistant concept, desktop interface experiments, and local Ollama model integration inside the public GitHub repository.',
    stack: ['Python', 'PySide6', 'Ollama', 'Qwen2.5:3B'],
    features: [
      'Local model integration through Ollama (Qwen2.5:3B)',
      'Desktop interface built with PySide6',
      'Voice interaction exploration for natural commands',
      'Approval-first approach for sensitive system actions',
    ],
    architecture: [
      { label: 'PySide6 UI', sub: 'Desktop Shell' },
      { label: 'Intent Router', sub: 'Python Core' },
      { label: 'Ollama', sub: 'Qwen2.5:3B Local' },
      { label: 'Approval Gate', sub: 'User Confirmation' },
    ],
    repoUrl: 'https://github.com/Lokesh12-06/JARVIS',
    honestyNote:
      'Actively under development — presented transparently as an evolving local-first AI prototype, not a finished production product.',
    palette: {
      from: '#5e0f18',
      via: '#2c0a12',
      to: '#0e080d',
      accent: '#ff4d58',
      glow: 'rgba(229, 9, 20, 0.45)',
      wireframe: 'neural',
    },
  },
  {
    id: 'smart-campus',
    code: 'ORIGINAL 02',
    title: 'SmartCampusPlacement',
    shortTitle: 'CAMPUS PLACEMENT',
    category: 'FULL-STACK APPLICATION',
    status: 'GitHub Project',
    statusColor: '#38bdf8',
    tagline: 'A campus placement management platform built to organize student placement activities and recruitment workflows.',
    overview:
      'SmartCampusPlacement models structured campus recruitment processes using Java, MySQL, and web technologies, separating responsibilities across user roles.',
    problem:
      'Campus placement coordination involves tracking student profiles, opportunities, and recruitment steps across multiple participants — which gets messy when handled manually.',
    solution:
      'A database-backed application organizing placement records and workflow actions behind clear role separation.',
    contribution:
      'Built the project structure, database-backed workflows, and core application logic available on GitHub.',
    stack: ['Java', 'MySQL', 'Web Technologies'],
    features: [
      'Student and placement workflow management',
      'Structured relational database design in MySQL',
      'Clear separation of user roles and responsibilities',
      'Practical application of Java and backend logic',
    ],
    architecture: [
      { label: 'Web UI', sub: 'Role Views' },
      { label: 'Java Logic', sub: 'Workflow Layer' },
      { label: 'MySQL DB', sub: 'Relational Schema' },
      { label: 'Records', sub: 'Placement Status' },
    ],
    repoUrl: 'https://github.com/Lokesh12-06/SmartCampusPlacement',
    honestyNote:
      'Source code and current implementation details can be inspected directly on GitHub. No live public deployment is claimed.',
    palette: {
      from: '#5b3c0e',
      via: '#2b1e0a',
      to: '#0f0c08',
      accent: '#f2b84b',
      glow: 'rgba(242, 184, 75, 0.35)',
      wireframe: 'campus',
    },
  },
  {
    id: 'library-management',
    code: 'ORIGINAL 03',
    title: 'Library Management System',
    shortTitle: 'LIBRARY SYSTEM',
    category: 'JAVA APPLICATION',
    status: 'GitHub Project',
    statusColor: '#34d399',
    tagline: 'A Java and MySQL application for managing books, library records, and day-to-day CRUD operations.',
    overview:
      'Built to apply object-oriented programming concepts and relational database integration to a classic software engineering workflow.',
    problem:
      'Tracking books and library-related records manually increases lookup effort and makes record updates error-prone.',
    solution:
      'A structured Java application applying OOP principles with MySQL persistence for clean book and record management.',
    contribution:
      'Developed the Java application logic, OOP classes, and database CRUD operations published on GitHub.',
    stack: ['Java', 'MySQL', 'OOP'],
    features: [
      'Book and library record management',
      'Core CRUD operations backed by MySQL',
      'Clean object-oriented Java class structure',
      'Structured database-backed workflow',
    ],
    architecture: [
      { label: 'User Input', sub: 'Operations' },
      { label: 'OOP Models', sub: 'Java Classes' },
      { label: 'CRUD Service', sub: 'JDBC / Logic' },
      { label: 'MySQL', sub: 'Book Records' },
    ],
    repoUrl: 'https://github.com/Lokesh12-06/Library-Management-System-Java',
    honestyNote:
      'Academic Java project listed on resume and published publicly on GitHub.',
    palette: {
      from: '#0e3c48',
      via: '#0a2029',
      to: '#070e14',
      accent: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.35)',
      wireframe: 'library',
    },
  },
  {
    id: 'iot-waste',
    code: 'ORIGINAL 04',
    title: 'IoT Smart Waste Segregation System',
    shortTitle: 'IOT WASTE SYSTEM',
    category: 'IOT / ACADEMIC PROJECT',
    status: 'Academic Project',
    statusColor: '#a855f7',
    tagline: 'An IoT-based system designed to automate the identification and segregation of waste into categories.',
    overview:
      'Documented in my resume, this academic project combined sensors and smart systems concepts to explore automated waste sorting for efficient waste management.',
    problem:
      'Manual waste sorting at the source is inconsistent, reducing efficiency in waste handling and recycling workflows.',
    solution:
      'An automated sensor-integrated IoT setup designed to detect waste characteristics and direct items into appropriate categories.',
    contribution:
      'Worked on integrating sensor and IoT concepts into a functional academic waste-segregation project.',
    stack: ['IoT Concepts', 'Sensors', 'Smart Systems'],
    features: [
      'Automated waste category identification concept',
      'Integration of sensors and smart systems concepts',
      'Designed for efficient waste management',
      'Applied engineering principles to a practical problem',
    ],
    architecture: [
      { label: 'Waste Input', sub: 'Source Item' },
      { label: 'Sensors', sub: 'Detection' },
      { label: 'Control Logic', sub: 'IoT Module' },
      { label: 'Sorting Bins', sub: 'Categorized' },
    ],
    honestyNote:
      'Listed on my resume without a public GitHub repository link. No repository URL is fabricated.',
    palette: {
      from: '#38165c',
      via: '#1d0d33',
      to: '#0b0812',
      accent: '#c084fc',
      glow: 'rgba(168, 85, 247, 0.35)',
      wireframe: 'iot',
    },
  },
];

export const JOURNEY_SEASONS: JourneySeason[] = [
  {
    id: 's1',
    number: 'SEASON 01',
    shortTitle: 'The Beginning',
    title: 'BUILDING THE FOUNDATION',
    span: '2021–2022',
    tagline: 'Strong academic discipline at Geetha High School, Hyderabad — laying the base for computer science.',
    episodes: [
      {
        code: 'E01',
        title: 'Secondary School (10th)',
        period: '2021–2022',
        summary: 'Completed SSC at Geetha High School, Hyderabad with a 9.7 grade.',
        tags: ['Grade 9.7', 'Hyderabad', 'Foundations'],
        accent: '#e50914',
      },
      {
        code: 'E02',
        title: 'Choosing AI & ML',
        period: '2022',
        summary: 'Set direction toward Computer Science, programming, and Artificial Intelligence early on.',
        tags: ['AI & ML', 'Curiosity'],
        accent: '#f59e0b',
      },
    ],
  },
  {
    id: 's2',
    number: 'SEASON 02',
    shortTitle: 'Diploma & AI Training',
    title: 'ENTERING AI & MACHINE LEARNING',
    span: '2022–2025',
    tagline: 'Three years at Samskruti College of Engineering & Technology plus hands-on industrial training in AI & ML.',
    episodes: [
      {
        code: 'E01',
        title: 'Diploma in AI & ML',
        period: '2022–2025',
        summary: 'Graduated with an 8.96/10 CGPA from Samskruti College of Engineering & Technology, Ghatkesar.',
        tags: ['CGPA 8.96/10', 'AI & ML'],
        accent: '#e50914',
      },
      {
        code: 'E02',
        title: 'AI & ML Industrial Training',
        period: 'May–October 2024',
        summary:
          'Industrial Trainee at Nacharam Industrial Projects Training Division, Hyderabad. Worked on identifying traffic signals and road signs using AI; gained exposure to Python, Cloud Computing, and SQL.',
        tags: ['Nacharam Division', 'Traffic Signals AI', 'Python', 'Cloud', 'SQL'],
        accent: '#10b981',
      },
      {
        code: 'E03',
        title: 'IoT Smart Waste Segregation',
        period: 'Academic Project',
        summary: 'Built an IoT-based smart waste segregation system exploring sensors and smart systems.',
        tags: ['IoT', 'Sensors', 'Smart Systems'],
        accent: '#a855f7',
      },
    ],
  },
  {
    id: 's3',
    number: 'SEASON 03',
    shortTitle: 'B.Tech & Builds',
    title: 'BUILDING REAL SOFTWARE',
    span: '2025–Present',
    tagline: 'Advancing into B.Tech CSE (AI & ML) at CMR Institute of Technology while shipping GitHub projects.',
    episodes: [
      {
        code: 'E01',
        title: 'B.Tech CSE (AI & ML)',
        period: '2025–2028 (Expected)',
        summary: 'Enrolled at CMR Institute of Technology, Kandlakoya (current CGPA: 7.15/10).',
        tags: ['CMRIT', 'CSE (AI & ML)', '7.15/10'],
        accent: '#e50914',
      },
      {
        code: 'E02',
        title: 'SmartCampusPlacement & Library',
        period: 'GitHub Projects',
        summary: 'Applied Java, MySQL, and OOP across structured placement and library management applications.',
        tags: ['Java', 'MySQL', 'OOP'],
        accent: '#f2b84b',
      },
      {
        code: 'E03',
        title: 'JARVIS Local AI Assistant',
        period: 'In Development',
        summary: 'Exploring Windows-first local AI via Ollama (Qwen2.5:3B), PySide6, and approval-first automation.',
        tags: ['Python', 'Ollama', 'PySide6'],
        accent: '#38bdf8',
      },
    ],
  },
  {
    id: 's4',
    number: 'SEASON 04',
    shortTitle: 'Trainings & Credentials',
    title: 'INDUSTRIAL TRAINING & AI',
    span: '2026–2027',
    tagline: 'Java industrial training, ServiceNow virtual internship, and Introduction to Modern AI credential track.',
    episodes: [
      {
        code: 'E01',
        title: 'Java Industrial Training',
        period: 'January–March 2026',
        summary:
          'Industrial Trainee – Java at Intern Vision Technology Pvt. Ltd. Completed Java-focused industrial training with exposure to programming and project-related activities.',
        tags: ['Java', 'Intern Vision', 'Jan–Mar 2026'],
        accent: '#f59e0b',
      },
      {
        code: 'E02',
        title: 'ServiceNow Virtual Internship',
        period: 'July 2026',
        summary:
          'ServiceNow University, AICTE & SmartBridge virtual internship: administration fundamentals, Flows, Reports, Automated Test Framework (ATF), Agentic AI, and CSA exam preparation.',
        tags: ['ServiceNow', 'ATF', 'Agentic AI'],
        accent: '#10b981',
      },
      {
        code: 'E03',
        title: 'Introduction to Modern AI & Learning',
        period: '2026–2027',
        summary:
          'Cisco Networking Academy Introduction to Modern AI credential alongside ongoing AI learning activities.',
        tags: ['Cisco NetAcad', 'Modern AI', '2026–2027'],
        accent: '#e50914',
      },
    ],
  },
  {
    id: 's5',
    number: 'SEASON 05',
    shortTitle: "What's Next",
    title: 'OPEN TO OPPORTUNITIES',
    span: '2026 & Beyond',
    tagline: 'Seeking internships, collaborative projects, and real-world software & AI engineering challenges.',
    episodes: [
      {
        code: 'E01',
        title: 'Internships & Engineering Roles',
        period: 'Target',
        summary: 'Ready to contribute to software engineering, backend, and AI/ML teams while learning rapidly.',
        tags: ['Internships', 'Software Dev', 'AI & ML'],
        accent: '#e50914',
      },
      {
        code: 'E02',
        title: 'Continuing JARVIS & Builds',
        period: 'Ongoing',
        summary: 'Deepening practical work in local-first AI agents, Java applications, and web development.',
        tags: ['Local AI', 'Java', 'Web Dev'],
        accent: '#a855f7',
      },
    ],
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Full Story', href: '#full-story' },
  { label: 'Resume', href: '#resume' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];
