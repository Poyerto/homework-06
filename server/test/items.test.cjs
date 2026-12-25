const test = require('node:test');
const assert = require('node:assert/strict');
const { ItemsService } = require('../dist/items/items.service.js');

test('Пустое название и неизвестный тип не меняют журнал', () => {
  const service = new ItemsService();
  for (const title of ['', ' ', '   ', null, 123, 'A'.repeat(65)]) {
    assert.throws(() => service.create(title), { status: 400 });
  }
  assert.throws(() => service.create('SW-1', 'Модем'), { status: 400 });
  assert.deepEqual(service.list(), []);
});

test('Дубль с другим регистром и типом не занимает ID', () => {
  const service = new ItemsService();
  const first = service.create(' CSW-01 ');
  assert.equal(first.title, 'CSW-01');
  assert.throws(() => service.create(' csw-01 ', 'Маршрутизатор'), { status: 409 });
  assert.deepEqual(service.list(), [first]);
  const next = service.create('BR-01', 'Маршрутизатор');
  assert.equal(next.id, 2);
  assert.deepEqual(service.list(), [next, first]);
});
