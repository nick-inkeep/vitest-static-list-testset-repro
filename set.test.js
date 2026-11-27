import { expect, test } from 'vitest'

test('real test', () => {
  const testSet = new Set(['a'])
  const f = 'a'
  expect(testSet.has(f)).toBe(true)
})
