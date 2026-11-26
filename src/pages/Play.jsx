import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Pip from '../components/Pip.jsx'
import { THEMES } from '../data/themes.js'
import { CHOICES_BY_LEVEL, GAMES, buildPlan, heard, makeChoices, shuffle } from '../lib/session.js'
import { loadProgress, outfitFor, saveProgress } from '../lib/progress.js'
import { listen, playSound, say } from '../lib/speech.js'

const THEME = THEMES[0]
const canListen = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)

// What Pip asks at the start of each question.
function promptFor({ kind, word }) {
  if (kind === 'pick') return `Find the ${word.word}!`
  if (kind === 'fill') return `Which animal ${word.clue}?`
  return 'What animal is this?'
}

// The right answer in a full, simple sentence. Pip repeats it after a miss.
function rightLine({ kind, word }) {
  return kind === 'fill' ? `The ${word.word} ${word.clue}.` : `It is a ${word.word}.`
}

function Question({ item, level, outfit, onSolved, onMiss }) {
  const { kind, word } = item
  const prompt = promptFor(item)
  const [line, setLine] = useState(prompt)
  const [choices] = useState(() => makeChoices(word, THEME.words, CHOICES_BY_LEVEL[level - 1]))
  const [misses, setMisses] = useState(0)
  const [solved, setSolved] = useState(false)
  const [shaking, setShaking] = useState(null)
  const [hintOpen, setHintOpen] = useState(false)
  const [text, setText] = useState('')
  const [listening, setListening] = useState(false)
  const stopListening = useRef(null)

  useEffect(() => {
    say(prompt)
  }, [prompt])

  function talk(message) {
    setLine(message)
    say(message)
  }

  function solve() {
    setSolved(true)
    playSound('correct')
    talk(`Yes! ${rightLine(item)}`)
    onSolved(misses === 0)
  }

  function miss() {
    setMisses(misses + 1)
    setHintOpen(true)
    playSound('gentle')
    talk(`Almost! ${rightLine(item)}`)
    onMiss()
  }

  function tap(choice) {
    if (solved) return
    if (choice.word === word.word) {
      solve()
    } else {
      setShaking(choice.word)
      miss()
    }
  }

  function checkTyped(answer) {
    if (solved) return
    if (heard(answer, word.word)) {
      solve()
    } else {
      setText('')
      miss()
    }
  }

  function toggleListening() {
    if (listening) {
      stopListening.current()
      return
    }
    stopListening.current = listen(
      (spoken) => {
        setListening(false)
        setText(spoken)
        checkTyped(spoken)
      },
      () => setListening(false),
    )
    setListening(true)
  }

  // The wobble and pop animations are picked for each choice button.
  function motion(choice) {
    if (choice.word === shaking) return ' wobble'
    if (solved && choice.word === word.word) return ' pop'
    return ''
  }

  const sentence = `The ${solved ? word.word : '___'} ${word.clue}.`

  return (
    <section className="question">
      <div className="pip-row">
        <Pip outfit={outfit} size={110} />
        <p className="bubble" aria-live="polite">{line}</p>
      </div>

      {kind === 'pick' && (
        <>
          <p className="prompt">{prompt}</p>
          <button className="small-btn" onClick={() => say(prompt)}>🔊 Listen</button>
          <div className="tiles">
            {choices.map((c) => (
              <button
                key={c.word}
                className={`tile${motion(c)}`}
                aria-label={c.word}
                onAnimationEnd={() => setShaking(null)}
                onClick={() => tap(c)}
              >
                {c.emoji}
              </button>
            ))}
          </div>
        </>
      )}

      {kind === 'fill' && (
        <>
          <p className="sentence">{sentence}</p>
          <div className="word-buttons">
            {choices.map((c) => (
              <button
                key={c.word}
                className={`word-btn${motion(c)}`}
                onAnimationEnd={() => setShaking(null)}
                onClick={() => tap(c)}
              >
                {c.word}
              </button>
            ))}
          </div>
        </>
      )}

      {kind === 'ask' && (
        <>
          <div className="big-emoji">{word.emoji}</div>
          <p className="prompt">{prompt}</p>
          {level === 1 && !solved && <p className="hint-text">It starts with &quot;{word.word[0].toUpperCase()}&quot;.</p>}
          {!solved && (
            <form
              className="answer"
              onSubmit={(e) => {
                e.preventDefault()
                checkTyped(text)
              }}
            >
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type here"
                aria-label="Your answer"
                autoComplete="off"
              />
              <button className="check-btn" type="submit">Check</button>
            </form>
          )}
          {canListen && !solved && (
            <button className="small-btn" onClick={toggleListening}>
              {listening ? '⏹ Stop' : '🎤 Say it'}
            </button>
          )}
        </>
      )}

      {!solved && !hintOpen && (
        <button className="small-btn" onClick={() => setHintOpen(true)}>🙋 Hint · רמז</button>
      )}
      {!solved && hintOpen && <p className="hint" dir="rtl">רמז: {word.hebrew}</p>}
    </section>
  )
}

export default function Play() {
  const [saved] = useState(loadProgress)
  const [plan] = useState(() => buildPlan(THEME))
  const [index, setIndex] = useState(0)
  const [level, setLevel] = useState(saved.level)
  const [stars, setStars] = useState(0)
  const [summary, setSummary] = useState(null)
  // Refs hold the running counts so the timed steps below always read the latest values.
  const run = useRef({ stars: 0, misses: 0, right: 0 })
  const levelRef = useRef(saved.level)

  function changeLevel(step) {
    levelRef.current = Math.min(3, Math.max(1, levelRef.current + step))
    setLevel(levelRef.current)
  }

  // 2 misses in a row = easier. 3 right on the first try in a row = harder.
  function handleMiss() {
    run.current.right = 0
    run.current.misses += 1
    if (run.current.misses === 2) {
      run.current.misses = 0
      changeLevel(-1)
    }
  }

  function handleSolved(firstTry) {
    if (firstTry) {
      run.current.stars += 1
      run.current.misses = 0
      run.current.right += 1
      setStars(run.current.stars)
      if (run.current.right === 3) {
        run.current.right = 0
        changeLevel(1)
      }
    } else {
      run.current.right = 0
    }
    setTimeout(() => {
      if (index + 1 < plan.length) setIndex(index + 1)
      else finish()
    }, 1500)
  }

  function finish() {
    const progress = loadProgress()
    const left = THEME.words.filter((w) => !progress.stickers.includes(w.word))
    const newSticker = left.length ? shuffle(left)[0] : null
    const total = progress.stars + run.current.stars
    saveProgress({
      stars: total,
      stickers: newSticker ? [...progress.stickers, newSticker.word] : progress.stickers,
      level: levelRef.current,
      sessions: progress.sessions + 1,
    })
    playSound('done')
    say('Great job! See you tomorrow!')
    setSummary({
      earned: run.current.stars,
      total,
      newSticker,
      levelUp: outfitFor(total) > outfitFor(progress.stars),
    })
  }

  if (summary) {
    return (
      <main className="screen">
        <Pip outfit={outfitFor(summary.total)} />
        <h1>Great job! See you tomorrow!</h1>
        <p className="lead">You earned {summary.earned} ⭐ today.</p>
        {summary.levelUp && <p className="lead">Pip got a new outfit!</p>}
        {summary.newSticker ? (
          <div className="sticker got">
            <span>{summary.newSticker.emoji}</span>
            <p>New sticker: {summary.newSticker.word}</p>
          </div>
        ) : (
          <p className="lead">You have every animal sticker!</p>
        )}
        <Link className="big-btn" to="/">Back home</Link>
      </main>
    )
  }

  const gameNo = Math.floor(index / 3)

  return (
    <main className="screen">
      <div className="topbar">
        <Link className="small-btn" to="/">← Home</Link>
        <span className="lead">⭐ {stars}</span>
      </div>
      <p className="game-title">Game {gameNo + 1} of {GAMES.length} · {GAMES[gameNo].title}</p>
      <div className="dots">
        {plan.map((_, i) => (
          <span key={i} className={i < index ? 'dot done' : i === index ? 'dot now' : 'dot'} />
        ))}
      </div>
      <Question
        key={index}
        item={plan[index]}
        level={level}
        outfit={outfitFor(saved.stars)}
        onSolved={handleSolved}
        onMiss={handleMiss}
      />
    </main>
  )
}
