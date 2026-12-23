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
