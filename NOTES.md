# AI Tools & Design Decisions

## AI tools used

This project was built with **Claude Code** (Anthropic's agentic CLI), which scaffolded the Vite/Vue/TypeScript project, wrote all components/composables/API code, and drafted this file and the README. I reviewed and directed the implementation (component structure, caching approach, requirement coverage) rather than accepting a single generated blob — see "How it was used" below.

How it was used:
- Scaffolding the Vite + Vue 3 + TypeScript project structure by hand (interactive `npm create vite` wasn't usable in the automated shell, so config files were written directly).
- Generating the component/composable breakdown and boilerplate (`SearchBar`, `SportFilter`, `LeagueCard`, `LeagueList`, `SeasonBadgeModal`, `useLeagues`, `useSeasonBadge`).
- Writing the API layer, including the in-memory caching for season-badge lookups.
- Drafting this notes file and the README.

No AI-generated design assets (images/mockups) were used; layout and styling were written directly as CSS.

## Design decisions

- **Stack**: Vue 3 (Composition API, `<script setup>`) + TypeScript + Vite, per the assignment's allowed stack. Chosen over React/Angular for quick, low-boilerplate setup within the ~90-minute scope.
- **Component architecture**: `App.vue` owns state (leagues, search term, selected sport, selected league) and composes `SearchBar`, `SportFilter`, `LeagueList` (which renders `LeagueCard`s), and `SeasonBadgeModal`. Data fetching is isolated in `useLeagues`/`useSeasonBadge` composables and a plain `api/sportsdb.ts` module, keeping components presentation-focused.
- **Filtering**: Search (by `strLeague`, case-insensitive substring) and sport filter are combined client-side via a single computed property, since the All Leagues API returns the full dataset in one call — no need for server-side filtering or debouncing at this data size.
- **Season badge caching**: `fetchSeasonBadges` in `api/sportsdb.ts` caches by league ID using a `Map<string, Promise<...>>`. Caching the in-flight *promise* (not just the resolved value) means simultaneous/rapid clicks on the same league also de-dupe to one request, not just sequential ones. Failed requests are evicted from the cache so a later click can retry.
- **Season badge display**: Shown in a modal on click, using the first season in the response that has a non-null `strBadge` (the API returns some seasons without a badge image).
- **Styling**: Plain scoped CSS with CSS custom properties for theming (including a `prefers-color-scheme: dark` variant), no UI framework or external fonts/icons — kept the dependency footprint minimal (fully offline-runnable) and matched the "functional first" priority in the brief, while still polishing the visual layer since it was explicitly discretionary: a design-token system (spacing/radius/shadow variables), per-sport accent colors hashed from `strSport` (so cards/badges/the modal share a consistent color per sport without hardcoding a lookup table), skeleton loading placeholders instead of a bare "Loading..." line, and subtle motion (card hover lift, modal fade/blur transition) via native CSS/Vue `<Transition>` rather than an animation library. Layout is a responsive CSS grid that reflows to a single column on narrow viewports.
- **Error/loading states**: Both the league list and the badge modal show explicit loading and error states rather than failing silently, since this simulates a real product surface.

## Known API limitation

The assignment's API URLs use TheSportsDB's shared free/test key (`.../v1/json/3/...`). That key's `all_leagues.php` endpoint only returns 5 leagues (English Premier League, English League Championship, Scottish Premier League, German Bundesliga, Italian Serie A), all with `strSport: "Soccer"` and no `strLeagueAlternate` value. This is a data limitation of the shared test key, not a bug in the app — the sport dropdown and alternate-name field are implemented generically and will populate correctly with a real API key that returns the full multi-sport league list.

## Time notes

Implemented within the ~90-minute target; all stated requirements (list + fields, search, sport filter, component architecture, click-through season badge with caching, responsive UI) are covered.
