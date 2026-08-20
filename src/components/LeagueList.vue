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
  <p v-if="leagues.length === 0" class="league-list__empty">
    No leagues match your search/filter.
  </p>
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
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 0.75rem;
}

.league-list__empty {
  color: var(--color-text-muted);
  padding: 2rem 0;
  text-align: center;
}
</style>
