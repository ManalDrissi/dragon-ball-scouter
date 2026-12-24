import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Fighter } from '@/api/types'
import { isValidNickname, isValidPowerLevel, maxPowerLevel } from '@/utils/validate'

export const SQUAD_SIZE = 6
const STORAGE_KEY = 'squad'

export interface SquadMember {
  fighter: Fighter
  nickname: string
  powerLevel: number
}

function loadMembers(): SquadMember[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

export const useSquadStore = defineStore('squad', () => {
  const members = ref<SquadMember[]>(loadMembers())

  watch(members, (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)), {
    deep: true,
  })

  function has(id: number) {
    return members.value.some((member) => member.fighter.id === id)
  }

  function add(member: SquadMember) {
    if (members.value.length >= SQUAD_SIZE || has(member.fighter.id)) return false
    if (!isValidNickname(member.nickname)) return false
    if (!isValidPowerLevel(member.powerLevel, maxPowerLevel(member.fighter.maxKi))) return false

    members.value.push({ ...member, nickname: member.nickname.trim() })
    return true
  }

  function remove(id: number) {
    members.value = members.value.filter((member) => member.fighter.id !== id)
  }

  return { members, has, add, remove }
})
