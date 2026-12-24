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
  gap: 0.25rem;
}

.language-switch button {
  padding: 0.25rem 0.5rem;
  font: inherit;
  font-size: 0.875rem;
  color: var(--text);
  background: none;
  border: 1px solid var(--border);
  border-radius: 4px;
  cursor: pointer;
}

.language-switch button[aria-pressed="true"] {
  color: var(--surface);
  background: var(--accent);
  border-color: var(--accent);
}
</style>
