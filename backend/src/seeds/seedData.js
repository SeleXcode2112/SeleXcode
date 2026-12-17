const mongoose = require('mongoose');
require('../config/env');
const connectDB = require('../config/db');
const User = require('../models/User');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Service = require('../models/Service');

async function seed() {
  await connectDB();

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@selexcode.dev';
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const adminName = process.env.ADMIN_NAME || 'SeleXcode Admin';

  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({ name: adminName, email: adminEmail, password: adminPassword });
    console.log(`Seeded admin user: ${adminEmail}`);
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany([
      {
        title: 'SeleXcode Commerce',
        slug: 'selexcode-commerce',
        summary: 'Full-stack e-commerce platform with Stripe checkout and real-time inventory.',
        description:
          'Built with React, Express, and MongoDB featuring role-based admin controls, cart persistence, and webhook-driven order tracking.',
        category: 'Full-Stack',
        techStack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
        featured: true,
        order: 1,
      },
      {
        title: 'DevPulse Analytics',
        slug: 'devpulse-analytics',
        summary: 'Interactive developer telemetry dashboard for API latency and deployment health.',
        description:
          'Responsive analytics workspace visualizing time-series metrics, alerting thresholds, and repository activity.',
        category: 'Frontend',
        techStack: ['React', 'Vite', 'Tailwind CSS', 'REST APIs'],
        featured: true,
        order: 2,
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
        icon: 'code',
        features: ['Responsive Websites', 'React & Next.js', 'Node.js & REST APIs'],
        order: 1,
      },
      {
        title: 'UI/UX Design',
        description:
          'Modern interfaces, wireframes, prototypes, and user-centered digital experiences.',
        icon: 'palette',
        features: ['Wireframes', 'Prototypes', 'Design Systems'],
        order: 2,
      },
      {
        title: 'Backend & API Engineering',
        description:
          'Scalable server-side logic, RESTful APIs, authentication, and AI or third-party integrations.',
        icon: 'api',
        features: ['Node.js, Express & NestJS', 'REST APIs', 'JWT Authentication'],
        order: 3,
      },
      {
        title: 'Database Architecture & Management',
        description:
          'Relational and NoSQL schema design, data relationships, query optimization, and data integrity.',
        icon: 'database',
        features: ['PostgreSQL & MySQL', 'MongoDB', 'Query Optimization'],
        order: 4,
      },
      {
        title: 'DevOps & Deployment',
        description:
          'Application deployment, server configuration, Docker, CI/CD workflows, and hosting setup.',
        icon: 'server',
        features: ['Docker', 'CI/CD Workflows', 'Nginx & Hosting'],
        order: 5,
      },
    ]);
    console.log('Seeded initial services');
  }

  await mongoose.disconnect();
  console.log('Seeding complete.');
}

if (require.main === module) {
  seed().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
}

module.exports = seed;
