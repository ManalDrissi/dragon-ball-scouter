<script setup lang="ts">
import { locales, setLocale } from '@/i18n'
</script>

<template>
  <div class="language-switch" role="group" :aria-label="$t('nav.language')">
    <button
      v-for="locale in locales"
      :key="locale"
      type="button"
      :aria-pressed="locale === $i18n.locale"
      @click="setLocale(locale)"
    >
      {{ locale.toUpperCase() }}
    </button>
  </div>
</template>

<style scoped>
.language-switch {
  display: flex;
}

.language-switch button {
  padding: 0.25rem;
  font: inherit;
  font-size: 0.875rem;
  color: var(--text);
  background: none;
  border: none;
  cursor: pointer;
}

.language-switch button:hover {
  color: var(--accent);
}

.language-switch button[aria-pressed="true"] {
  font-weight: 700;
  color: var(--accent);
}
</style>
