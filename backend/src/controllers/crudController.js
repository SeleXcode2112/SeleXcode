const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Build standard CRUD handlers for ordered portfolio resources.
 */
function createCrudController(Model, resourceName) {
  const list = asyncHandler(async (_req, res) => {
    const items = await Model.find().sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: items });
  });

  const getById = asyncHandler(async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) {
      throw new ApiError(404, `${resourceName} not found`);
    }
    res.json({ success: true, data: item });
  });

  const create = asyncHandler(async (req, res) => {
    const item = await Model.create(req.body);
    res.status(201).json({ success: true, data: item });
  });

  const update = asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      throw new ApiError(404, `${resourceName} not found`);
    }
    res.json({ success: true, data: item });
  });

  const remove = asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) {
      throw new ApiError(404, `${resourceName} not found`);
    }
    res.json({ success: true, message: `${resourceName} deleted` });
  });

  return { list, getById, create, update, remove };
}

module.exports = createCrudController;
