<script setup lang="ts">
import LeagueCard from './LeagueCard.vue'
import type { League } from '../types/sportsdb'

defineProps<{
  leagues: League[]
}>()

const emit = defineEmits<{
  select: [league: League]
}>()
</script>

<template>
  <div v-if="leagues.length === 0" class="league-list__empty">
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="14" stroke="currentColor" stroke-width="1.6" />
      <path d="M29.5 29.5L36 36" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
    </svg>
    <p>No leagues match your search/filter.</p>
  </div>
  <ul v-else class="league-list">
    <li v-for="league in leagues" :key="league.idLeague">
      <LeagueCard :league="league" @select="emit('select', $event)" />
    </li>
  </ul>
</template>

<style scoped>
.league-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 0.75rem;
}

.league-list__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 3.5rem 0;
  color: var(--color-text-muted);
  text-align: center;
}

.league-list__empty svg {
  width: 40px;
  height: 40px;
  opacity: 0.6;
}

.league-list__empty p {
  margin: 0;
}
</style>
