// Progress is saved in this browser only (localStorage). No login, no personal data.
const KEY = 'pips-english-den-progress'

const EMPTY = { stars: 0, stickers: [], level: 1, sessions: 0 }

export function loadProgress() {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) }
  } catch {
    // Storage can be blocked or hold bad data; start fresh instead of crashing.
    return EMPTY
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress))
  } catch {
    // Storage is blocked; the game still works, it just will not remember today.
  }
}

// Pip's outfit grows with the stars the kid has earned.
export function outfitFor(stars) {
  if (stars >= 25) return 2
  if (stars >= 10) return 1
  return 0
}
