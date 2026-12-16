// Tests du découpage en pages.
const test = require('node:test');
const assert = require('node:assert/strict');
const { paginate } = require('../src/services/pagination');

const twelve = Array.from({ length: 12 }, (_, index) => index + 1);

test('la première page contient les premiers éléments', () => {
  const result = paginate(twelve, 1, 5);
  assert.deepEqual(result.items, [1, 2, 3, 4, 5]);
  assert.equal(result.pageCount, 3);
  assert.equal(result.from, 1);
  assert.equal(result.to, 5);
  assert.equal(result.total, 12);
});

test('la dernière page peut être incomplète', () => {
  const result = paginate(twelve, 3, 5);
  assert.deepEqual(result.items, [11, 12]);
  assert.equal(result.from, 11);
  assert.equal(result.to, 12);
});

test('une page invalide donne la première, une page trop grande la dernière', () => {
  assert.equal(paginate(twelve, 'abc', 5).page, 1);
  assert.equal(paginate(twelve, 0, 5).page, 1);
  assert.equal(paginate(twelve, undefined, 5).page, 1);
  assert.equal(paginate(twelve, 99, 5).page, 3);
});

test('une liste vide donne une seule page vide', () => {
  const result = paginate([], 1, 5);
  assert.deepEqual(result.items, []);
  assert.equal(result.pageCount, 1);
  assert.equal(result.from, 0);
  assert.equal(result.to, 0);
});
