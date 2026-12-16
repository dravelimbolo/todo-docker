// Tous les réglages au même endroit, lus dans les variables d'environnement.
const config = {
  port: Number(process.env.PORT ?? 3000),
  db: {
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    database: process.env.DB_NAME ?? 'todo',
    user: process.env.DB_USER ?? 'todo',
    password: process.env.DB_PASSWORD ?? 'todo_secret',
  },
};

module.exports = config;
