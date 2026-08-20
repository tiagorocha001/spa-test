<script setup lang="ts">
import type { League } from '../types/sportsdb'

defineProps<{
  league: League
}>()

const emit = defineEmits<{
  select: [league: League]
}>()
</script>

<template>
  <button class="league-card" type="button" @click="emit('select', league)">
    <span class="league-card__sport">{{ league.strSport }}</span>
    <span class="league-card__name">{{ league.strLeague }}</span>
    <span v-if="league.strLeagueAlternate" class="league-card__alt">
      {{ league.strLeagueAlternate }}
    </span>
  </button>
</template>

<style scoped>
.league-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
  text-align: left;
  padding: 0.9rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
  font: inherit;
  transition: border-color 0.15s ease, transform 0.1s ease;
}

.league-card:hover,
.league-card:focus-visible {
  border-color: var(--color-accent);
  transform: translateY(-1px);
}

.league-card:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.league-card__sport {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-accent);
  font-weight: 600;
}

.league-card__name {
  font-size: 1rem;
  font-weight: 600;
}

.league-card__alt {
  font-size: 0.85rem;
  color: var(--color-text-muted);
}
</style>
