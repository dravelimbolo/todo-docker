// Point d'entrée : le seul endroit qui assemble les pièces (base, modèle, service, application).
const config = require('./config');
const { createPool } = require('./db/pool');
const { PostgresTodoRepository } = require('./models/postgresTodoRepository');
const { TodoService } = require('./services/todoService');
const { createApp } = require('./app');

const pool = createPool(config.db);
const todoService = new TodoService(new PostgresTodoRepository(pool));
const app = createApp({ todoService });

const server = app.listen(config.port, () => {
  console.log(`Application prête sur le port ${config.port}`);
});

// "docker stop" envoie SIGTERM : on ferme proprement le serveur puis la base.
function shutdown() {
  server.close(() => {
    pool.end().then(() => process.exit(0));
  });
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
