import { subdomains, env } from '../env'

export const EXPERIENCE = [
  {
    role: 'Full Stack Python Developer',
    company: 'Citi',
    period: 'May 2025 – Present',
    location: 'Mumbai, India',
    bullets: [
      'Architected enterprise GenAI Model Development Document Automation platform with Google Vertex AI & Gemini 2.0 Flash.',
      'Built production RAG across 100+ regulatory documents using FAISS (768-dim embeddings) + real-time Streamlit UI, cutting MDD effort by 85% (40+ hrs → <6 hrs).',
      'Delivered Django + React + REST model-governance platform for CCAR, credit-card, and loan-rate models, shrinking turnaround from 2 weeks to 2 days.',
      'Built Python + Apache Airflow ETL pipelines cutting manual errors by 95% and speeding onboarding by 80% with 99.9% uptime.',
    ],
  },
  {
    role: 'Software Development Engineer',
    company: 'MSCI (Wissen Technology)',
    period: 'June 2022 – April 2025',
    location: 'Mumbai, India',
    bullets: [
      'Migrated 37 TB of financial data from Oracle to Google BigQuery with 99.9% accuracy, 85% faster queries, and 27% cost reduction.',
      'Shipped a Flask full-stack platform and optimized frontend/backend code to reduce page load times by 40%.',
      'Delivered Spring Boot REST APIs for downstream services.',
      'Awarded Rockstar Rookie Award at Wissen Technology for high-impact delivery.',
    ],
  },
] as const

export const PROJECTS = [
  {
    name: subdomains[0].name,
    desc: subdomains[0].desc,
    stack: 'TypeScript · React · Milvus · LangChain',
    tags: ['TypeScript', 'React', 'Milvus', 'LangChain'],
    url: subdomains[0].url,
  },
  {
    name: subdomains[1].name,
    desc: subdomains[1].desc,
    stack: 'Python · FastAPI · React · Grafana',
    tags: ['Python', 'FastAPI', 'React', 'Grafana'],
    url: subdomains[1].url,
  },
  {
    name: subdomains[2].name,
    desc: subdomains[2].desc,
    stack: 'TypeScript · React Flow · WebSocket · PostgreSQL',
    tags: ['TypeScript', 'React Flow', 'WebSocket', 'PostgreSQL'],
    url: subdomains[2].url,
  },
  {
    name: subdomains[3].name,
    desc: subdomains[3].desc,
    stack: 'Python · FastAPI · React · SQLite',
    tags: ['Python', 'FastAPI', 'React', 'SQLite'],
    url: subdomains[3].url,
  },
] as const

export const SKILLS = {
  'AI / ML': ['RAG', 'Vertex AI', 'Gemini', 'FAISS', 'LangChain', 'LLM Eval'],
  'Backend': ['Python', 'Django', 'FastAPI', 'Flask', 'PostgreSQL', 'Apache Airflow'],
  'Frontend': ['React', 'TypeScript', 'JavaScript', 'Streamlit', 'Tailwind'],
  'Data / Infra': ['BigQuery', 'Oracle', 'Spring Boot', 'Docker', 'Kubernetes', 'MLOps'],
} as const

export const EDUCATION = [
  {
    title: 'B.Tech Computer Engineering',
    subtitle: 'K. J. Somaiya College of Engineering, Mumbai',
    detail: 'Graduated May 2022 with GPA 9.355 (Aug 2018 – May 2022). Strong foundations in DSA, Distributed Systems, Databases & Deep Learning.',
  },
  {
    title: 'Rockstar Rookie Award',
    subtitle: 'Wissen Technology',
    detail: 'Recognized for high-impact delivery during tenure at MSCI. Awarded for exceptional performance in cloud data migration and full-stack optimization projects.',
  },
] as const

export const SOCIAL = {
  github: env.VITE_GITHUB_URL,
  linkedin: env.VITE_LINKEDIN_URL,
  leetcode: env.VITE_LEETCODE_URL,
  twitter: env.VITE_TWITTER_URL,
  email: env.VITE_EMAIL,
  phone: env.VITE_PHONE,
  resume: env.VITE_RESUME_URL,
} as const

export const PALETTE_ACTIONS = [
  { id: 'experience', label: 'Experience', section: 'experience', meta: 'Jump to section' },
  { id: 'projects', label: 'Hosted Subdomains', section: 'projects', meta: 'Jump to section' },
  { id: 'skills', label: 'Tech Stack', section: 'skills', meta: 'Jump to section' },
  { id: 'education', label: 'Education & Recognition', section: 'education', meta: 'Jump to section' },
  { id: 'contact', label: 'Contact', section: 'contact', meta: 'Jump to section' },
  ...PROJECTS.map((project) => ({ id: project.name, label: project.name, url: project.url, meta: project.url })),
  { id: 'resume', label: 'View Resume', url: SOCIAL.resume, meta: 'Open resume' },
  { id: 'github', label: 'GitHub', url: SOCIAL.github, meta: 'Open profile' },
  { id: 'linkedin', label: 'LinkedIn', url: SOCIAL.linkedin, meta: 'Open profile' },
] as const
