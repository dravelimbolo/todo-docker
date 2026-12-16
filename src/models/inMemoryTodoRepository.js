// Le même contrat que PostgresTodoRepository, mais en mémoire : sert aux tests, sans base de données.

class InMemoryTodoRepository {
  constructor() {
    this.todos = [];
    this.nextId = 1;
  }

  async findAll() {
    return this.todos.map((todo) => ({ ...todo }));
  }

  async findById(id) {
    const todo = this.todos.find((item) => item.id === id);
    return todo ? { ...todo } : null;
  }

  async create({ title }) {
    const todo = { id: this.nextId, title, done: false, createdAt: new Date() };
    this.nextId += 1;
    this.todos.push(todo);
    return { ...todo };
  }

  async update(id, { title, done }) {
    const todo = this.todos.find((item) => item.id === id);
    if (!todo) {
      return null;
    }
    todo.title = title;
    todo.done = done;
    return { ...todo };
  }

  async remove(id) {
    const before = this.todos.length;
    this.todos = this.todos.filter((item) => item.id !== id);
    return this.todos.length < before;
  }
}

module.exports = { InMemoryTodoRepository };
