const express = require('express');
const { protect } = require('../middleware/authMiddleware');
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
router.post('/', protect, createProject);
router.put('/:id', protect, updateProject);
router.delete('/:id', protect, deleteProject);

module.exports = router;
