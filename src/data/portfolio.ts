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
    'Detail-oriented Computer Science and Engineering (AI & ML) undergraduate pursuing B.Tech at CMR Institute of Technology, with a strong foundation in programming, data structures, databases, and machine learning. Building practical software and local-first AI systems.',
  heroMeta: ['AI & ML', '2022–2028', 'B.Tech CSE', '4 Projects', '6 Credentials'],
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
    tagline: 'Resume, achievements & skills first',
    description: 'Fast path to education, ServiceNow internship, verified credentials, and PDF resume.',
    badge: 'CV',
    focusSection: '#full-story',
    accent: '#2f80ed',
    cardBg: 'from-[#0d3b66] via-[#0e2642] to-[#0a1424]',
    recommendedOrder: ['full-story', 'achievements', 'certifications', 'skills', 'projects', 'journey'],
    nowWatching: 'Recruiter Cut — Resume, Internship & Credentials first',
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
    subtitle: 'Resume · Education · Internship',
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
    subtitle: '8.96 Diploma · 9.7 SSC · Highlights',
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
    subtitle: '6 Categories · AI, Java & Web',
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
    subtitle: 'LangChain · Claude · OpenAI',
    watermark: 'ID',
    target: '#certifications',
    gradient: 'from-[#442514] via-[#23140c] to-[#0f0a07]',
    accent: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.28)',
  },
  {
    id: 'journey',
    episode: 'EPISODE 06',
    title: 'MY JOURNEY',
    subtitle: '5 Seasons · 2021 to Present',
    watermark: '05',
    target: '#journey',
    gradient: 'from-[#0d3b38] via-[#0b2223] to-[#081214]',
    accent: '#34d399',
    glow: 'rgba(16, 185, 129, 0.28)',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
    institution: 'CMR Institute Of Technology, Kandlakoya',
    location: 'Telangana, India',
    period: '2025 – 2028 (Expected)',
    score: 'CGPA: 7.15 / 10',
    highlight: 'Currently pursuing undergraduate degree specializing in AI & ML.',
  },
  {
    degree: 'Diploma in Artificial Intelligence & Machine Learning',
    institution: 'Samskruti College of Engineering & Technology, Ghatkesar',
    location: 'Telangana, India',
    period: '2022 – 2025',
    score: 'CGPA: 8.96 / 10',
    highlight: 'Built core foundations in programming, ML workflows, and IoT systems.',
  },
  {
    degree: 'Secondary School Certificate (10th)',
    institution: 'Geetha High School',
    location: 'Hyderabad, Telangana',
    period: '2021 – 2022',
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
      'Completed structured hands-on training in ServiceNow administration fundamentals, Flows, Reports, Automated Test Framework (ATF), and Agentic AI, including Certified System Administrator (CSA) exam preparation.',
    topics: ['Administration', 'Flows', 'Reports', 'ATF', 'Agentic AI', 'CSA Prep'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'diploma-cgpa',
    tag: 'ACADEMIC DISTINCTION',
    title: 'DIPLOMA IN AI & ML',
    organization: 'Samskruti College of Engineering & Technology',
    date: '2022 – 2025',
    metric: '8.96 / 10',
    description:
      'Completed the three-year Diploma in Artificial Intelligence & Machine Learning with a CGPA of 8.96/10.',
  },
  {
    id: 'ssc-grade',
    tag: 'ACADEMIC EXCELLENCE',
    title: 'SECONDARY SCHOOL TOP SCORE',
    organization: 'Geetha High School, Hyderabad',
    date: '2021 – 2022',
    metric: '9.7 GRADE',
    description:
      'Achieved a 9.7 grade in Secondary School (10th), establishing strong analytical and problem-solving fundamentals.',
  },
  {
    id: 'servicenow',
    tag: 'INDUSTRY TRAINING',
    title: 'SERVICENOW VIRTUAL INTERNSHIP',
    organization: 'ServiceNow University · AICTE · SmartBridge',
    date: 'JULY 2026',
    description:
      'Completed virtual internship training covering Flows, Reports, Automated Test Framework (ATF), Agentic AI, and CSA exam preparation.',
  },
  {
    id: 'ai-track',
    tag: 'AI LEARNING TRACK',
    title: '4 APPLIED AI CREDENTIALS',
    organization: 'LangChain · Claude Academy · OpenAI Academy',
    date: '2026',
    description:
      'Completed four focused credentials in LangChain Python workflows, Claude Code, human-agent teams, and applied AI.',
  },
  {
    id: 'campus-events',
    tag: 'EXTRACURRICULAR',
    title: 'HACKATHONS & TECH EVENTS',
    organization: 'College-Level Participation',
    date: 'ONGOING',
    description:
      'Active participant in technical workshops, coding competitions, hackathons, seminars, and team-based project presentations.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'langchain-essentials',
    issuer: 'LANGCHAIN',
    title: 'Quickstart: LangChain Essentials — Python',
    year: '2026',
    category: 'LLM Engineering',
    note: 'Listed on resume · Practical Python workflows with LangChain',
    accent: '#2dd4bf',
  },
  {
    id: 'claude-code-101',
    issuer: 'CLAUDE ACADEMY',
    title: 'Claude Code 101',
    year: '2026',
    category: 'AI-Assisted Dev',
    note: 'Listed on resume · Agentic coding fundamentals',
    accent: '#f59e0b',
  },
  {
    id: 'human-agent-teams',
    issuer: 'CLAUDE ACADEMY',
    title: 'Building Effective Human-Agent Teams (Beta)',
    year: '2026',
    category: 'Agentic AI',
    note: 'Listed on resume · Collaborative human-agent workflows',
    accent: '#e879f9',
  },
  {
    id: 'apply-ai-at-work',
    issuer: 'OPENAI ACADEMY',
    title: 'Apply AI at Work',
    year: '2026',
    category: 'Applied AI',
    note: 'Listed on resume · Practical AI productivity and usage',
    accent: '#38bdf8',
  },
  {
    id: 'python-offline',
    issuer: 'COURSE CERTIFICATION',
    title: 'Python Programming (Offline)',
    year: 'Resume Listed',
    category: 'Programming',
    note: 'Documented under coursework & certifications in resume',
    accent: '#60a5fa',
  },
  {
    id: 'java-online',
    issuer: 'COURSE CERTIFICATION',
    title: 'Java Programming (Online)',
    year: 'Resume Listed',
    category: 'Programming',
    note: 'Documented under coursework & certifications in resume',
    accent: '#fb7185',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    subtitle: 'Core programming & scripting',
    accent: '#e50914',
    threeColor: '#e50914',
    items: [
      { code: 'JV', name: 'Java', context: 'Used in SmartCampusPlacement & Library System', tag: 'OOP' },
      { code: 'PY', name: 'Python', context: 'AI/ML coursework, NumPy/Pandas & JARVIS', tag: 'AI / Scripts' },
      { code: 'JS', name: 'JavaScript', context: 'Interactive web interfaces & frontend logic', tag: 'Web' },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    subtitle: 'ML foundations & local LLM tooling',
    accent: '#a855f7',
    threeColor: '#9b5de5',
    items: [
      { code: 'ML', name: 'ML Fundamentals', context: 'Data preprocessing & model training concepts' },
      { code: 'NP', name: 'NumPy', context: 'Numerical computing & array operations' },
      { code: 'PD', name: 'Pandas', context: 'Tabular data handling & preparation' },
      { code: 'TF', name: 'TensorFlow', context: 'Machine learning library coursework' },
      { code: 'OL', name: 'Ollama (Qwen2.5:3B)', context: 'Local LLM inference in JARVIS assistant', tag: 'Local AI' },
      { code: 'LC', name: 'LangChain', context: 'Python LLM workflow essentials (2026)' },
      { code: 'CC', name: 'Claude Code', context: 'Agentic development workflows (2026)' },
      { code: 'AG', name: 'Agentic AI', context: 'Covered during ServiceNow virtual internship' },
    ],
  },
  {
    id: 'web',
    label: 'Web Development',
    subtitle: 'Interfaces & frontend fundamentals',
    accent: '#38bdf8',
    threeColor: '#38bdf8',
    items: [
      { code: 'HT', name: 'HTML', context: 'Semantic markup & accessible structure' },
      { code: 'CS', name: 'CSS', context: 'Responsive layout, motion & visual design' },
      { code: 'BS', name: 'Bootstrap', context: 'Component & grid-based responsive styling' },
      { code: 'RC', name: 'React', context: 'Fundamentals — powering this portfolio' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    subtitle: 'Structured storage & relational design',
    accent: '#10b981',
    threeColor: '#10b981',
    items: [
      { code: 'MY', name: 'MySQL', context: 'Used in SmartCampusPlacement & Library System', tag: 'Relational' },
      { code: 'SQ', name: 'DBMS & SQL', context: 'Academic coursework & CRUD data modeling' },
    ],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    subtitle: 'Version control, IDEs & desktop UI',
    accent: '#f59e0b',
    threeColor: '#f59e0b',
    items: [
      { code: 'GT', name: 'Git', context: 'Source version control & branching' },
      { code: 'GH', name: 'GitHub', context: 'Project repositories & code collaboration' },
      { code: 'VS', name: 'VS Code', context: 'Primary code editor' },
      { code: 'SP', name: 'Spyder', context: 'Python & data science environment' },
      { code: 'P6', name: 'PySide6', context: 'Desktop UI framework explored for JARVIS' },
      { code: 'SN', name: 'ServiceNow Basics', context: 'Flows, Reports & ATF internship training' },
    ],
  },
  {
    id: 'fundamentals',
    label: 'CS Fundamentals',
    subtitle: 'Core engineering coursework',
    accent: '#fb7185',
    threeColor: '#fb7185',
    items: [
      { code: 'DS', name: 'Data Structures', context: 'Core undergraduate & diploma coursework' },
      { code: 'OO', name: 'OOP', context: 'Applied directly in Java projects' },
      { code: 'OS', name: 'Operating Systems', context: 'Processes, memory & system concepts' },
      { code: 'CN', name: 'Computer Networks', context: 'Core networking fundamentals' },
      { code: 'DB', name: 'DBMS', context: 'Relational modeling & normalization' },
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
      'Documented in my resume, this academic project combined sensors and IoT concepts to explore automated waste sorting for cleaner, more efficient waste management.',
    problem:
      'Manual waste sorting at the source is inconsistent, reducing efficiency in waste handling and recycling workflows.',
    solution:
      'An automated sensor-integrated IoT setup designed to detect waste characteristics and direct items into appropriate categories.',
    contribution:
      'Worked on integrating sensor and IoT concepts into a functional academic waste-segregation project.',
    stack: ['IoT Concepts', 'Sensors', 'Automation'],
    features: [
      'Automated waste category identification concept',
      'Integration of hardware sensors with IoT logic',
      'Designed to improve sorting efficiency',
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
    span: '2021 – 2022',
    tagline: 'Strong academic discipline at Geetha High School, Hyderabad — laying the base for computer science.',
    episodes: [
      {
        code: 'E01',
        title: 'Secondary School (10th)',
        period: '2021 – 2022',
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
    shortTitle: 'Diploma AI & ML',
    title: 'ENTERING AI & MACHINE LEARNING',
    span: '2022 – 2025',
    tagline: 'Three years at Samskruti College of Engineering & Technology building programming, ML, and IoT skills.',
    episodes: [
      {
        code: 'E01',
        title: 'Diploma in AI & ML',
        period: '2022 – 2025',
        summary: 'Graduated with an 8.96/10 CGPA from Samskruti College of Engineering & Technology, Ghatkesar.',
        tags: ['CGPA 8.96/10', 'AI & ML'],
        accent: '#e50914',
      },
      {
        code: 'E02',
        title: 'IoT Smart Waste Segregation',
        period: 'Academic Project',
        summary: 'Built an IoT-based smart waste segregation system integrating sensors to automate categorization.',
        tags: ['IoT', 'Sensors', 'Automation'],
        accent: '#a855f7',
      },
      {
        code: 'E03',
        title: 'Core Languages & CS',
        period: '2022 – 2025',
        summary: 'Built foundations across Python, Java, SQL, OOP, Data Structures, OS, and Computer Networks.',
        tags: ['Java', 'Python', 'MySQL', 'DSA'],
        accent: '#38bdf8',
      },
    ],
  },
  {
    id: 's3',
    number: 'SEASON 03',
    shortTitle: 'B.Tech & Builds',
    title: 'BUILDING REAL SOFTWARE',
    span: '2025 – Present',
    tagline: 'Advancing into B.Tech CSE (AI & ML) at CMR Institute of Technology while shipping GitHub projects.',
    episodes: [
      {
        code: 'E01',
        title: 'B.Tech CSE (AI & ML)',
        period: '2025 – 2028 (Expected)',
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
    shortTitle: 'Internships & AI',
    title: 'AGENTIC AI & CREDENTIALS',
    span: '2026',
    tagline: 'Hands-on virtual internship training and focused AI engineering certifications.',
    episodes: [
      {
        code: 'E01',
        title: 'ServiceNow Virtual Internship',
        period: 'July 2026',
        summary: 'Training via ServiceNow University, AICTE & SmartBridge: Flows, Reports, ATF, Agentic AI & CSA prep.',
        tags: ['ServiceNow', 'ATF', 'Agentic AI'],
        accent: '#10b981',
      },
      {
        code: 'E02',
        title: 'LLM & Agentic Credentials',
        period: '2026',
        summary: 'Completed LangChain Essentials (Python), Claude Code 101, Human-Agent Teams & Apply AI at Work.',
        tags: ['LangChain', 'Claude Code', 'OpenAI Academy'],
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
        summary: 'Deepening practical work in local-first AI agents, full-stack Java/React systems, and CS fundamentals.',
        tags: ['Local AI', 'React', 'System Design'],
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
