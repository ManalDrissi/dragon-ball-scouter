<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import FighterTile from '@/components/FighterTile.vue'
import { useFightersStore } from '@/stores/fighters'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const store = useFightersStore()
store.load()

function setQuery(name: string, value: string) {
  router.replace({ query: { ...route.query, [name]: value || undefined } })
}

const search = computed({
  get: () => String(route.query.search ?? ''),
  set: (value) => setQuery('search', value),
})

const race = computed({
  get: () => String(route.query.race ?? ''),
  set: (value) => setQuery('race', value),
})

const races = computed(() => {
  const names = new Set(store.fighters.map((fighter) => fighter.race))
  return [...names]
    .map((name) => ({ name, label: t(`races.${name}`, name) }))
    .sort((a, b) => a.label.localeCompare(b.label))
})

const filteredFighters = computed(() => {
  const text = search.value.trim().toLowerCase()
  return store.fighters.filter(
    (fighter) =>
      fighter.name.toLowerCase().includes(text) &&
      (race.value === '' || fighter.race === race.value),
  )
})
</script>

<template>
  <div class="page-title">
    <img src="@/assets/dragon-ball.png" alt="" />
    <h1>{{ $t('fighters.title') }}</h1>
    <div class="filters">
      <input
        v-model="search"
        type="search"
        :placeholder="$t('fighters.search')"
        :aria-label="$t('fighters.search')"
      />
      <select v-model="race" :class="{ selected: race }" :aria-label="$t('fighters.race')">
        <option value="">{{ $t('fighters.allRaces') }}</option>
        <option v-for="item in races" :key="item.name" :value="item.name">{{ item.label }}</option>
      </select>
    </div>
  </div>

  <p v-if="store.loading">{{ $t('fighters.loading') }}</p>
  <div v-else-if="store.failed" role="alert">
    <p>{{ $t('fighters.error') }}</p>
    <button type="button" @click="store.load()">{{ $t('fighters.retry') }}</button>
  </div>
  <p v-else-if="filteredFighters.length === 0">{{ $t('fighters.empty') }}</p>
  <div v-else class="fighter-grid">
    <FighterTile v-for="fighter in filteredFighters" :key="fighter.id" :fighter="fighter" />
  </div>
</template>

<style scoped>
.page-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.page-title img {
  width: 3rem;
  height: 3rem;
}

.page-title h1 {
  flex: 1;
  margin: 0;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.filters input,
.filters select {
  height: 2.75rem;
  font: inherit;
  color: var(--text);
  background-color: var(--surface);
  background-repeat: no-repeat;
  background-size: 1.125rem;
  border: 1px solid var(--border);
  border-radius: 2rem;
  appearance: none;
}

.filters input {
  width: 14rem;
  padding: 0 1rem 0 2.5rem;
  background-image: url('@/assets/search.svg');
  background-position: left 0.875rem center;
}

.filters select {
  padding: 0 2.5rem 0 1rem;
  background-image: url('@/assets/arrow-down.svg');
  background-position: right 0.875rem center;
  cursor: pointer;
}

.filters input:hover,
.filters select:hover,
.filters .selected {
  border-color: var(--accent);
}

.filters input:focus,
.filters select:focus {
  border-color: var(--accent);
  outline: 3px solid #ffc56e;
}

@media (max-width: 40rem) {
  .page-title h1 {
    font-size: 1.5rem;
    line-height: 1.2;
  }

  .filters,
  .filters input,
  .filters select {
    width: 100%;
  }
}

.fighter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 1rem;
}

@media (max-width: 30rem) {
  .fighter-grid {
    grid-template-columns: 1fr;
  }
}
</style>
