const mongoose = require('mongoose');
const Project = require('../models/Project');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const createCrudController = require('./crudController');

const baseCrud = createCrudController(Project, 'Project');

const listProjects = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category && req.query.category !== 'All') {
    filter.category = req.query.category;
  }
  if (req.query.featured === 'true') {
    filter.featured = true;
  }

  const projection = req.query.includeMobile === 'true' ? '' : '-mobileImageUrl';
  const projects = await Project.find(filter)
    .select(projection)
    .sort({ order: 1, createdAt: -1 })
    .lean();
  res.json({ success: true, data: projects });
});

const getProjectByIdOrSlug = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const query = mongoose.isValidObjectId(id) ? { _id: id } : { slug: id.toLowerCase() };
  const project = await Project.findOne(query).lean();
  if (!project) {
    throw new ApiError(404, 'Project not found');
  }
  res.json({ success: true, data: project });
});

module.exports = {
  listProjects,
  getProjectByIdOrSlug,
  createProject: baseCrud.create,
  updateProject: baseCrud.update,
  deleteProject: baseCrud.remove,
};
