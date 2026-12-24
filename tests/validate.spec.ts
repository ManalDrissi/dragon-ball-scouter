import { expect, test } from 'vitest'
import { isValidNickname, isValidPowerLevel, maxPowerLevel } from '@/utils/validate'

test('a nickname needs 2 to 20 characters, not counting spaces around it', () => {
  expect(isValidNickname('Go')).toBe(true)
  expect(isValidNickname('a'.repeat(20))).toBe(true)
  expect(isValidNickname(' G ')).toBe(false)
  expect(isValidNickname('a'.repeat(21))).toBe(false)
})

test('a power level is a whole number from 1 to the maximum', () => {
  expect(isValidPowerLevel(1, 1500)).toBe(true)
  expect(isValidPowerLevel(1500, 1500)).toBe(true)
  expect(isValidPowerLevel(0, 1500)).toBe(false)
  expect(isValidPowerLevel(1501, 1500)).toBe(false)
  expect(isValidPowerLevel(1.5, 1500)).toBe(false)
  expect(isValidPowerLevel('', 1500)).toBe(false)
})

test('the maximum is the max ki of the fighter', () => {
  expect(maxPowerLevel('1.500 ')).toBe(1500)
  expect(maxPowerLevel('160,000,000')).toBe(160_000_000)
})

test('the maximum is 999,999,999 when the max ki is huge, zero or unknown', () => {
  expect(maxPowerLevel('90 Septillion')).toBe(999_999_999)
  expect(maxPowerLevel('19.84 Septillion')).toBe(999_999_999)
  expect(maxPowerLevel('5.000.000.000')).toBe(999_999_999)
  expect(maxPowerLevel('0')).toBe(999_999_999)
  expect(maxPowerLevel('unknown')).toBe(999_999_999)
})
