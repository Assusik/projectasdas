import test from 'node:test'
import assert from 'node:assert/strict'
import { toKopecks, totals } from '../src/money.js'

test('Рубли и копейки', () => {
  assert.equal(toKopecks('59,90'), 5990)
  assert.equal(toKopecks('0.01'), 1)
  assert.equal(toKopecks('0'), 0)
})

test('Проверка ввода', () => {
  for (const input of ['', 'текст', '-5', '10.001']) {
    assert.equal(toKopecks(input), null)
  }
})

test('Суммы по списку учитывают количество и статус', () => {
  const items = [
    { price: 5990, quantity: 2, bought: true },
    { price: 3000, quantity: 3, bought: false }
  ]
  assert.deepEqual(totals(items), { total: 20980, spent: 11980, pending: 9000 })
  assert.deepEqual(totals([]), { total: 0, spent: 0, pending: 0 })
})
