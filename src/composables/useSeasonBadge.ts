import { ref } from 'vue'
import { fetchSeasonBadges } from '../api/sportsdb'

export function useSeasonBadge() {
  const badgeUrl = ref<string | null>(null)
  const seasonLabel = ref<string | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function loadForLeague(leagueId: string) {
    isLoading.value = true
    error.value = null
    badgeUrl.value = null
    seasonLabel.value = null
    try {
      const seasons = await fetchSeasonBadges(leagueId)
      const withBadge = seasons.find((season) => season.strBadge)
      if (withBadge) {
        badgeUrl.value = withBadge.strBadge
        seasonLabel.value = withBadge.strSeason
      } else {
        error.value = 'No season badge available for this league.'
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to load season badge.'
    } finally {
      isLoading.value = false
    }
  }

  function reset() {
    badgeUrl.value = null
    seasonLabel.value = null
    error.value = null
  }

  return { badgeUrl, seasonLabel, isLoading, error, loadForLeague, reset }
}
