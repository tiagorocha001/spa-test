import { ref } from 'vue'
import { fetchAllLeagues } from '../api/sportsdb'
import type { League } from '../types/sportsdb'

export function useLeagues() {
  const leagues = ref<League[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function load() {
    isLoading.value = true
    error.value = null
    try {
      leagues.value = await fetchAllLeagues()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to load leagues.'
    } finally {
      isLoading.value = false
    }
  }

  return { leagues, isLoading, error, load }
}
