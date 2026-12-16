// Fabrique l'application Express. Elle reçoit son service : on peut la tester sans base de données.
const path = require('node:path');
const express = require('express');
const { createTodoController } = require('./controllers/todoController');
const { createDesignSystemController } = require('./controllers/designSystemController');
const { createTodoRouter } = require('./routes/todoRoutes');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

function createApp({ todoService }) {
  const app = express();

  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, 'views'));

  // Lit les champs des formulaires (req.body) et sert les fichiers de public/.
  app.use(express.urlencoded({ extended: false }));
  app.use(express.static(path.join(__dirname, 'public')));

  app.get('/', (req, res) => res.redirect('/todos'));
  app.get('/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/todos', createTodoRouter(createTodoController(todoService)));
  app.get('/design-system', createDesignSystemController().index);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
