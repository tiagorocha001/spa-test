# Sports Leagues

A single-page app that browses sports leagues from [TheSportsDB](https://www.thesportsdb.com/free_sports_api), with search, sport filtering, and a season-badge lookup on click.

Built with Vue 3, TypeScript, and Vite.

## Requirements

- Node.js 18+

## Setup

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173).

## Other scripts

```bash
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build locally
npm run typecheck  # type-check only
```

## Features

- Fetches and lists leagues from the All Leagues API (`strLeague`, `strSport`, `strLeagueAlternate`).
- Search bar filters leagues by name (client-side, case-insensitive).
- Dropdown filters by sport, populated dynamically from the fetched data.
- Clicking a league calls the Season Badge API for that league's ID and shows the badge in a modal.
- Season badge responses are cached per league ID in-memory, so revisiting a league never re-fetches.

See [`NOTES.md`](./NOTES.md) for AI tool usage and design decisions.
