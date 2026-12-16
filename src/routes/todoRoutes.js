// Routes : quelle adresse appelle quelle action du contrôleur.
const express = require('express');
const { asyncHandler } = require('../middlewares/asyncHandler');

function createTodoRouter(controller) {
  const router = express.Router();

  router.get('/', asyncHandler(controller.index));
  router.post('/', asyncHandler(controller.create));
  router.get('/:id/edit', asyncHandler(controller.edit));
  router.post('/:id', asyncHandler(controller.update));
  router.post('/:id/toggle', asyncHandler(controller.toggle));
  router.post('/:id/delete', asyncHandler(controller.remove));

  return router;
}

module.exports = { createTodoRouter };
