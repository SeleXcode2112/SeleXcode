const express = require('express');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const createCrudController = require('../controllers/crudController');

/**
 * Create a standard public-read / admin-write Express router for a Mongoose model.
 */
function createResourceRouter(Model, resourceName) {
  const router = express.Router();
  const controller = createCrudController(Model, resourceName);

  router.get('/', controller.list);
  router.get('/:id', controller.getById);
  router.post('/', protect, requireAdmin, controller.create);
  router.put('/:id', protect, requireAdmin, controller.update);
  router.delete('/:id', protect, requireAdmin, controller.remove);

  return router;
}

module.exports = createResourceRouter;
