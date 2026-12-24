import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Fighter } from '@/api/types'

export const SQUAD_SIZE = 6

export interface SquadMember {
  fighter: Fighter
  nickname: string
  powerLevel: number
}

export const useSquadStore = defineStore('squad', () => {
  const members = ref<SquadMember[]>([])

  return { members }
})
