import { beforeEach, expect, test, vi } from 'vitest'
import { nextTick } from 'vue'
import { createPinia, setActivePinia } from 'pinia'
import type { Fighter } from '@/api/types'
import { useSquadStore } from '@/stores/squad'

function member(id: number) {
  const fighter = { id, name: `Fighter ${id}`, maxKi: '1.500' } as Fighter
  return { fighter, nickname: 'Kakarot', powerLevel: 100 }
}

beforeEach(() => {
  const saved = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
  })
  setActivePinia(createPinia())
})

test('refuses a seventh fighter', () => {
  const squad = useSquadStore()
  for (let id = 1; id <= 6; id++) expect(squad.add(member(id))).toBe(true)

  expect(squad.add(member(7))).toBe(false)
  expect(squad.members).toHaveLength(6)
})

test('refuses the same fighter twice', () => {
  const squad = useSquadStore()
  squad.add(member(1))

  expect(squad.add(member(1))).toBe(false)
  expect(squad.members).toHaveLength(1)
})

test('refuses an invalid nickname or power level', () => {
  const squad = useSquadStore()

  expect(squad.add({ ...member(1), nickname: ' ' })).toBe(false)
  expect(squad.add({ ...member(1), powerLevel: 1501 })).toBe(false)
  expect(squad.members).toHaveLength(0)
})

test('a removed fighter can be added again', () => {
  const squad = useSquadStore()
  squad.add(member(1))
  squad.remove(1)

  expect(squad.members).toHaveLength(0)
  expect(squad.add(member(1))).toBe(true)
})

test('the squad is still there after a reload', async () => {
  useSquadStore().add(member(1))
  await nextTick()

  setActivePinia(createPinia())
  expect(useSquadStore().members).toEqual([member(1)])
})

test('starts empty when the saved squad cannot be read', () => {
  localStorage.setItem('squad', 'not json')
  expect(useSquadStore().members).toEqual([])
})
