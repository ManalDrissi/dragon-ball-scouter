import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getFighters } from '@/api/client'
import type { Fighter } from '@/api/types'

export const useFightersStore = defineStore('fighters', () => {
  const fighters = ref<Fighter[]>([])
  const loading = ref(false)
  const failed = ref(false)

  async function load() {
    if (loading.value || fighters.value.length > 0) return

    loading.value = true
    failed.value = false
    try {
      fighters.value = await getFighters()
    } catch {
      failed.value = true
    } finally {
      loading.value = false
    }
  }

  return { fighters, loading, failed, load }
})
