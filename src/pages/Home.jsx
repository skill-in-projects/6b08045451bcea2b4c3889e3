import { Link } from 'react-router-dom'
import Pip from '../components/Pip.jsx'
import { THEMES } from '../data/themes.js'
import { loadProgress, outfitFor } from '../lib/progress.js'

export default function Home() {
  const progress = loadProgress()
  const theme = THEMES[0]

  return (
    <main className="screen">
      <Pip outfit={outfitFor(progress.stars)} />
      <h1>Pip&apos;s English Den</h1>
      <p className="lead">Hi! I&apos;m Pip. Let&apos;s learn English together!</p>
      <p className="lead">Today Pip picked: {theme.name} {theme.emoji}</p>
      <p className="lead">⭐ {progress.stars} stars</p>
      <Link className="big-btn" to="/play">Let&apos;s play!</Link>
      <Link className="small-btn" to="/stickers">My sticker book</Link>
    </main>
  )
}
