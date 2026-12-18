const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./authRoutes');
const projectRoutes = require('./projectRoutes');
const messageRoutes = require('./messageRoutes');
const resumeRoutes = require('./resumeRoutes');
const createResourceRouter = require('./createResourceRouter');

const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Service = require('../models/Service');
const Testimonial = require('../models/Testimonial');
const ContactInfo = require('../models/ContactInfo');

const router = express.Router();

router.get('/health', (_req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    success: dbReady,
    status: dbReady ? 'ok' : 'degraded',
    db: dbReady ? 'connected' : 'disconnected',
    service: 'selexcode-api',
  });
});

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/messages', messageRoutes);
router.use('/skills', createResourceRouter(Skill, 'Skill'));
router.use('/experience', createResourceRouter(Experience, 'Experience'));
router.use('/services', createResourceRouter(Service, 'Service'));
router.use('/testimonials', createResourceRouter(Testimonial, 'Testimonial'));
router.use('/contact-info', createResourceRouter(ContactInfo, 'Contact Info'));
router.use('/cv', resumeRoutes);

module.exports = router;
