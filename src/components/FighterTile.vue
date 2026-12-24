<script setup lang="ts">
import type { Fighter } from '@/api/types'

defineProps<{ fighter: Fighter }>()
</script>

<template>
  <RouterLink :to="{ name: 'fighter', params: { id: fighter.id } }" class="fighter-tile">
    <div class="fighter-image">
      <span class="fighter-ki">
        <span aria-hidden="true">🔥</span>
        {{ $t('fighters.ki') }}
        {{ fighter.ki === 'unknown' ? $t('fighters.unknown') : fighter.ki }}
      </span>
      <img :src="fighter.image" :alt="fighter.name" loading="lazy" />
    </div>
    <h2>{{ fighter.name }}</h2>
    <p>{{ $t(`races.${fighter.race}`, fighter.race) }}</p>
  </RouterLink>
</template>

<style scoped>
.fighter-tile {
  overflow: hidden;
  color: var(--text);
  text-decoration: none;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  transition: 0.2s;
}

.fighter-tile:hover {
  cursor: pointer;
  border-color: var(--accent);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-4px);
}

.fighter-tile h2 {
  margin: 0.75rem 0.75rem 0;
  font-size: 1rem;
}

.fighter-tile p {
  margin: 0 0.75rem 0.75rem;
  font-size: 0.875rem;
}

.fighter-image {
  position: relative;
  padding: 0.5rem;
  text-align: center;
}

.fighter-image::before {
  content: '';
  position: absolute;
  inset: 0;
  width: 8rem;
  height: 8rem;
  margin: auto;
  background: #ffc56e;
  border-radius: 50%;
  transition: 0.3s;
}

.fighter-tile:hover .fighter-image::before {
  background: #ff9d2e;
  transform: scale(1.12);
}

.fighter-image img {
  position: relative;
  display: block;
  width: 100%;
  height: 12rem;
  margin-top: 0.5rem;
  object-fit: contain;
}

.fighter-ki {
  position: relative;
  display: inline-block;
  padding: 0.25rem 0.75rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
}
</style>
