const mongoose = require('mongoose');
require('../config/env');
const connectDB = require('../config/db');
const User = require('../models/User');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Service = require('../models/Service');
const ContactInfo = require('../models/ContactInfo');

async function seed({ resetProjects = false } = {}) {
  await connectDB();

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@selexcode.dev';
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const adminFirstName = process.env.ADMIN_FIRST_NAME || process.env.ADMIN_NAME || 'Solomon';
  const adminLastName = process.env.ADMIN_LAST_NAME || 'Tareke';

  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      f_name: adminFirstName,
      l_name: adminLastName,
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
    });
    console.log(`Seeded admin user: ${adminEmail}`);
  } else if (!existingAdmin.f_name || !existingAdmin.l_name) {
    existingAdmin.f_name = existingAdmin.f_name || adminFirstName;
    existingAdmin.l_name = existingAdmin.l_name || adminLastName;
    await existingAdmin.save();
    console.log(`Updated admin user profile fields: ${adminEmail}`);
  }

  if (resetProjects) {
    await Project.deleteMany({});
    console.log('Cleared existing projects for re-seed');
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany([
      {
        title: 'EvangadiForum',
        slug: 'evangadiforum',
        summary:
          'An AI-powered full-stack developer Q&A platform featuring semantic search, similar-question matching, RAG document retrieval, answer summarization, and AI quality checks.',
        description:
          'EvangadiForum is an AI-powered full-stack community Q&A platform built to help developers ask clearer technical questions, uncover similar discussions semantically, retrieve grounded answers from RAG documents, and synthesize community threads cleanly.',
        category: 'Full-Stack Development',
        primaryCategory: 'Full-Stack Development',
        categories: ['Full-Stack Development', 'Web Development'],
        projectType: 'Original Application',
        status: 'Full-Stack AI Build',
        previewTheme: 'forum',
        techStack: ['React', 'Node.js', 'Express', 'MySQL', 'REST API'],
        features: [
          'User registration and JWT-based authentication flow',
          'Create, browse, and manage structured technical questions and threaded answers',
          'AI semantic search to find relevant discussions by intent rather than exact keywords',
          'AI similar-question detection to surface existing threads before posting duplicates',
          'RAG (Retrieval-Augmented Generation) document support for grounded, context-aware technical answers',
          'AI multi-answer summarization condensing multiple replies on a question into one clear takeaway',
          'Real-time AI quality & clarity check while drafting and posting questions or answers',
          'AI answer-fit verification checking how accurately a posted answer addresses the question',
          'Relational MySQL data modeling and responsive React UI with protected routes',
        ],
        featured: true,
        order: 1,
      },
      {
        title: 'AutoCoreGarage',
        slug: 'autocoregarage',
        summary:
          'A full-stack automotive garage and service management application built to coordinate customer records, vehicle intake, service orders, and workflow status.',
        description:
          'AutoCoreGarage organizes customers, vehicles, service requests, and repair status tracking behind a structured Express API.',
        category: 'Full-Stack Development',
        primaryCategory: 'Full-Stack Development',
        categories: ['Full-Stack Development', 'Web Development', 'Dashboard'],
        projectType: 'Original Application',
        status: 'Full-Stack Build',
        previewTheme: 'garage',
        techStack: ['React', 'Node.js', 'Express', 'MySQL', 'REST API'],
        featured: true,
        order: 2,
      },
      {
        title: 'ChatGPT AI Web App',
        slug: 'chatgpt-ai-web-app',
        summary:
          'An AI-powered conversational web application built to deliver prompt-based assistance through a clean chat interface and backend API integration.',
        description:
          'Connects a responsive React chat workspace to a Node.js and Express backend proxy for secure AI API requests.',
        category: 'Full-Stack Development',
        primaryCategory: 'Full-Stack Development',
        categories: ['Full-Stack Development', 'Web Development', 'UI/UX Design'],
        projectType: 'Original Application',
        status: 'Full-Stack AI Build',
        previewTheme: 'chatgpt',
        techStack: ['React', 'Node.js', 'Express', 'REST API', 'JSON'],
        featured: true,
        order: 3,
      },
      {
        title: 'Amazon E-commerce Build',
        slug: 'amazon-website-concept',
        summary:
          'An e-commerce application inspired by modern online retail workflows, featuring product discovery, shopping cart management, and backend checkout integration.',
        description:
          'Full-stack e-commerce storefront exploring catalog browsing, persistent cart state, and backend-supported order workflows.',
        category: 'E-commerce',
        primaryCategory: 'E-commerce / Full-Stack Development',
        categories: ['Full-Stack Development', 'Web Development', 'E-commerce'],
        projectType: 'Full-Stack / Concept Build',
        status: 'Full-Stack Build',
        previewTheme: 'amazon',
        techStack: ['React', 'Node.js', 'Express', 'REST API', 'CSS'],
        featured: false,
        order: 4,
      },
      {
        title: 'Netflix Streaming Build',
        slug: 'netflix-website-concept',
        summary:
          'An entertainment-platform build showcasing dynamic media discovery, responsive poster rows, and modern streaming-style interfaces.',
        description:
          'Dark-themed streaming interface practicing dynamic media API integration and responsive poster rows.',
        category: 'Web Development',
        primaryCategory: 'Frontend Development / Entertainment',
        categories: ['Web Development', 'UI/UX Design', 'Creative Design'],
        projectType: 'Concept / Media Build',
        status: 'Frontend Build',
        previewTheme: 'netflix',
        techStack: ['React', 'JavaScript', 'CSS', 'REST API', 'JSON'],
        featured: false,
        order: 5,
      },
      {
        title: 'Apple Website Concept',
        slug: 'apple-website-concept',
        summary:
          'A concept redesign focused on minimalist design, elegant typography, product presentation, and polished user interfaces.',
        description:
          'Visual design and front-end layout exercise focused on generous negative space and editorial product presentation.',
        category: 'UI/UX Design',
        primaryCategory: 'Web Design / UI Development',
        categories: ['Web Development', 'UI/UX Design', 'Creative Design'],
        projectType: 'Concept Redesign',
        status: 'UI Concept',
        previewTheme: 'apple',
        techStack: ['HTML', 'CSS', 'JavaScript', 'React'],
        featured: false,
        order: 6,
      },
      {
        title: 'Analytics Dashboard',
        slug: 'analytics-dashboard',
        summary:
          'A modern analytics dashboard concept focused on presenting information through organized layouts, visual metrics, and data-driven interfaces.',
        description:
          'Dark-mode operational dashboard interface designed to present KPI summaries, activity tables, and visual trend panels.',
        category: 'Dashboard',
        primaryCategory: 'Dashboard / Data Visualization',
        categories: ['Dashboard', 'Web Development', 'UI/UX Design'],
        projectType: 'Original Concept',
        status: 'UI & Data Concept',
        previewTheme: 'dashboard',
        techStack: ['React', 'JavaScript', 'Tailwind CSS', 'JSON', 'REST API'],
        featured: false,
        order: 7,
      },
    ]);
    console.log('Seeded initial projects');
  }

  if ((await Skill.countDocuments()) === 0) {
    await Skill.insertMany([
      { name: 'HTML', category: 'Frontend', level: 95, order: 1 },
      { name: 'CSS', category: 'Frontend', level: 92, order: 2 },
      { name: 'Bootstrap', category: 'Frontend', level: 88, order: 3 },
      { name: 'JavaScript', category: 'Frontend', level: 92, order: 4 },
      { name: 'React', category: 'Frontend', level: 92, order: 5 },
      { name: 'Next.js', category: 'Frontend', level: 88, order: 6 },
      { name: 'JSX', category: 'Frontend', level: 92, order: 7 },
      { name: 'jQuery', category: 'Frontend', level: 84, order: 8 },
      { name: 'JSON', category: 'Frontend', level: 94, order: 9 },
      { name: 'Node.js', category: 'Backend', level: 90, order: 10 },
      { name: 'Express', category: 'Backend', level: 90, order: 11 },
      { name: 'NestJS', category: 'Backend', level: 86, order: 12 },
      { name: 'REST API', category: 'Backend', level: 92, order: 13 },
      { name: 'API', category: 'Backend', level: 90, order: 14 },
      { name: 'PHP', category: 'Backend', level: 82, order: 15 },
      { name: 'Java', category: 'Backend', level: 80, order: 16 },
      { name: 'PostgreSQL', category: 'Database', level: 86, order: 17 },
      { name: 'MongoDB', category: 'Database', level: 88, order: 18 },
      { name: 'MySQL', category: 'Database', level: 86, order: 19 },
      { name: 'Git & GitHub', category: 'DevOps & Tools', level: 92, order: 20 },
      { name: 'Linux', category: 'DevOps & Tools', level: 86, order: 21 },
      { name: 'Docker', category: 'DevOps & Tools', level: 84, order: 22 },
      { name: 'CI/CD Pipelines', category: 'DevOps & Tools', level: 84, order: 23 },
      { name: 'GitHub Actions', category: 'DevOps & Tools', level: 85, order: 24 },
      { name: 'Cloud Deployment', category: 'DevOps & Tools', level: 84, order: 25 },
      { name: 'Server Management', category: 'DevOps & Tools', level: 84, order: 26 },
      { name: 'Nginx', category: 'DevOps & Tools', level: 82, order: 27 },
      { name: 'Environment Configuration', category: 'DevOps & Tools', level: 90, order: 28 },
      { name: 'Monitoring', category: 'DevOps & Tools', level: 82, order: 29 },
      { name: 'User Interface Design', category: 'UI/UX', level: 88, order: 30 },
      { name: 'User Experience Design', category: 'UI/UX', level: 86, order: 31 },
      { name: 'Responsive Layouts', category: 'UI/UX', level: 92, order: 32 },
      { name: 'Wireframing', category: 'UI/UX', level: 85, order: 33 },
      { name: 'Design Systems', category: 'UI/UX', level: 86, order: 34 },
    ]);
    console.log('Seeded initial skills');
  }

  if ((await Experience.countDocuments()) === 0) {
    await Experience.insertMany([
      {
        type: 'work',
        role: 'Full-Stack Software Engineer (Project-Based)',
        organization: 'SeleXcode',
        location: 'Remote · Worldwide',
        period: 'Present',
        description:
          'Building end-to-end full-stack web applications and responsive UIs from database modeling to API integration and deployment.',
        highlights: [
          'Built full-stack platforms including EvangadiForum, AutoCoreGarage, and AI-powered ChatGPT web integrations',
          'Engineered e-commerce and media web apps (Amazon & Netflix builds) with modular React and Node.js architectures',
        ],
        order: 1,
      },
      {
        type: 'education',
        role: 'AI-Powered Full-Stack Web App Development (6 Months)',
        organization: 'Evangadi Tech',
        location: 'Intensive Bootcamp',
        period: '6-Month Program',
        description:
          'Intensive hands-on engineering training covering frontend development, Node.js/Express REST APIs, relational/NoSQL databases, and AI-powered web workflows.',
        highlights: [
          'Completed end-to-end full-stack web application projects',
          'Earned verified Evangadi Certificate upon completion',
        ],
        order: 2,
      },
      {
        type: 'education',
        role: 'B.Sc. in Computer Science (3rd Year)',
        organization: 'University of Gondar',
        location: 'Gondar, Ethiopia',
        period: '3rd Year · In Progress',
        description:
          'Undergraduate Computer Science studies building strong foundations in algorithms, data structures, database systems, and software engineering.',
        highlights: [
          'Core CS theory paired with practical full-stack software development',
          'Database design, operating systems, and software architecture coursework',
        ],
        order: 3,
      },
      {
        type: 'certification',
        role: 'Evangadi Certificate — Full-Stack Web App Development',
        organization: 'Evangadi Tech',
        location: 'Verified Credential',
        period: 'Verified',
        description:
          'Verified completion credential for the 6-month AI-powered Full-Stack Web App Development program.',
        highlights: [
          'Validated practical proficiency across React, Node.js, REST APIs, and databases',
        ],
        imageUrl: '',
        credentialUrl: '',
        credentialId: '',
        order: 4,
      },
    ]);
    console.log('Seeded initial experience');
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany([
      {
        title: 'Web Development',
        description:
          'Responsive websites, frontend development, backend integration, and e-commerce applications.',
        overview:
          'From clean marketing sites to full-stack web applications, every build focuses on maintainable structure, responsive layouts, and dependable database-backed APIs.',
        idealFor: 'Businesses, founders, and creators launching custom websites or web apps.',
        icon: 'code',
        features: [
          'Responsive Websites & Landing Pages',
          'React & Next.js Frontend Architecture',
          'Node.js, Express & NestJS APIs',
          'E-commerce & Database Integration',
        ],
        featured: true,
        order: 1,
      },
      {
        title: 'UI/UX Design',
        description:
          'Modern interfaces, wireframes, prototypes, and user-centered digital experiences.',
        overview:
          'Designing intuitive digital interfaces where typography, hierarchy, and clear user flows make complex products straightforward to navigate.',
        idealFor: 'Web applications, product concepts, and redesigns needing visual clarity.',
        icon: 'palette',
        features: [
          'Wireframes & User Flow Planning',
          'Interactive Interface Prototypes',
          'Component & Design Systems',
          'Mobile-First & Accessible Layouts',
        ],
        featured: false,
        order: 2,
      },
      {
        title: 'Backend & API Engineering',
        description:
          'Scalable server-side logic, RESTful APIs, authentication, and AI or third-party integrations.',
        overview:
          'Architecting dependable backend services with clear validation, secure authentication, and structured endpoints that power web and mobile clients cleanly.',
        idealFor: 'Web applications, SaaS platforms, and businesses needing custom API backends.',
        icon: 'api',
        features: [
          'Node.js, Express & NestJS Services',
          'REST API Design & Documentation',
          'JWT Authentication & Role Guards',
          'AI & Third-Party API Integration',
        ],
        featured: false,
        order: 3,
      },
      {
        title: 'Database Architecture & Management',
        description:
          'Relational and NoSQL schema design, data relationships, query optimization, and data integrity.',
        overview:
          'Structuring application data for speed, clarity, and consistency across both relational SQL databases and flexible document stores.',
        idealFor: 'Data-driven apps, e-commerce platforms, and multi-entity management systems.',
        icon: 'database',
        features: [
          'PostgreSQL & MySQL Schema Design',
          'MongoDB Document Modeling',
          'Indexing & Query Optimization',
          'Reliable Seed & Migration Workflows',
        ],
        featured: false,
        order: 4,
      },
      {
        title: 'DevOps & Deployment',
        description:
          'Application deployment, server configuration, Docker, CI/CD workflows, and hosting setup.',
        overview:
          'Preparing applications for reliable production delivery using containerized builds, automated deployment pipelines, reverse proxies, and environment configuration.',
        idealFor: 'Teams and founders ready to take finished code smoothly into production.',
        icon: 'server',
        features: [
          'Docker Containerization',
          'CI/CD & GitHub Actions Workflows',
          'Linux & Nginx Server Configuration',
          'Environment Setup & Monitoring',
        ],
        featured: false,
        order: 5,
      },
    ]);
    console.log('Seeded initial services');
  }

  if ((await ContactInfo.countDocuments()) === 0) {
    await ContactInfo.insertMany([
      {
        type: 'email',
        label: 'Email',
        value: 'selexcodeinfo@gmail.com',
        href: 'mailto:selexcodeinfo@gmail.com',
        subtitle: 'Direct email for project inquiries and collaborations.',
        order: 1,
      },
      {
        type: 'phone',
        label: 'Phone',
        value: '0995903572',
        href: 'tel:0995903572',
        subtitle: 'Available for direct calls and quick inquiries.',
        order: 2,
      },
      {
        type: 'location',
        label: 'Location',
        value: 'Remote · Worldwide',
        href: '',
        subtitle: 'Open to remote collaboration across time zones.',
        order: 3,
      },
      {
        type: 'github',
        label: 'GitHub',
        value: '@SeleXcode2112',
        href: 'https://github.com/SeleXcode2112',
        subtitle: 'Explore repositories, full-stack codebases, and ongoing engineering builds.',
        order: 4,
      },
      {
        type: 'linkedin',
        label: 'LinkedIn',
        value: 'in/selexcode2112',
        href: 'https://www.linkedin.com/in/selexcode2112',
        subtitle: 'Connect professionally for software engineering roles and project collaborations.',
        order: 5,
      },
      {
        type: 'availability',
        label: 'Project Collaboration',
        value: 'Available for full-time & freelance projects',
        href: '',
        subtitle: 'Web apps, REST APIs, databases & DevOps.',
        order: 6,
      },
    ]);
    console.log('Seeded initial contact information');
  }

  await mongoose.disconnect();
  console.log('Seeding complete.');
}

if (require.main === module) {
  const resetProjects = process.argv.includes('--reset-projects');
  seed({ resetProjects }).catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
}

module.exports = seed;
