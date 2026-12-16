const { Pool } = require('pg');

// Un "pool" garde quelques connexions ouvertes et les prête à chaque requête.
function createPool(dbConfig) {
  return new Pool(dbConfig);
}

module.exports = { createPool };
