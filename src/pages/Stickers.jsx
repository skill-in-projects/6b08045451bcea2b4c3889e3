import { Link } from 'react-router-dom'
import { THEMES } from '../data/themes.js'
import { loadProgress } from '../lib/progress.js'

export default function Stickers() {
  const progress = loadProgress()
  const words = THEMES[0].words

  return (
    <main className="screen">
      <h1>My sticker book</h1>
      <p className="lead">{progress.stickers.length} of {words.length} stickers</p>
      <div className="sticker-grid">
        {words.map((w) => {
          const got = progress.stickers.includes(w.word)
          return (
            <div key={w.word} className={got ? 'sticker got' : 'sticker'}>
              <span>{got ? w.emoji : '❔'}</span>
              <p>{got ? w.word : '???'}</p>
            </div>
          )
        })}
      </div>
      <Link className="big-btn" to="/">Back home</Link>
    </main>
  )
}
