const PALETTE = [
  { fg: '#c1121f', bg: '#fdeaec' }, // red
  { fg: '#0f5fa8', bg: '#e7f1fb' }, // blue
  { fg: '#0d7a4f', bg: '#e5f6ee' }, // green
  { fg: '#8a4bd6', bg: '#f2eafc' }, // violet
  { fg: '#b56a00', bg: '#fbf0df' }, // amber
  { fg: '#0f8a9c', bg: '#e3f5f7' }, // teal
]

function hashString(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

export function colorForSport(sport: string) {
  return PALETTE[hashString(sport) % PALETTE.length]
}
