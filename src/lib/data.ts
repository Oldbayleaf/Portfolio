export interface Project {
  index: string
  title: string
  subtitle: string
  summary: string
  stack: string[]
  accent: string
  status: 'Live' | 'In Progress' | 'Research'
  github: string | null
  live: string | null
}

export const projects: Project[] = [
  {
    index: '01',
    title: 'Deepfake & Misinformation Verification Engine',
    subtitle: 'AI Verification · Deepfake Detection & Fact-Checking',
    summary:
      'Full-stack verification platform pairing a ViT-S/384 Vision Transformer deepfake detector (10-frame video and image scoring) with a LangGraph fact-checking agent that returns citation-backed verdicts from parallel web searches. Live agent logs stream to a React/TypeScript UI over Server-Sent Events, run histories persist in PostgreSQL, and automated LLM fallback keeps the service resilient.',
    stack: ['Python', 'FastAPI', 'LangGraph', 'PyTorch', 'React', 'TypeScript', 'PostgreSQL'],
    accent: '#6366f1',
    status: 'Live',
    github: null,
    live: null,
  },
  {
    index: '02',
    title: 'Freelance Marketplace Platform',
    subtitle: 'Two-Sided Marketplace · Figma to Production',
    summary:
      'Designed and built a two-sided marketplace connecting student freelancers with real-world businesses — taking the product from Figma wireframes to a working React interface. Implemented end-to-end operational workflows — payment processing, calendar synchronisation and automated appointment scheduling — as REST APIs on a Django/FastAPI backend.',
    stack: ['React', 'Django', 'FastAPI', 'PostgreSQL', 'Figma'],
    accent: '#10b981',
    status: 'Live',
    github: 'https://github.com/Oldbayleaf/BitNBuild-25_TeamLumos',
    live: null,
  },
  {
    index: '03',
    title: 'AcadValidator',
    subtitle: 'AI Institutional Analytics · UGC & AICTE',
    summary:
      'AI-driven analytics platform that mines historical data from higher-education institutions to support UGC and AICTE approval decisions — predicting institutional performance and flagging data-sufficiency gaps, visualised in a government-style dashboard for decision-makers.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Python'],
    accent: '#818cf8',
    status: 'Live',
    github: 'https://github.com/paragbml/AcadValidator',
    live: null,
  },
  {
    index: '04',
    title: 'Meditrack',
    subtitle: 'Full-Stack Health Platform',
    summary:
      'Responsive health-tracking platform for vitals logging, appointment scheduling and prescription management — a PostgreSQL schema and FastAPI backend serving a dynamic React dashboard.',
    stack: ['React', 'Django', 'FastAPI', 'PostgreSQL'],
    accent: '#34d399',
    status: 'In Progress',
    github: null,
    live: null,
  },
]

export interface Milestone {
  period: string
  title: string
  org: string
  body: string
  tags: string[]
  icon: 'megaphone' | 'code' | 'graduation' | 'users' | 'award'
  link?: { label: string; href: string }
}

export const milestones: Milestone[] = [
  {
    period: 'Nov 2026 — Present',
    title: 'AI Prompt Engineering Intern',
    org: 'InAmigos Foundation · Mumbai',
    body: 'Contribute to basic development tasks, troubleshoot technical challenges and support the resolution of website-related issues. Explore web development technologies and AI-powered tools for practical use, and help upgrade the foundation website’s design, functionality, loading speed and overall performance.',
    tags: ['AI Tools', 'Web Development', 'Performance'],
    icon: 'code',
  },
  {
    period: 'Jul 2025 — Present',
    title: 'Public Relations Head',
    org: 'ACM Student Chapter · CRCE, Bandra West, Mumbai',
    body: 'Drove public relations for 3 technical events and hackathons, leading a creative team and running targeted social media campaigns that grew student participation. Secured corporate sponsorships by managing relationships with external partners and aligning sponsor deliverables with event teams.',
    tags: ['Leadership', 'Sponsorships', 'Campaign Strategy'],
    icon: 'megaphone',
  },
  {
    period: '2025 — 2026',
    title: 'Certifications & Coursework',
    org: 'NPTEL (IIT Kanpur) · UNESCO MGIEP',
    body: 'Data Structures and Algorithms Design, Data Analytics with Python and Database Management Systems through NPTEL — plus Social-Emotional Education: Knowledge to Practice (SEEK) with UNESCO MGIEP.',
    tags: ['DSA', 'Data Analytics', 'DBMS', 'UNESCO SEEK'],
    icon: 'award',
    link: {
      label: 'Verify DSA certificate',
      href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS81S46370215410205182',
    },
  },
  {
    period: 'Jun 2024 — Oct 2024',
    title: 'Head of Events Department',
    org: 'JYF · Thane West',
    body: 'Led a 35-member volunteer team over three months to plan and execute a charity event at St. John the Baptist Church, Thane — owning scheduling, volunteer allocation and on-ground execution to keep delivery on time.',
    tags: ['Leadership', 'Event Operations', 'Community'],
    icon: 'users',
  },
  {
    period: '2024 — 2028',
    title: 'B.Tech — Computer Science & Engineering',
    org: 'Fr. Conceicao Rodrigues College of Engineering · Bandra West, Mumbai',
    body: 'Computer Science and Engineering (Minor: Sustainability) — CGPA 8.2/10. Earlier: HSC (PCM + Computer Science) at SIES College, Sion, Mumbai (2022–2024) and SSC at St. John the Baptist High School, Thane West (2022).',
    tags: ['CSE', 'Sustainability Minor', 'CGPA 8.2/10'],
    icon: 'graduation',
  },
]

export interface DomainCard {
  id: string
  title: string
  eyebrow: string
  items: string[]
  span: string
  accent: string
}

export const domains: DomainCard[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Engineering',
    eyebrow: '01 / Product Systems',
    items: [
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'FastAPI',
      'Django',
      'PostgreSQL',
      'Supabase',
      'Firebase',
    ],
    span: 'md:col-span-4 md:row-span-2',
    accent: '#6366f1',
  },
  {
    id: 'ai',
    title: 'Languages & Applied AI',
    eyebrow: '02 / Intelligence Layer',
    items: [
      'Python',
      'C',
      'Java',
      'SQL',
      'PyTorch',
      'LangGraph',
      'LLM Integration',
      'Agentic Workflows',
      'REST APIs',
      'Server-Sent Events',
    ],
    span: 'md:col-span-5 md:row-span-2',
    accent: '#10b981',
  },
  {
    id: 'tools',
    title: 'Tools, Platforms & Leadership',
    eyebrow: '03 / Platform & People',
    items: ['Git & GitHub', 'VS Code', 'Google AI Studio', 'Public Relations — ACM', 'Events Head — JYF'],
    span: 'md:col-span-3 md:row-span-2',
    accent: '#818cf8',
  },
]

export const stats = [
  { value: '4', label: 'Featured Projects' },
  { value: '4', label: 'Certifications Earned' },
  { value: '8.2', label: 'CGPA · B.Tech CSE' },
  { value: '35', label: 'Volunteer Team Led' },
]

export const navLinks: { id: string; label: string }[] = [
  { id: 'index', label: 'Index' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'work', label: 'Work' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Oldbayleaf' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/morven-lobo-aa9354378' },
  { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/15morvenlobo' },
]
