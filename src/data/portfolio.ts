// All resume content lives here. Components only render it.

export const about = {
  name: 'Harshavardhan Bala',
  location: 'Dallas, TX',
  role: 'Computer Science at UT Dallas',
  heroImage: '/images/hero.jpg', // optional; the slot hides itself if the file is missing
  email: 'harshabala025@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harsha-bala/',
  github: 'https://github.com/harshabala25',
  summary:
    'UT Dallas CS student building full-stack applications and autonomous systems with Python, C++, Java, and TypeScript.',
  interests:
    'Away from the keyboard, I follow Formula 1 and soccer, spend time in the gym, and love cars.',

   connect: "Let's Connect",

}

// A bullet is plain text, or text with one link inside it.
export type Bullet = string | { before: string; linkText: string; href: string; after: string }

export interface Job {
  title: string
  org: string
  dates: string
  location: string
  logo: string // square logo in public/images
  tech: string[]
  bullets: Bullet[]
}

// Newest first
export const experience: Job[] = [
  {
    title: 'Full-Stack Software Engineering Intern & Team Lead',
    org: 'The Samaritan Inn',
    dates: 'Aug 2026 – Present',
    location: 'McKinney, TX',
    logo: '/images/samaritan-inn.png',
    tech: ['React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Salesforce CRM', 'RBAC'],
    bullets: [
      'Lead a 4-developer team building a full-stack portal for 70+ shelter staff and caseworkers with React, Prisma, and PostgreSQL, backed by a normalized schema.',
      'Integrated Salesforce CRM to sync scheduling and form submissions automatically.',
      'Built appointment-routing workflows with role-based access control (RBAC) to isolate client records.',
    ],
  },
  {
    title: 'Telemetry & Autonomy Software Engineer',
    org: 'Dallas Formula Racing',
    dates: 'Oct 2025 – Present',
    location: 'Richardson, TX',
    logo: '/images/dallas-formula-racing.png',
    tech: ['ROS 2', 'C++', 'Python', 'Apache Kafka', 'Apache NiFi', 'CAN bus', 'SQL'],
    bullets: [
      'Built and validated a ROS 2 follow-the-gap controller in simulation and on a physical 1/10-scale F1TENTH racecar.',
      'Engineered an Apache Kafka and NiFi telemetry pipeline decoding raw CAN frames into SQL time-series sensor metrics.',
    ],
  },
  {
    title: 'Undergraduate Research Assistant, O-RAN & 5G Networks',
    org: 'UT Dallas',
    dates: 'Jun 2026 – Jul 2026',
    location: 'Richardson, TX',
    logo: '/images/utd.png',
    tech: ['Open5GS', 'ocudu', 'srsRAN', 'Ubuntu', 'Linux', '5G/O-RAN'],
    bullets: [
      'Compiled Open5GS from source on Ubuntu to stand up a 5G core testbed and integrated the ocudu O-RAN stack over legacy srsRAN nodes, benchmarking throughput and latency against 3GPP/O-RAN standards.',
    ],
  },
  {
    title: 'NLP Research Intern',
    org: 'UT Dallas',
    dates: 'May 2024 – Jun 2024',
    location: 'Richardson, TX',
    logo: '/images/acl.png',
    tech: ['Multimodal NLP', 'Dataset Curation', 'Evaluation Benchmarks'],
    bullets: [
      {
        before: 'Co-authored ',
        linkText: 'MemeQA (ACL 2025)',
        href: 'https://aclanthology.org/2025.acl-long.927/',
        after: ', a multimodal meme comprehension dataset.',
      },
      'Annotated political memes across 7 cognitive dimensions to establish evaluation benchmarks.',
    ],
  },
]

export interface Project {
  name: string
  tagline: string
  dates: string
  live: string
  repo: string
  image?: string // logo or screenshot in public/images; without one, the card shows the project name
  tech: string[]
  bullets: string[]
}

export const projects: Project[] = [
  {
    name: 'CoFlow',
    tagline: 'AI Collaborative Workspace',
    dates: 'Sep 2026 · HackRice',
    live: 'https://try-coflow.us',
    repo: 'https://github.com/WoodyPython/hackrice-multiplayer-agents',
    image: '/images/coflow.png',
    tech: ['React', 'TypeScript', 'Node.js', 'Supabase', 'Yjs', 'Gemini API'],
    bullets: [
      'Built a multiplayer editor with Monaco and Yjs CRDTs achieving sub-50ms real-time sync.',
      'Integrated a Gemini orchestrator that splits tasks, runs scoped agents, and isolates outputs in Git branches for human approval.',
    ],
  },
  {
    name: 'Havel',
    tagline: 'DFW Rent Price Predictor',
    dates: 'Jul 2026 – Aug 2026',
    live: 'https://havel-sigma.vercel.app/',
    repo: 'https://github.com/harshabala25/Havel',    tech: ['Python', 'FastAPI', 'React', 'scikit-learn', 'XGBoost'],
    bullets: [
      'Evaluated three regression models on HUD USER data; XGBoost hit R² 0.88 and $190 MAE versus R² 0.64 for Random Forest.',
      'Deployed an async FastAPI backend delivering sub-100ms inference to a React frontend.',
    ],
  },
  {
    name: 'Zuro Automotive',
    tagline: 'P2P Vehicle Marketplace',
    dates: 'May 2026 – Jun 2026',
    live: 'https://zuroautomotive.com',
    repo: 'https://github.com/harshabala25/Zuro-Automotive',
    image: '/images/zuro-automotive.png',
    tech: ['React', 'Vite', 'Supabase', 'PostgreSQL'],
    bullets: [
      'Independently architected an 8+ table PostgreSQL schema secured with Row-Level Security.',
      'Added Supabase Storage multi-image uploads and real-time 17-character VIN decoding via the NHTSA API.',
    ],
  },
  {
    name: 'NavRisk',
    tagline: 'Flight Delay Risk Platform',
    dates: 'May 2026',
    live: 'https://navrisk.vercel.app/',
    repo: 'https://github.com/ArpitKhavate/AA-Data-challenge-model',
    image: '/images/navrisk.png',
    tech: ['Python', 'XGBoost', 'React', 'FastAPI'],
    bullets: [
      'Won 1st place in the EPPS–American Airlines GROW 26.2 Challenge, projecting $1.8M in annual DFW savings.',
      'Recalculates gate and runway delay risk live using NOAA METAR weather feeds.',
    ],
  },
]

export const skills: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['Python', 'Java', 'C++', 'TypeScript', 'JavaScript', 'SQL'] },
  {
    label: 'Frameworks',
    items: [
      'FastAPI', 'React', 'Next.js', 'Node.js', 'Remix', 'React Router', 'REST APIs', 'HTTP',
      'State Management', 'Responsive Design', 'Vitest', 'React Testing Library',
    ],
  },
  {
    label: 'AI/ML & Data',
    items: ['scikit-learn', 'XGBoost', 'pandas', 'NumPy', 'Gemini API', 'ML Pipelines', 'ChatGPT', 'Claude'],
  },
  { label: 'Systems', items: ['ROS 2', 'CAN bus', 'Embedded Systems'] },
  {
    label: 'Databases & Infrastructure',
    items: [
      'PostgreSQL', 'Supabase', 'Prisma', 'Firebase', 'Apache Kafka', 'Apache NiFi', 'Docker',
      'Linux', 'Git', 'CI/CD',
    ],
  },
  {
    label: 'CS Fundamentals',
    items: [
      'Data Structures', 'Object-Oriented Design', 'Software Design', 'Component-Based Design',
      'Probability', 'Statistics', 'Code Review', 'Unit Testing',
    ],
  },
]

export const education = {
  school: 'The University of Texas at Dallas',
  degree: 'B.S. in Computer Science',
  graduation: 'Expected May 2028',
}
