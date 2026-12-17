export const fallbackProjects = [
  {
    _id: 'sample-1',
    title: 'SeleXcode Commerce',
    slug: 'selexcode-commerce',
    summary: 'Full-stack e-commerce platform with checkout and real-time inventory.',
    category: 'Full-Stack',
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    featured: true,
  },
];

export const fallbackSkills = [
  // Frontend
  { _id: 'sk-1', name: 'HTML', category: 'Frontend', level: 95, order: 1 },
  { _id: 'sk-2', name: 'CSS', category: 'Frontend', level: 92, order: 2 },
  { _id: 'sk-3', name: 'Bootstrap', category: 'Frontend', level: 88, order: 3 },
  { _id: 'sk-4', name: 'JavaScript', category: 'Frontend', level: 92, order: 4 },
  { _id: 'sk-5', name: 'React', category: 'Frontend', level: 92, order: 5 },
  { _id: 'sk-6', name: 'Next.js', category: 'Frontend', level: 88, order: 6 },
  { _id: 'sk-7', name: 'JSX', category: 'Frontend', level: 92, order: 7 },
  { _id: 'sk-8', name: 'jQuery', category: 'Frontend', level: 84, order: 8 },
  { _id: 'sk-9', name: 'JSON', category: 'Frontend', level: 94, order: 9 },

  // Backend
  { _id: 'sk-10', name: 'Node.js', category: 'Backend', level: 90, order: 10 },
  { _id: 'sk-11', name: 'Express', category: 'Backend', level: 90, order: 11 },
  { _id: 'sk-12', name: 'NestJS', category: 'Backend', level: 86, order: 12 },
  { _id: 'sk-13', name: 'REST API', category: 'Backend', level: 92, order: 13 },
  { _id: 'sk-14', name: 'API', category: 'Backend', level: 90, order: 14 },
  { _id: 'sk-15', name: 'PHP', category: 'Backend', level: 82, order: 15 },
  { _id: 'sk-16', name: 'Java', category: 'Backend', level: 80, order: 16 },

  // Database
  { _id: 'sk-17', name: 'PostgreSQL', category: 'Database', level: 86, order: 17 },
  { _id: 'sk-18', name: 'MongoDB', category: 'Database', level: 88, order: 18 },
  { _id: 'sk-19', name: 'MySQL', category: 'Database', level: 86, order: 19 },

  // DevOps & Tools
  { _id: 'sk-20', name: 'Git & GitHub', category: 'DevOps & Tools', level: 92, order: 20 },
  { _id: 'sk-21', name: 'Linux', category: 'DevOps & Tools', level: 86, order: 21 },
  { _id: 'sk-22', name: 'Docker', category: 'DevOps & Tools', level: 84, order: 22 },
  { _id: 'sk-23', name: 'CI/CD Pipelines', category: 'DevOps & Tools', level: 84, order: 23 },
  { _id: 'sk-24', name: 'GitHub Actions', category: 'DevOps & Tools', level: 85, order: 24 },
  { _id: 'sk-25', name: 'Cloud Deployment', category: 'DevOps & Tools', level: 84, order: 25 },
  { _id: 'sk-26', name: 'Server Management', category: 'DevOps & Tools', level: 84, order: 26 },
  { _id: 'sk-27', name: 'Nginx', category: 'DevOps & Tools', level: 82, order: 27 },
  { _id: 'sk-28', name: 'Environment Configuration', category: 'DevOps & Tools', level: 90, order: 28 },
  { _id: 'sk-29', name: 'Monitoring', category: 'DevOps & Tools', level: 82, order: 29 },
];

export const fallbackExperience = [
  {
    _id: 'exp-work-1',
    type: 'work',
    role: 'Full-Stack Software Engineer (Project-Based)',
    organization: 'SeleXcode',
    location: 'Remote · Worldwide',
    period: 'Present',
    description:
      'Building end-to-end full-stack web applications and responsive UIs from database modeling to REST API integration and cloud deployment.',
    highlights: [
      'Engineered full-stack apps including EvangadiForum, AutoCoreGarage, and ChatGPT AI web integrations',
      'Built responsive e-commerce and media web applications (Amazon & Netflix builds)',
      'Applied Docker, Linux, Nginx, and GitHub Actions workflows for clean delivery',
    ],
    order: 1,
  },
  {
    _id: 'exp-edu-1',
    type: 'education',
    role: 'AI-Powered Full-Stack Web App Development (6 Months)',
    organization: 'Evangadi Tech',
    location: 'Intensive Bootcamp',
    period: '6-Month Program',
    description:
      'Completed an intensive 6-month full-stack program focused on modern React interfaces, Node.js & Express APIs, database integration, and AI-assisted development.',
    highlights: [
      'Shipped real full-stack capstone builds including Q&A community and e-commerce platforms',
      'Awarded verified Evangadi Certificate upon successful completion',
    ],
    order: 2,
  },
  {
    _id: 'exp-edu-2',
    type: 'education',
    role: 'B.Sc. in Computer Science (3rd Year)',
    organization: 'University of Gondar',
    location: 'Gondar, Ethiopia',
    period: '3rd Year · In Progress',
    description:
      'Pursuing an undergraduate degree in Computer Science, strengthening core problem-solving, software design, and systems fundamentals.',
    highlights: [
      'Coursework in data structures, algorithms, relational databases, and software engineering',
      'Applying academic computer science fundamentals directly to production web builds',
    ],
    order: 3,
  },
  {
    _id: 'exp-cert-1',
    type: 'certification',
    role: 'Evangadi Certificate — AI-Powered Full-Stack Web App Development',
    organization: 'Evangadi Tech',
    location: 'Verified Credential',
    period: 'Verified',
    description:
      'Verified certificate recognizing 6 months of practical training and full-stack project delivery across frontend, backend, and database systems.',
    highlights: [
      'Verified full-stack training covering React, Node.js, Express, REST APIs, and databases',
    ],
    imageUrl: '',
    credentialUrl: '',
    credentialId: '',
    order: 4,
  },
];

export const fallbackServices = [
  {
    _id: 'web-development',
    title: 'Web Development',
    description:
      'Responsive websites, frontend development, backend integration, and e-commerce applications.',
    icon: 'code',
    features: ['Responsive Websites', 'React & Next.js', 'Node.js & REST APIs'],
  },
  {
    _id: 'ui-ux-design',
    title: 'UI/UX Design',
    description:
      'Modern interfaces, wireframes, prototypes, and user-centered digital experiences.',
    icon: 'palette',
    features: ['Wireframes', 'Prototypes', 'Design Systems'],
  },
  {
    _id: 'backend-api-engineering',
    title: 'Backend & API Engineering',
    description:
      'Scalable server-side logic, RESTful APIs, authentication, and AI or third-party integrations.',
    icon: 'api',
    features: ['Node.js, Express & NestJS', 'REST APIs', 'JWT Authentication'],
  },
  {
    _id: 'database-architecture',
    title: 'Database Architecture & Management',
    description:
      'Relational and NoSQL schema design, data relationships, query optimization, and data integrity.',
    icon: 'database',
    features: ['PostgreSQL & MySQL', 'MongoDB', 'Query Optimization'],
  },
  {
    _id: 'devops-deployment',
    title: 'DevOps & Deployment',
    description:
      'Application deployment, server configuration, Docker, CI/CD workflows, and hosting setup.',
    icon: 'server',
    features: ['Docker', 'CI/CD Workflows', 'Nginx & Hosting'],
  },
];

export const fallbackTestimonials = [];
