<script setup lang="ts">
import { SQUAD_SIZE, useSquadStore } from '@/stores/squad'

const squad = useSquadStore()
</script>

<template>
  <div class="squad-title">
    <h1>{{ $t('squad.title') }}</h1>
    <p>{{ squad.members.length }} / {{ SQUAD_SIZE }} {{ $t('squad.fighters') }}</p>
  </div>

  <ul class="squad-grid">
    <li v-for="place in SQUAD_SIZE - squad.members.length" :key="place" class="empty-place">
      {{ $t('squad.empty') }}
    </li>
  </ul>
</template>

<style scoped>
.squad-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.squad-title h1 {
  margin: 0;
}

.squad-title p {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--accent);
}

.squad-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.empty-place {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 19rem;
  border: 2px dashed var(--border);
  border-radius: 12px;
}
</style>
