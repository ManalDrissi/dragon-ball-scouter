<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { getFighter } from '@/api/client'
import type { Fighter } from '@/api/types'
import en from '@/i18n/en'
import fr from '@/i18n/fr'

const props = defineProps<{ fighterId?: number; lang?: string }>()
const emit = defineEmits<{ selected: [fighter: Fighter] }>()

const fighter = ref<Fighter | null>(null)
const loading = ref(false)
const failed = ref(false)
let controller: AbortController | undefined

const texts = computed(() => (props.lang === 'fr' ? fr : en))
const race = computed(() => {
  const races: Record<string, string> = texts.value.races
  return fighter.value && (races[fighter.value.race] ?? fighter.value.race)
})

async function load() {
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller

  fighter.value = null
  failed.value = false
  loading.value = true
  try {
    fighter.value = props.fighterId ? await getFighter(props.fighterId, signal) : null
  } catch {
    if (!signal.aborted) failed.value = true
  } finally {
    if (!signal.aborted) loading.value = false
  }
}

watch(() => props.fighterId, load, { immediate: true })
</script>

<template>
  <p v-if="loading" class="message">{{ texts.detail.loading }}</p>
  <p v-else-if="failed" class="message" role="alert">{{ texts.detail.error }}</p>
  <p v-else-if="!fighter" class="message">{{ texts.detail.notFound }}</p>
  <button v-else type="button" @click="emit('selected', fighter)">
    <span class="ki">
      <span aria-hidden="true">🔥</span>
      {{ texts.fighters.ki }}
      {{ fighter.ki === 'unknown' ? texts.fighters.unknown : fighter.ki }}
    </span>
    <span class="image"><img :src="fighter.image" alt="" /></span>
    <strong>{{ fighter.name }}</strong>
    <span>{{ race }}</span>
  </button>
</template>

<style>
/* px and not rem, because rem depends on the site that shows the card */
:host {
  display: inline-block;
  width: 200px;
  font: 14px/1.5 system-ui, sans-serif;
}

button,
.message {
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  padding: 12px;
  font: inherit;
  color: #22252b;
  background: #fff;
  border: 1px solid #dcd7cc;
  border-radius: 12px;
}

button {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  cursor: pointer;
}

button:hover {
  border-color: #c24a00;
}

button:focus-visible {
  outline: 3px solid #ffc56e;
}

.ki {
  align-self: center;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
}

.image {
  width: 100%;
  margin: 8px 0;
  background: radial-gradient(circle 64px, #ffc56e 98%, transparent);
}

img {
  display: block;
  width: 100%;
  height: 192px;
  object-fit: contain;
}

strong {
  font-size: 16px;
}
</style>
