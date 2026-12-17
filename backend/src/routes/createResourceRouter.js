const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const createCrudController = require('../controllers/crudController');

/**
 * Create a standard public-read / admin-write Express router for a Mongoose model.
 */
function createResourceRouter(Model, resourceName) {
  const router = express.Router();
  const controller = createCrudController(Model, resourceName);

  router.get('/', controller.list);
  router.get('/:id', controller.getById);
  router.post('/', protect, controller.create);
  router.put('/:id', protect, controller.update);
  router.delete('/:id', protect, controller.remove);

  return router;
}

module.exports = createResourceRouter;
