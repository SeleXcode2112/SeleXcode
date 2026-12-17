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
      { name: 'React', category: 'Frontend', level: 92, order: 1 },
      { name: 'Tailwind CSS', category: 'Frontend', level: 90, order: 2 },
      { name: 'Node.js & Express', category: 'Backend', level: 88, order: 3 },
      { name: 'MongoDB & Mongoose', category: 'Database', level: 85, order: 4 },
      { name: 'Git & Docker', category: 'DevOps & Tools', level: 80, order: 5 },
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
