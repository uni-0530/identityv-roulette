let ctx: AudioContext | null = null
let muted = false

try {
  muted = localStorage.getItem('muted') === 'true'
} catch {
  muted = false
}

const getContext = () => {
  if (!ctx) ctx = new AudioContext()
  return ctx
}

const tone = (freq: number, duration: number, type: OscillatorType, volume: number, delay = 0) => {
  if (muted) return
  const c = getContext()
  const t = c.currentTime + delay
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  gain.gain.setValueAtTime(volume, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration)
  osc.connect(gain).connect(c.destination)
  osc.start(t)
  osc.stop(t + duration + 0.02)
}

export const playTick = () => tone(1800, 0.03, 'square', 0.08)
export const playClick = () => tone(600, 0.06, 'sine', 0.25)
export const playStop = () => {
  [784, 988, 1319].forEach((freq, i) => tone(freq, 0.6, 'triangle', 0.18, i * 0.08))
}

export const isMuted = () => muted
export const setMuted = (value: boolean) => {
  muted = value
  try {
    localStorage.setItem('muted', String(value))
  } catch {
    // 保存できなくても動くようにする
  }
}