// Builds one session: 3 mini-games with 3 questions each (about 3-5 minutes).
export const GAMES = [
  { kind: 'pick', title: 'Find the picture' },
  { kind: 'fill', title: 'Finish the sentence' },
  { kind: 'ask', title: "Pip's question" },
]

// Choices shown per question at difficulty level 1, 2 and 3.
export const CHOICES_BY_LEVEL = [2, 3, 4]

export function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function buildPlan(theme) {
  const words = shuffle(theme.words)
  return GAMES.flatMap((game, g) =>
    words.slice(g * 3, g * 3 + 3).map((word) => ({ kind: game.kind, word })),
  )
}

// The right word plus other words from the theme, in random order.
export function makeChoices(word, pool, count) {
  const others = shuffle(pool.filter((w) => w.word !== word.word)).slice(0, count - 1)
  return shuffle([word, ...others])
}

// Does what the kid typed or said contain the animal's name?
export function heard(text, word) {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .includes(word)
}
