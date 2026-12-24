<script setup lang="ts">
import LanguageSwitch from '@/components/LanguageSwitch.vue'
import { SQUAD_SIZE, useSquadStore } from '@/stores/squad'

const squad = useSquadStore()
</script>

<template>
  <header class="site-header">
    <RouterLink to="/" class="brand">Dragon Ball Scouter</RouterLink>
    <nav>
      <RouterLink
        to="/"
        :class="{ active: $route.name === 'fighters' || $route.name === 'fighter' }"
      >
        {{ $t('nav.fighters') }}
      </RouterLink>
      <RouterLink to="/squad" active-class="active">
        {{ $t('nav.squad') }} {{ squad.members.length }}/{{ SQUAD_SIZE }}
      </RouterLink>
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
  gap: 0 1.5rem;
  padding: 0 1.5rem;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.site-header a {
  padding: 1rem 0;
  color: var(--text);
  text-decoration: none;
}

.site-header .brand {
  font-size: 1.125rem;
  font-weight: 700;
  margin-right: auto;
}

.site-header nav {
  display: flex;
  gap: 1.5rem;
}

.site-header nav a {
  font-weight: 600;
  border-top: 3px solid transparent;
  border-bottom: 3px solid transparent;
}

.site-header nav a:hover {
  color: var(--accent);
}

.site-header nav .active {
  border-bottom-color: var(--accent);
}

@media (max-width: 40rem) {
  .site-header nav {
    order: 1;
    width: 100%;
  }

  .site-header nav a {
    padding: 0.5rem 0;
  }
}
</style>
