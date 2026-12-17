const express = require('express');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const {
  listProjects,
  getProjectByIdOrSlug,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');

const router = express.Router();

router.get('/', listProjects);
router.get('/:id', getProjectByIdOrSlug);
router.post('/', protect, requireAdmin, createProject);
router.put('/:id', protect, requireAdmin, updateProject);
router.delete('/:id', protect, requireAdmin, deleteProject);

module.exports = router;
