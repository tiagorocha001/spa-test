<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import SearchBar from './components/SearchBar.vue'
import SportFilter from './components/SportFilter.vue'
import LeagueList from './components/LeagueList.vue'
import SeasonBadgeModal from './components/SeasonBadgeModal.vue'
import { useLeagues } from './composables/useLeagues'
import { useSeasonBadge } from './composables/useSeasonBadge'
import type { League } from './types/sportsdb'

const { leagues, isLoading, error, load } = useLeagues()
const { badgeUrl, seasonLabel, isLoading: isBadgeLoading, error: badgeError, loadForLeague, reset } =
  useSeasonBadge()

const searchTerm = ref('')
const selectedSport = ref('')
const selectedLeague = ref<League | null>(null)

onMounted(load)

const sports = computed(() => {
  const unique = new Set(leagues.value.map((league) => league.strSport).filter(Boolean))
  return Array.from(unique).sort()
})

const filteredLeagues = computed(() => {
  const term = searchTerm.value.trim().toLowerCase()
  return leagues.value.filter((league) => {
    const matchesSearch = !term || league.strLeague.toLowerCase().includes(term)
    const matchesSport = !selectedSport.value || league.strSport === selectedSport.value
    return matchesSearch && matchesSport
  })
})

function onSelectLeague(league: League) {
  selectedLeague.value = league
  loadForLeague(league.idLeague)
}

function closeModal() {
  selectedLeague.value = null
  reset()
}
</script>

<template>
  <div class="app">
    <header class="app__header">
      <h1>Sports Leagues</h1>
      <p class="app__subtitle">Browse leagues from TheSportsDB and view a season badge.</p>
    </header>

    <div class="app__filters">
      <SearchBar v-model="searchTerm" />
      <SportFilter v-model="selectedSport" :sports="sports" />
    </div>

    <p v-if="isLoading" class="app__status">Loading leagues...</p>
    <p v-else-if="error" class="app__status app__status--error">{{ error }}</p>
    <LeagueList v-else :leagues="filteredLeagues" @select="onSelectLeague" />

    <SeasonBadgeModal
      v-if="selectedLeague"
      :league="selectedLeague"
      :badge-url="badgeUrl"
      :season-label="seasonLabel"
      :is-loading="isBadgeLoading"
      :error="badgeError"
      @close="closeModal"
    />
  </div>
</template>

<style scoped>
.app {
  max-width: 1080px;
  margin: 0 auto;
  padding: 1.5rem 1rem 3rem;
}

.app__header {
  margin-bottom: 1.5rem;
}

.app__header h1 {
  margin: 0 0 0.25rem;
  font-size: 1.75rem;
}

.app__subtitle {
  margin: 0;
  color: var(--color-text-muted);
}

.app__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.app__filters > :first-child {
  flex: 1 1 260px;
}

.app__status {
  padding: 2rem 0;
  text-align: center;
  color: var(--color-text-muted);
}

.app__status--error {
  color: var(--color-error);
}

@media (max-width: 480px) {
  .app__filters {
    flex-direction: column;
  }
}
</style>
