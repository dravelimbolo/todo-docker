// Tests des règles du métier, sans Docker ni base : le service reçoit un dépôt en mémoire.
const test = require('node:test');
const assert = require('node:assert/strict');
const { TodoService } = require('../src/services/todoService');
const { InMemoryTodoRepository } = require('../src/models/inMemoryTodoRepository');
const { ValidationError, NotFoundError } = require('../src/errors');

function createService() {
  return new TodoService(new InMemoryTodoRepository());
}

test('créer une tâche nettoie le titre et la met à faire', async () => {
  const service = createService();
  const todo = await service.create('  Acheter du pain  ');
  assert.equal(todo.title, 'Acheter du pain');
  assert.equal(todo.done, false);
  assert.equal((await service.list()).length, 1);
});

test('un titre vide ou trop long est refusé', async () => {
  const service = createService();
  await assert.rejects(() => service.create('   '), ValidationError);
  await assert.rejects(() => service.create('a'.repeat(121)), ValidationError);
  assert.equal((await service.list()).length, 0);
});

test('basculer une tâche change son état, et seulement lui', async () => {
  const service = createService();
  const todo = await service.create('Lire le cours');
  const toggled = await service.toggle(todo.id);
  assert.equal(toggled.done, true);
  assert.equal(toggled.title, 'Lire le cours');
});

test('renommer garde l’état de la tâche', async () => {
  const service = createService();
  const todo = await service.create('Ancien titre');
  await service.toggle(todo.id);
  const renamed = await service.rename(String(todo.id), 'Nouveau titre');
  assert.equal(renamed.title, 'Nouveau titre');
  assert.equal(renamed.done, true);
});

test('supprimer retire la tâche', async () => {
  const service = createService();
  const todo = await service.create('À supprimer');
  await service.remove(todo.id);
  assert.equal((await service.list()).length, 0);
});

test('une tâche inconnue ou un id invalide donne NotFoundError', async () => {
  const service = createService();
  await assert.rejects(() => service.get(999), NotFoundError);
  await assert.rejects(() => service.get('abc'), NotFoundError);
  await assert.rejects(() => service.remove('1.5'), NotFoundError);
});
