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

function publicReadCache(req, res, next) {
  if (req.method === 'GET' && !req.headers.authorization) {
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  }
  next();
}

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
router.use('/projects', publicReadCache, projectRoutes);
router.use('/messages', messageRoutes);
router.use('/skills', publicReadCache, createResourceRouter(Skill, 'Skill'));
router.use('/experience', publicReadCache, createResourceRouter(Experience, 'Experience'));
router.use('/services', publicReadCache, createResourceRouter(Service, 'Service'));
router.use('/testimonials', publicReadCache, createResourceRouter(Testimonial, 'Testimonial'));
router.use('/contact-info', publicReadCache, createResourceRouter(ContactInfo, 'Contact Info'));
router.use('/cv', resumeRoutes);

module.exports = router;
