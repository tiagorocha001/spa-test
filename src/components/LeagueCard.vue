<script setup lang="ts">
import { computed } from 'vue'
import type { League } from '../types/sportsdb'
import { colorForSport } from '../utils/sportColor'

const props = defineProps<{
  league: League
}>()

const emit = defineEmits<{
  select: [league: League]
}>()

const palette = computed(() => colorForSport(props.league.strSport))
const initial = computed(() => props.league.strLeague.trim().charAt(0).toUpperCase() || '?')
</script>

<template>
  <button class="league-card" type="button" @click="emit('select', league)">
    <span
      class="league-card__avatar"
      :style="{ color: palette.fg, background: palette.bg }"
      aria-hidden="true"
    >
      {{ initial }}
    </span>

    <span class="league-card__body">
      <span class="league-card__name">{{ league.strLeague }}</span>
      <span v-if="league.strLeagueAlternate" class="league-card__alt">
        {{ league.strLeagueAlternate }}
      </span>
      <span class="league-card__sport" :style="{ color: palette.fg, background: palette.bg }">
        {{ league.strSport }}
      </span>
    </span>

    <svg class="league-card__chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M7.5 4.5L13 10l-5.5 5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
</template>

<style scoped>
.league-card {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  width: 100%;
  text-align: left;
  padding: 0.85rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
  font: inherit;
  box-shadow: var(--shadow-sm);
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
  animation: fade-in 0.25s ease both;
}

.league-card:hover,
.league-card:focus-visible {
  border-color: transparent;
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.league-card:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.league-card:active {
  transform: translateY(0);
}

.league-card__avatar {
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1rem;
}

.league-card__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.league-card__name {
  font-size: 0.95rem;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.league-card__alt {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.league-card__sport {
  align-self: flex-start;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
}

.league-card__chevron {
  flex: none;
  width: 18px;
  height: 18px;
  color: var(--color-text-muted);
  opacity: 0;
  transform: translateX(-4px);
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.league-card:hover .league-card__chevron,
.league-card:focus-visible .league-card__chevron {
  opacity: 1;
  transform: translateX(0);
}
</style>
