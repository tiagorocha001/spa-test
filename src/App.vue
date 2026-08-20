<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import SearchBar from './components/SearchBar.vue'
import SportFilter from './components/SportFilter.vue'
import LeagueList from './components/LeagueList.vue'
import LeagueListSkeleton from './components/LeagueListSkeleton.vue'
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
      <div class="app__brand">
        <span class="app__logo" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2l7 4v6c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-4z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
            <path d="M9 12.5l2 2 4-4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
        <div>
          <h1>Sports Leagues</h1>
          <p class="app__subtitle">Browse leagues and view a season badge on click.</p>
        </div>
      </div>
      <span v-if="!isLoading && !error" class="app__count">
        {{ filteredLeagues.length }} of {{ leagues.length }} leagues
      </span>
    </header>

    <div class="app__toolbar">
      <SearchBar v-model="searchTerm" />
      <SportFilter v-model="selectedSport" :sports="sports" />
    </div>

    <LeagueListSkeleton v-if="isLoading" />
    <p v-else-if="error" class="app__status app__status--error">{{ error }}</p>
    <LeagueList v-else :leagues="filteredLeagues" @select="onSelectLeague" />

    <Transition name="modal">
      <SeasonBadgeModal
        v-if="selectedLeague"
        :league="selectedLeague"
        :badge-url="badgeUrl"
        :season-label="seasonLabel"
        :is-loading="isBadgeLoading"
        :error="badgeError"
        @close="closeModal"
      />
    </Transition>
  </div>
</template>

<style scoped>
.app {
  max-width: 1080px;
  margin: 0 auto;
  padding: 2rem 1.25rem 3rem;
}

.app__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.75rem;
}

.app__brand {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.app__logo {
  flex: none;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.app__logo svg {
  width: 24px;
  height: 24px;
}

.app__header h1 {
  margin: 0;
  font-size: 1.5rem;
  letter-spacing: -0.01em;
}

.app__subtitle {
  margin: 0.15rem 0 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.app__count {
  flex: none;
  align-self: center;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-text-muted);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 999px;
  padding: 0.35rem 0.85rem;
  box-shadow: var(--shadow-sm);
}

.app__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.app__toolbar > :first-child {
  flex: 1 1 260px;
}

.app__status {
  padding: 3rem 0;
  text-align: center;
  color: var(--color-text-muted);
}

.app__status--error {
  color: var(--color-error);
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.15s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

@media (max-width: 480px) {
  .app__toolbar {
    flex-direction: column;
  }

  .app__count {
    align-self: flex-start;
  }
}
</style>
