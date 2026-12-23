<script setup lang="ts">
import LanguageSwitch from '@/components/LanguageSwitch.vue'
</script>

<template>
  <header class="site-header">
    <RouterLink to="/" class="brand">Dragon Ball Scouter</RouterLink>
    <nav>
      <RouterLink to="/">{{ $t('nav.fighters') }}</RouterLink>
    </nav>
    <LanguageSwitch />
  </header>
  <main class="page">
    <RouterView />
  </main>
</template>
