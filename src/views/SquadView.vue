<script setup lang="ts">
import { computed, ref } from 'vue'
import SquadForm from '@/components/SquadForm.vue'
import { SQUAD_SIZE, useSquadStore } from '@/stores/squad'

const squad = useSquadStore()
const formOpen = ref(false)
const freePlaces = computed(() => SQUAD_SIZE - squad.members.length)
</script>

<template>
  <div class="squad-title">
    <h1>{{ $t('squad.title') }}</h1>
    <p>{{ squad.members.length }} / {{ SQUAD_SIZE }} {{ $t('squad.fighters') }}</p>
  </div>

  <ul class="squad-grid">
    <li v-for="member in squad.members" :key="member.fighter.id" class="member">
      <button
        type="button"
        class="remove"
        :aria-label="$t('squad.remove', { name: member.nickname })"
        @click="squad.remove(member.fighter.id)"
      >
        ✕
      </button>
      <img :src="member.fighter.image" :alt="member.fighter.name" />
      <h2>{{ member.nickname }}</h2>
      <p>{{ member.fighter.name }}</p>
      <p>{{ $t('squad.power') }} <strong>{{ member.powerLevel }}</strong></p>
    </li>
    <li v-if="freePlaces > 0">
      <button type="button" class="add" @click="formOpen = true">
        <span aria-hidden="true">+</span>
        {{ $t('squad.add') }}
      </button>
    </li>
    <li v-for="place in Math.max(freePlaces - 1, 0)" :key="place" class="empty-place">
      {{ $t('squad.empty') }}
    </li>
  </ul>

  <SquadForm v-if="formOpen" @close="formOpen = false" />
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

.member {
  position: relative;
  min-height: 19rem;
  padding: 0.75rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.member img {
  display: block;
  width: 100%;
  height: 12rem;
  object-fit: contain;
  background: radial-gradient(circle 4rem, #ffc56e 98%, transparent);
}

.member h2 {
  margin: 0.5rem 0 0;
  font-size: 1rem;
  overflow-wrap: anywhere;
}

.member p {
  margin: 0;
  font-size: 0.875rem;
}

.member strong {
  color: var(--accent);
}

.remove {
  position: absolute;
  top: 0.25rem;
  right: 0.25rem;
  width: 2rem;
  height: 2rem;
  font: inherit;
  color: var(--text);
  background: none;
  border: none;
  cursor: pointer;
}

.remove:hover {
  color: var(--accent);
}

.add {
  width: 100%;
  height: 19rem;
  font: inherit;
  font-weight: 600;
  color: var(--accent);
  background: none;
  border: 2px dashed var(--accent);
  border-radius: 12px;
  cursor: pointer;
}

.add:hover {
  background: var(--surface);
}

.add span {
  display: block;
  font-size: 2.5rem;
  line-height: 1.2;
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
