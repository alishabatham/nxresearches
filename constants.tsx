
import { 
  Code, Cpu, Microscope, Briefcase, Users, Award, Search, Zap, Target, Handshake, 
  ShieldCheck, BrainCircuit, Stethoscope, Leaf, MonitorSmartphone, Database, 
  HeartHandshake, MessageSquare, Sparkles, Layers, Rocket, FileText, Github, 
  Terminal, Activity, BookOpen, GraduationCap, Landmark, HardDrive, ShieldAlert,
  Globe, Landmark as GovtIcon, TerminalSquare, Clock, Zap as IntensityIcon, Map,
  TrendingUp, BarChart3, Binary, Radio, Lightbulb, Compass, BarChart
} from 'lucide-react';
import { 
  ProgramCategory, JourneyStep, MentorshipLevel, CoreValue, 
  FAQItem, TeamMember, Artifact 
} from './types';

export const CORE_VALUES: CoreValue[] = [
  {
    icon: 'Search',
    title: 'Research Integrity',
    description: 'We maintain complete originality, ethical practices, and transparency in all learning activities.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Quality & Rigor',
    description: 'Every project follows strong methodology, validation, and depth of understanding.'
  },
  {
    icon: 'Target',
    title: 'Impact Orientation',
    description: 'We focus on work that has practical relevance and real-world usefulness.'
  },
  {
    icon: 'Handshake',
    title: 'Collaboration',
    description: 'Encouraging interdisciplinary learning and partnerships across students and mentors.'
  },
  {
    icon: 'Zap',
    title: 'Accountability',
    description: 'Defining clear learning goals, outcomes, and responsibilities for every program.'
  }
];

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  {
    id: 'programming',
    title: 'Programming & Coding',
    icon: 'Code',
    tagline: 'From foundational concepts to real-world implementation through hands-on mentorship.',
    items: [
      { 
        name: 'Complete Mastery', 
        description: 'C, C++, Python, Java, JS, TS, Go, Rust, SQL, Bash, R',
        tiers: [
          { label: '7-Day Fast Track', fee: '₹15,999', duration: 'High Intensity' },
          { label: '15-Day Accelerated', fee: '₹11,999', duration: 'Balanced' },
          { label: 'Mastery (30D)', fee: '₹8,999', duration: 'Deep Dive' }
        ]
      }
    ]
  },
  {
    id: 'advanced-tech',
    title: 'Advanced Tech Domains',
    icon: 'BrainCircuit',
    tagline: 'Deep skill programs in AI, Machine Learning, Deep Learning, CV, and Cloud.',
    items: [
      { 
        name: 'AI & Engineering', 
        description: 'ML, DL, CV, NLP, Cloud, DevOps, IoT, Blockchain',
        tiers: [
          { label: 'Fast Track (7D)', fee: '₹18,999', duration: 'High Intensity' },
          { label: 'Accelerated (15D)', fee: '₹14,999', duration: 'Balanced' },
          { label: 'Deep Skill (30D)', fee: '₹11,999', duration: 'Deep Dive' }
        ]
      }
    ]
  },
  {
    id: 'academic',
    title: 'Academic Support',
    icon: 'GraduationCap',
    tagline: 'Semester-wise support for M.Tech/B.Tech/Diploma core engineering subjects.',
    items: [
      { name: 'Single Subject Clarity', fee: '₹6,999', description: 'Concept clarity, Lab support, Exam strategy' },
      { name: 'Semester Support', fee: '₹17,999', description: 'Multiple subjects, Labs, Assignments, Doubt solving' }
    ]
  },
  {
    id: 'project-mentorship',
    title: 'Project Mentorship',
    icon: 'TerminalSquare',
    tagline: 'End-to-end development from ideation to deployment and documentation.',
    items: [
      { name: 'Mini Projects', fee: '₹8,999', description: 'Academic fundamentals & implementation' },
      { name: 'Major Projects', fee: '₹12,000 - ₹15,000', description: 'Architecture, Dataset, Report, PPT, Viva prep' },
      { name: 'Industry-Level', fee: '₹20,000 - ₹30,000', description: 'Real-world system, Advanced features, Deployment' }
    ]
  },
  {
    id: 'research-pub',
    title: 'Research & Publication',
    icon: 'Microscope',
    tagline: 'Selection, gap identification, paper writing (IEEE/Springer) and submission.',
    items: [
      { name: 'Research Starter', fee: '₹9,999', description: 'Topic selection, Gap analysis, Methodology' },
      { name: 'Research Builder', fee: '₹10,000', description: 'Dataset creation, Model development, Experiments' },
      { name: 'Research Publisher', fee: '₹15,000', description: 'Full writing, Plagiarism check, Revisions' }
    ]
  },
  {
    id: 'career',
    title: 'Career & Preparation',
    icon: 'Target',
    tagline: 'Technical interviews, Coding rounds, and Resume/Portfolio development.',
    items: [
      { name: 'Resume + Interview Pack', fee: '₹4,999', description: 'Technical questions, Mock sessions' },
      { name: 'Placement Track', fee: '₹12,999', description: 'Skill mapping, Coding prep, Career mentoring' }
    ]
  },
  {
    id: 'teaching',
    title: 'Teaching Mentorship',
    icon: 'Users',
    tagline: 'Mentorship strategies and academic authority building for future educators.',
    items: [
      { name: 'Teaching Methodology', fee: '₹7,999', description: 'Curriculum design & delivery strategies' },
      { name: 'Academic Authority', fee: '₹5,999', description: 'Building credibility and mentorship leadership' }
    ]
  },
  {
    id: 'internship',
    title: 'Research Internship',
    icon: 'Award',
    tagline: 'Live research project participation with mentor guidance and certification.',
    items: [
      { name: '1 Month Internship', fee: '₹600', description: 'Tasks, deliverables, and internship certificate' }
    ]
  }
];

export const RESEARCH_CYCLE = [
  { title: 'Identification', desc: 'Analyzing existing literature to find valid research gaps.', icon: 'Search' },
  { title: 'Methodology', desc: 'Designing the architecture of the solution and experiment.', icon: 'Compass' },
  { title: 'Implementation', desc: 'Coding and deploying the system node-by-node.', icon: 'Cpu' },
  { title: 'Validation', desc: 'Testing results against industry and academic benchmarks.', icon: 'BarChart' },
  { title: 'Publication', desc: 'Sovereign documentation for global peer review.', icon: 'FileText' }
];

export const WORKSHOP_TYPES = [
  { 
    title: 'Awareness Sessions', 
    fee: 'Free / ₹99', 
    desc: 'Introduction to technical roadmaps and career strategy.',
    themes: ['Roadmap Guidance', 'Career Q&A', 'Topic Overviews']
  },
  { 
    title: 'Skill Workshops', 
    fee: '₹499 - ₹999', 
    desc: 'Focussed, intensive hands-on mastery sessions.',
    themes: ['Coding Foundations', 'AI/ML Basics', 'Paper Writing']
  },
  { 
    title: 'Intensive Bootcamps', 
    fee: '₹2,999 - ₹9,999', 
    desc: 'Multi-day execution oriented industrial training.',
    themes: ['Deep Skill Mastery', 'System Deployment', 'Research Sprints']
  }
];

export const SESSION_DELIVERY = {
  free: [
    { title: 'Introductory Roadmaps', icon: 'Map' },
    { title: 'Topic Overview Classes', icon: 'BookOpen' },
    { title: 'Q&A Discussions', icon: 'MessageSquare' },
    { title: 'Community Interaction', icon: 'Users' }
  ],
  paid: [
    { title: 'Concept Deep Dives', icon: 'Zap' },
    { title: 'Practical Execution', icon: 'Cpu' },
    { title: 'Assignments & Feedback', icon: 'FileText' },
    { title: 'Continuous Improvement', icon: 'Activity' }
  ]
};

export const PRICING_LOGIC = [
  { icon: 'Clock', title: 'Program Duration', desc: 'Shorter durations require higher mentor focus and intensity.' },
  { icon: 'IntensityIcon', title: 'Depth of Mastery', desc: 'From foundational understanding to novel research improvements.' },
  { icon: 'Target', title: 'Personalization', desc: '1-to-1 dedicated ownership vs structured group environments.' }
];

export const IMPACT_METRICS = [
  { label: 'RESEARCH_NODES', value: '500+', icon: 'Globe' },
  { label: 'CITATIONS_INDEX', value: '1.2k', icon: 'BarChart3' },
  { label: 'SYSTEMS_DEPLOYED', value: '84', icon: 'Binary' },
  { label: 'GLOBAL_PARTNERS', value: '12', icon: 'Handshake' }
];

export const RESEARCH_DOMAINS = [
  'Artificial General Intelligence',
  'Quantum Computing Theory',
  'Sustainable Bio-Energy',
  'Sovereign Security Protocols',
  'Neuro-Linguistic Systems'
];

export const MENTORSHIP_LEVELS: MentorshipLevel[] = [
  {
    level: 1,
    title: 'Community Learning',
    target: 'Awareness & Exploration',
    price: 'Free Access',
    benefits: ['WhatsApp Community', 'Free Roadmaps', 'Topic Overview Classes', 'Career Support']
  },
  {
    level: 2,
    title: 'Structured Subscription',
    target: 'Active Learners',
    price: '₹999/mo',
    benefits: ['One Selected Domain', 'Weekly Mentorship', 'Personalized Roadmap', 'Doubt-solving Support']
  },
  {
    level: 3,
    title: 'Mentorship Plus',
    target: 'Advanced Growth',
    price: '₹4,999 - ₹7,999/mo',
    benefits: ['Multiple Domains', 'Customized Plan', 'Project Execution', 'Progress Accountability']
  },
  {
    level: 4,
    title: 'Personal 1-to-1',
    target: 'Premium Mastery',
    price: '₹15,000+/mo',
    benefits: ['Dedicated Personal Mentor', 'High-frequency Sessions', 'End-to-end Ownership', 'Career Execution']
  }
];

export const PROJECT_MASTERY_PLANS = [
  {
    category: 'B.TECH PROJECTS',
    plans: [
      { title: '5-Day Prototype Sprint', price: '₹15,000', features: ['Idea Finalization', 'Basic Working Model', 'Code Explanation'] },
      { title: '15-Day Complete Build', price: '₹12,000', features: ['Full Project', 'Dataset + Testing', 'Report + PPT', 'Viva Prep'] },
      { title: '30-Day Industry Style', price: '₹9,000', features: ['Advanced Features', 'Optimization', 'Deployment', 'GitHub Portfolio'] }
    ]
  },
  {
    category: 'M.TECH PROJECTS',
    plans: [
      { title: '5-Day Fast Research Prototype', price: '₹30,000', features: ['Research Problem', 'Model Workflow', 'Initial Results'] },
      { title: '15-Day Full System Build', price: '₹22,000', features: ['Advanced Model', 'Dataset Engineering', 'Result Analysis', 'Report + PPT'] },
      { title: '30-Day Research Level', price: '₹18,000', features: ['Novel Improvement', 'Paper-ready Results', 'Optimization', 'Viva Mastery'] }
    ]
  }
];

export const GROWTH_PHASES = [
  { phase: 1, title: 'Skill Development', desc: 'Individual mentorship and foundational technical units.' },
  { phase: 2, title: 'Community Building', desc: 'Establishing robust student research communities.' },
  { phase: 3, title: 'Outcome Realization', desc: 'Delivering validated project and research artifacts.' },
  { phase: 4, title: 'Applied Research', desc: 'Collaborating with private institutions for industrial R&D.' },
  { phase: 5, title: 'Funded Initiatives', desc: 'Executing grant-based research for public missions.' },
  { phase: 6, title: 'NX University', desc: 'Evolving into a full-scale research-driven university.' }
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: 1,
    title: 'Confusion to Clarity',
    description: 'Transforming unanswered questions into structured research and practical solutions.',
    points: ['Goal Assessment', 'Skill Roadmap', 'Gap Analysis']
  },
  {
    number: 2,
    title: 'Bridge the Gap',
    description: 'Bringing research closer to real-world challenges instead of academic boundaries.',
    points: ['Problem Identification', 'Industry Alignment', 'Personal Sync']
  },
  {
    number: 3,
    title: 'Mentorship Guided',
    description: 'No pre-recorded videos. Every learner moves from beginner level to mastery via live syncs.',
    points: ['Live Sessions', 'Direct Feedback', 'Tool Proficiency']
  },
  {
    number: 4,
    title: 'Learning by Building',
    description: 'Every concept you learn is immediately applied to real projects.',
    points: ['Hands-on Implementation', 'System Design', 'Code Walkthroughs']
  },
  {
    number: 5,
    title: 'Evidence-Based Action',
    description: 'Focusing on research integrity and validated experimental results.',
    points: ['Dataset Handling', 'Model Validation', 'Methodology Design']
  },
  {
    number: 6,
    title: 'Real World Impact',
    description: 'Knowledge contributing to growth, innovation, and societal progress.',
    points: ['Sovereign Results', 'Portfolio Building', 'Publication Guidance']
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    q: "How does the mentorship protocol function?",
    a: "Our mentorship is direct and synchronous. Unlike traditional coaching, we don't use pre-recorded lectures. Every learner receives personalized live guidance, implementation reviews, and continuous feedback loops."
  },
  {
    q: "What makes NX Research different?",
    a: "We focus on real mastery, not just certificates. You don't just get a finished project—you understand every line of code, every research decision, and every architectural choice."
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Division Lead Node-01",
    role: "Core // Technical Vanguard",
    bio: "Pioneer in sovereign technical development and interdisciplinary learning strategies."
  },
  {
    name: "Architect Node-02",
    role: "Systems // Industrial Scale",
    bio: "Specialist in building robust industrial-grade systems and technical mentorship."
  },
  {
    name: "Director Node-03",
    role: "Research // Institutional Impact",
    bio: "Leading evidence-based decision making across academic and societal sectors."
  }
];

export const ARTIFACTS: Artifact[] = [
  {
    title: "AI Engineering System",
    type: "SOURCE CODE",
    tags: ["ML", "DL", "CORE"],
    icon: "Cpu",
    complexity: "Mastery",
    status: "Active"
  },
  {
    title: "Research Methodology",
    type: "WHITEPAPER",
    tags: ["METHOD", "ETHICS"],
    icon: "FileText",
    complexity: "Rigor",
    status: "Verified"
  },
  {
    title: "Project Repository",
    type: "SOURCE CODE",
    tags: ["FULLSTACK", "SYSTEMS"],
    icon: "Code",
    complexity: "Functional",
    status: "Stable"
  }
];

export const ICON_MAP: Record<string, any> = {
  Search, Code, Cpu, Microscope, Briefcase, Users, Award, ShieldCheck, Target, Handshake, Zap,
  BrainCircuit, Stethoscope, Leaf, MonitorSmartphone, Database, HeartHandshake, MessageSquare,
  Sparkles, Layers, Rocket, BookOpen, GraduationCap, Landmark, FileText, Github, Terminal, Activity,
  Globe, GovtIcon, TerminalSquare, Clock, IntensityIcon, Map, TrendingUp, BarChart3, Binary, Radio,
  Lightbulb, Compass, BarChart
};
