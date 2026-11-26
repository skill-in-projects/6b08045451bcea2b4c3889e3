import { HashRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Play from './pages/Play.jsx'
import Stickers from './pages/Stickers.jsx'
import './app.css'

export default function App() {
  return (
    <HashRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/play" element={<Play />} />
          <Route path="/stickers" element={<Stickers />} />
        </Routes>
      </div>
    </HashRouter>
  )
}
