<script setup lang="ts">
import FighterTile from '@/components/FighterTile.vue'
import { useFightersStore } from '@/stores/fighters'

const store = useFightersStore()
store.load()
</script>

<template>
  <div class="page-title">
    <img src="@/assets/dragon-ball.png" alt="" />
    <h1>{{ $t('fighters.title') }}</h1>
  </div>

  <p v-if="store.loading">{{ $t('fighters.loading') }}</p>
  <div v-else-if="store.failed" role="alert">
    <p>{{ $t('fighters.error') }}</p>
    <button type="button" @click="store.load()">{{ $t('fighters.retry') }}</button>
  </div>
  <div v-else class="fighter-grid">
    <FighterTile v-for="fighter in store.fighters" :key="fighter.id" :fighter="fighter" />
  </div>
</template>
