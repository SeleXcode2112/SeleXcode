const mongoose = require('mongoose');
require('../config/env');
const connectDB = require('../config/db');
const User = require('../models/User');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Service = require('../models/Service');
const Testimonial = require('../models/Testimonial');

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
        role: 'Full-Stack Software Engineer',
        organization: 'SeleXcode Studio',
        location: 'Remote',
        period: '2024 – Present',
        description: 'Designing and shipping responsive web applications and REST APIs for clients.',
        highlights: ['Built MERN applications end-to-end', 'Designed accessible Tailwind UIs'],
        order: 1,
      },
      {
        type: 'education',
        role: 'Full-Stack Web Development',
        organization: 'Evangadi Tech',
        location: 'Online',
        period: '2023 – 2024',
        description: 'Intensive full-stack engineering training covering React, Node.js, and databases.',
        highlights: ['Capstone full-stack builds', 'Team agile workflows'],
        order: 2,
      },
    ]);
    console.log('Seeded initial experience');
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany([
      {
        title: 'Full-Stack Web Applications',
        description: 'End-to-end architecture from responsive React interfaces to scalable Node APIs.',
        icon: 'layers',
        features: ['REST API Design', 'MongoDB Modeling', 'JWT Authentication'],
        order: 1,
      },
      {
        title: 'Frontend & UI Engineering',
        description: 'Fast, accessible, mobile-first interfaces crafted with React and Tailwind CSS.',
        icon: 'layout',
        features: ['Design Systems', 'Performance Optimization', 'Responsive Layouts'],
        order: 2,
      },
    ]);
    console.log('Seeded initial services');
  }

  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.insertMany([
      {
        author: 'Daniel Bekele',
        role: 'Product Lead',
        company: 'Horizon Digital',
        quote:
          'SeleXcode delivered our web platform ahead of schedule with clean code and thoughtful UX details.',
        order: 1,
      },
    ]);
    console.log('Seeded initial testimonials');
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
