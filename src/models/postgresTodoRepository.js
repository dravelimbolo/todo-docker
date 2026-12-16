// Modèle : le seul fichier qui parle SQL. Il lit et écrit les tâches dans PostgreSQL.

// Une ligne de la table devient un objet JavaScript propre.
function toTodo(row) {
  return {
    id: row.id,
    title: row.title,
    done: row.done,
    createdAt: row.created_at,
  };
}

class PostgresTodoRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async findAll() {
    const result = await this.pool.query('SELECT * FROM todo ORDER BY done, created_at DESC, id DESC');
    return result.rows.map(toTodo);
  }

  async findById(id) {
    const result = await this.pool.query('SELECT * FROM todo WHERE id = $1', [id]);
    return result.rows[0] ? toTodo(result.rows[0]) : null;
  }

  async create({ title }) {
    const result = await this.pool.query('INSERT INTO todo (title) VALUES ($1) RETURNING *', [title]);
    return toTodo(result.rows[0]);
  }

  async update(id, { title, done }) {
    const result = await this.pool.query(
      'UPDATE todo SET title = $2, done = $3 WHERE id = $1 RETURNING *',
      [id, title, done],
    );
    return result.rows[0] ? toTodo(result.rows[0]) : null;
  }

  async remove(id) {
    const result = await this.pool.query('DELETE FROM todo WHERE id = $1', [id]);
    return result.rowCount > 0;
  }
}

module.exports = { PostgresTodoRepository };
