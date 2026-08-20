import type {
  AllLeaguesResponse,
  League,
  SearchAllSeasonsResponse,
  SeasonBadgeEntry,
} from '../types/sportsdb'

const BASE_URL = 'https://www.thesportsdb.com/api/v1/json/3'

export async function fetchAllLeagues(): Promise<League[]> {
  const res = await fetch(`${BASE_URL}/all_leagues.php`)
  if (!res.ok) {
    throw new Error(`Failed to fetch leagues (${res.status})`)
  }
  const data: AllLeaguesResponse = await res.json()
  return data.leagues ?? []
}

// Cache season-badge lookups per league id so repeated clicks on the same
// league never trigger a second network call. A Promise cache (rather than
// caching the resolved value) also de-dupes concurrent clicks in flight.
const seasonBadgeCache = new Map<string, Promise<SeasonBadgeEntry[]>>()

export function fetchSeasonBadges(leagueId: string): Promise<SeasonBadgeEntry[]> {
  const cached = seasonBadgeCache.get(leagueId)
  if (cached) return cached

  const request = (async () => {
    const res = await fetch(`${BASE_URL}/search_all_seasons.php?badge=1&id=${leagueId}`)
    if (!res.ok) {
      throw new Error(`Failed to fetch season badge (${res.status})`)
    }
    const data: SearchAllSeasonsResponse = await res.json()
    return data.seasons ?? []
  })()

  seasonBadgeCache.set(leagueId, request)
  // Don't keep a cached rejected promise around - let a later click retry.
  request.catch(() => seasonBadgeCache.delete(leagueId))

  return request
}
