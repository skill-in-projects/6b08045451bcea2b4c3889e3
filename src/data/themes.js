// The word lists for each theme. Only "animals" is built so far.
// clue fills the sentence "The ___ <clue>." and the question "Which animal <clue>?"
export const THEMES = [
  {
    id: 'animals',
    name: 'Animals',
    emoji: '🐾',
    words: [
      { word: 'cat', emoji: '🐱', hebrew: 'חתול', clue: 'says meow' },
      { word: 'dog', emoji: '🐶', hebrew: 'כלב', clue: 'says woof' },
      { word: 'cow', emoji: '🐮', hebrew: 'פרה', clue: 'says moo' },
      { word: 'duck', emoji: '🦆', hebrew: 'ברווז', clue: 'says quack' },
      { word: 'pig', emoji: '🐷', hebrew: 'חזיר', clue: 'says oink' },
      { word: 'frog', emoji: '🐸', hebrew: 'צפרדע', clue: 'says ribbit' },
      { word: 'lion', emoji: '🦁', hebrew: 'אריה', clue: 'says roar' },
      { word: 'bird', emoji: '🐦', hebrew: 'ציפור', clue: 'says tweet' },
      { word: 'horse', emoji: '🐴', hebrew: 'סוס', clue: 'says neigh' },
      { word: 'fish', emoji: '🐟', hebrew: 'דג', clue: 'lives in water' },
    ],
  },
]
