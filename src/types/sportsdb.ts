export interface League {
  idLeague: string
  strLeague: string
  strSport: string
  strLeagueAlternate: string | null
}

export interface AllLeaguesResponse {
  leagues: League[]
}

export interface SeasonBadgeEntry {
  strSeason: string
  strBadge: string | null
}

export interface SearchAllSeasonsResponse {
  seasons: SeasonBadgeEntry[] | null
}
