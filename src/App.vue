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

<style scoped>
.site-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1.5rem;
  padding: 0.75rem 1.5rem;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.site-header a {
  text-decoration: none;
}

.site-header .brand {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text);
  margin-right: auto;
}
</style>
