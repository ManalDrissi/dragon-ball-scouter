<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { getFighter } from '@/api/client'
import type { FighterDetails, Transformation } from '@/api/types'
import SquadForm from '@/components/SquadForm.vue'
import { SQUAD_SIZE, useSquadStore } from '@/stores/squad'

const props = defineProps<{ id: number }>()

const squad = useSquadStore()
const inSquad = computed(() => squad.has(props.id))
const squadFull = computed(() => squad.members.length >= SQUAD_SIZE)
const squadFormOpen = ref(false)

const fighter = ref<FighterDetails | null>(null)
const transformation = ref<Transformation | null>(null)
const form = computed(() => transformation.value ?? fighter.value)
const loading = ref(false)
const failed = ref(false)
let controller: AbortController | undefined

async function load() {
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller

  loading.value = true
  failed.value = false
  transformation.value = null
  try {
    fighter.value = await getFighter(props.id, signal)
  } catch {
    if (!signal.aborted) failed.value = true
  } finally {
    if (!signal.aborted) loading.value = false
  }
}

watch(() => props.id, load, { immediate: true })
</script>

<template>
  <RouterLink to="/">← {{ $t('detail.back') }}</RouterLink>

  <p v-if="loading">{{ $t('detail.loading') }}</p>
  <div v-else-if="failed" role="alert">
    <p>{{ $t('detail.error') }}</p>
    <button type="button" @click="load">{{ $t('fighters.retry') }}</button>
  </div>
  <h1 v-else-if="!fighter || !form">{{ $t('detail.notFound') }}</h1>
  <template v-else>
    <article class="fighter">
      <div class="picture">
        <img :src="form.image" :alt="form.name" />
      </div>
      <div class="info">
        <p class="race">{{ $t(`races.${fighter.race}`, fighter.race) }}</p>
        <h1>{{ form.name }}</h1>
        <dl>
          <div>
            <dt>{{ $t('fighters.ki') }}</dt>
            <dd>{{ form.ki === 'unknown' ? $t('fighters.unknown') : form.ki }}</dd>
          </div>
          <div>
            <dt>{{ $t('detail.maxKi') }}</dt>
            <dd>{{ fighter.maxKi === 'unknown' ? $t('fighters.unknown') : fighter.maxKi }}</dd>
          </div>
          <div>
            <dt>{{ $t('detail.planet') }}</dt>
            <dd v-if="!fighter.originPlanet || fighter.originPlanet.name === 'Desconocido'">
              {{ $t('fighters.unknown') }}
            </dd>
            <dd v-else lang="es">{{ fighter.originPlanet.name }}</dd>
          </div>
        </dl>

        <button
          type="button"
          class="add"
          :disabled="inSquad || squadFull"
          @click="squadFormOpen = true"
        >
          <template v-if="inSquad">{{ $t('detail.inSquad') }}</template>
          <template v-else-if="squadFull">{{ $t('detail.squadFull') }}</template>
          <template v-else>{{ $t('detail.addToSquad') }}</template>
        </button>

        <template v-if="fighter.transformations.length > 0">
          <h2>{{ $t('detail.transformations') }}</h2>
          <div class="forms">
            <button type="button" :aria-pressed="!transformation" @click="transformation = null">
              <img :src="fighter.image" alt="" />
              {{ fighter.name }}
            </button>
            <button
              v-for="item in fighter.transformations"
              :key="item.id"
              type="button"
              :aria-pressed="transformation?.id === item.id"
              @click="transformation = item"
            >
              <img :src="item.image" alt="" />
              {{ item.name }}
            </button>
          </div>
        </template>
      </div>
    </article>

    <h2>{{ $t('detail.description') }}</h2>
    <p class="note">{{ $t('detail.spanish') }}</p>
    <p lang="es">{{ fighter.description }}</p>

    <SquadForm v-if="squadFormOpen" :fighter="fighter" @close="squadFormOpen = false" />
  </template>
</template>

<style scoped>
.fighter {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin: 1rem 0 2rem;
  padding: 1.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.picture {
  position: relative;
  width: 18rem;
  margin: 0 auto;
  padding: 1rem;
}

.picture::before {
  content: '';
  position: absolute;
  inset: 0;
  width: 16rem;
  height: 16rem;
  margin: auto;
  background: #ffc56e;
  border-radius: 50%;
  transition: 0.3s;
}

@media (max-width: 22rem) {
  .picture::before {
    width: 12rem;
    height: 12rem;
  }
}

.picture img {
  position: relative;
  display: block;
  width: 100%;
  height: 24rem;
  object-fit: contain;
  transition: 0.3s;
}

.picture:hover::before {
  background: #ff9d2e;
  transform: scale(1.12);
}

.picture:hover img {
  transform: scale(1.05);
}

.info {
  flex: 1 1 16rem;
}

.info h1 {
  margin: 0 0 1rem;
  font-size: 2.25rem;
  line-height: 1.2;
}

.info h2 {
  margin: 1.5rem 0 0.5rem;
  font-size: 1rem;
}

.race {
  margin: 0;
  font-weight: 600;
  color: var(--accent);
}

.info dl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 0;
}

.info dl div {
  flex: 1 1 9rem;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 8px;
}

.info dt {
  font-size: 0.875rem;
}

.info dd {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
}

.add {
  margin-top: 1rem;
  padding: 0.75rem 1.5rem;
  font: inherit;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 2rem;
  cursor: pointer;
}

.add:disabled {
  color: var(--text);
  background: var(--border);
  cursor: default;
}

.forms {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.forms button {
  width: 5.25rem;
  padding: 0.5rem;
  font: inherit;
  font-size: 0.75rem;
  color: var(--text);
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
}

.forms button:hover,
.forms button[aria-pressed='true'] {
  border-color: var(--accent);
}

.forms img {
  display: block;
  width: 100%;
  height: 4rem;
  object-fit: contain;
}

.note {
  font-size: 0.875rem;
  font-style: italic;
}
</style>
