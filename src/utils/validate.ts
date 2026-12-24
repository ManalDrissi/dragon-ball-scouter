// Keeps the number short enough for the squad card.
export const HIGHEST_POWER_LEVEL = 999_999_999

export function isValidNickname(nickname: string) {
  const length = nickname.trim().length
  return length >= 2 && length <= 20
}

// The API writes max ki as "25.000", "160,000,000", "90 Septillion", "0" or "unknown".
// Only the plain numbers can be used as a limit.
export function maxPowerLevel(maxKi: string) {
  const digits = maxKi.replace(/[.,\s]/g, '')
  if (!/^\d+$/.test(digits) || Number(digits) === 0) return HIGHEST_POWER_LEVEL
  return Math.min(Number(digits), HIGHEST_POWER_LEVEL)
}

export function isValidPowerLevel(powerLevel: unknown, max: number) {
  return Number.isInteger(powerLevel) && Number(powerLevel) >= 1 && Number(powerLevel) <= max
}
