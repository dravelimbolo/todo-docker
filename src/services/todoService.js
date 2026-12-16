// Service : les règles du métier. Il ne connaît ni HTTP, ni SQL.
const { ValidationError, NotFoundError } = require('../errors');

const TITLE_MAX = 120;

// La seule règle de validation du titre, utilisée à la création et à la modification.
function cleanTitle(title) {
  const cleaned = String(title ?? '').trim();
  if (cleaned === '') {
    throw new ValidationError('Le titre est obligatoire.');
  }
  if (cleaned.length > TITLE_MAX) {
    throw new ValidationError(`Le titre fait ${TITLE_MAX} caractères au maximum.`);
  }
  return cleaned;
}

// "12" devient 12 ; "abc" ou "1.5" ne désignent aucune tâche.
function parseId(id) {
  const number = Number(id);
  if (!Number.isInteger(number) || number < 1) {
    throw new NotFoundError('Cette tâche est introuvable.');
  }
  return number;
}

class TodoService {
  // Le service reçoit son dépôt : il marche avec PostgreSQL comme avec la mémoire.
  constructor(repository) {
    this.repository = repository;
  }

  list() {
    return this.repository.findAll();
  }

  async get(id) {
    const todo = await this.repository.findById(parseId(id));
    if (!todo) {
      throw new NotFoundError('Cette tâche est introuvable.');
    }
    return todo;
  }

  async create(title) {
    return this.repository.create({ title: cleanTitle(title) });
  }

  async rename(id, title) {
    const todo = await this.get(id);
    return this.repository.update(todo.id, { title: cleanTitle(title), done: todo.done });
  }

  async toggle(id) {
    const todo = await this.get(id);
    return this.repository.update(todo.id, { title: todo.title, done: !todo.done });
  }

  async remove(id) {
    const todo = await this.get(id);
    await this.repository.remove(todo.id);
  }
}

module.exports = { TodoService, TITLE_MAX };
