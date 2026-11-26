// Voice (text-to-speech), sounds and listening (speech-to-text) from the browser. No keys needed.

export function say(text) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const line = new SpeechSynthesisUtterance(text)
  line.lang = 'en-US'
  line.rate = 0.85
  window.speechSynthesis.speak(line)
}

let audio

// 'correct' = two rising notes, 'gentle' = one soft low note (never a harsh buzz), 'done' = three notes.
export function playSound(kind) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return
  audio = audio || new AudioCtx()
  const notes = { correct: [523, 784], gentle: [330], done: [523, 659, 784] }[kind]
  notes.forEach((freq, i) => {
    const osc = audio.createOscillator()
    const gain = audio.createGain()
    const start = audio.currentTime + i * 0.15
    osc.type = kind === 'gentle' ? 'triangle' : 'sine'
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.2, start)
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25)
    osc.connect(gain).connect(audio.destination)
    osc.start(start)
    osc.stop(start + 0.3)
  })
}

// Returns a stop function, or null when the browser cannot listen.
export function listen(onText, onEnd) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
  if (!Recognition) return null
  const rec = new Recognition()
  rec.lang = 'en-US'
  rec.interimResults = false
  rec.maxAlternatives = 1
  rec.onresult = (event) => onText(event.results[0][0].transcript)
  rec.onend = onEnd
  rec.onerror = onEnd
  rec.start()
  return () => rec.stop()
}
