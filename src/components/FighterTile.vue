<script setup lang="ts">
import { computed } from 'vue'
import type { Fighter } from '@/api/types'

const props = defineProps<{ fighter: Fighter }>()

const raceClass = computed(() => 'race-' + props.fighter.race.toLowerCase().replaceAll(' ', '-'))
</script>

<template>
  <article class="fighter-tile">
    <div class="fighter-image" :class="raceClass">
      <span class="fighter-ki">
        {{ $t('fighters.ki') }}
        {{ fighter.ki === 'unknown' ? $t('fighters.unknown') : fighter.ki }}
      </span>
      <img :src="fighter.image" :alt="fighter.name" loading="lazy" />
    </div>
    <h2>{{ fighter.name }}</h2>
    <p>{{ fighter.race }}</p>
  </article>
</template>
