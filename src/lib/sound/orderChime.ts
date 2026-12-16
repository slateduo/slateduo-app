'use client'

/**
 * Luxury Order Arrival Sound Engine (Web Audio API)
 * - Zero external audio files (instant, reliable across desktop & mobile)
 * - Pre-unlocks a shared AudioContext on the first user gesture so browsers never silence alerts
 */

let sharedAudioCtx: AudioContext | null = null
let unlockInitialized = false

function getOrCreateAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) return null
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx()
  }
  return sharedAudioCtx
}

/**
 * Call once in a root client provider so the very first click/tap/keypress unlocks audio playback.
 */
export function initOrderAudioUnlock(): () => void {
  if (typeof window === 'undefined' || unlockInitialized) return () => {}
  unlockInitialized = true

  const unlock = () => {
    const ctx = getOrCreateAudioContext()
    if (!ctx) return
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
    }
    if (ctx.state === 'running') {
      cleanup()
    }
  }

  const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'touchstart', 'click']
  events.forEach((evt) => window.addEventListener(evt, unlock, { passive: true }))

  const cleanup = () => {
    events.forEach((evt) => window.removeEventListener(evt, unlock))
    unlockInitialized = false
  }

  return cleanup
}

/**
 * Plays a warm, celebratory luxury boutique "cha-ching" harmonic bell chime
 * (Ascending C-major-9 shimmer: C5 -> E5 -> G5 -> C6 + gentle E6 sparkle)
 */
export function playNewOrderTune(): void {
  try {
    const ctx = getOrCreateAudioContext()
    if (!ctx) return

    const scheduleNotes = () => {
      const now = ctx.currentTime + 0.015

      // Master gain with soft compression to prevent clipping
      const master = ctx.createGain()
      master.gain.setValueAtTime(0.42, now)
      master.connect(ctx.destination)

      // Ascending warm luxury bell arpeggio
      const notes = [
        { freq: 523.25, start: 0.0, dur: 0.38, peak: 0.28, overtone: 1046.5 },    // C5
        { freq: 659.25, start: 0.085, dur: 0.42, peak: 0.30, overtone: 1318.51 }, // E5
        { freq: 783.99, start: 0.17, dur: 0.48, peak: 0.34, overtone: 1567.98 },  // G5
        { freq: 1046.5, start: 0.26, dur: 0.95, peak: 0.44, overtone: 2093.0 },   // C6 bloom
        { freq: 1318.51, start: 0.29, dur: 0.85, peak: 0.20, overtone: 2637.02 }, // E6 crystal shimmer
      ]

      for (const n of notes) {
        const t0 = now + n.start

        // Fundamental warm bell body (triangle + sine blend)
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(n.freq, t0)

        gain.gain.setValueAtTime(0.0001, t0)
        gain.gain.linearRampToValueAtTime(n.peak, t0 + 0.014)
        gain.gain.exponentialRampToValueAtTime(0.0008, t0 + n.dur)

        osc.connect(gain)
        gain.connect(master)
        osc.start(t0)
        osc.stop(t0 + n.dur + 0.02)

        // Subtle crystalline upper harmonic (bell sparkle)
        const harm = ctx.createOscillator()
        const harmGain = ctx.createGain()
        harm.type = 'triangle'
        harm.frequency.setValueAtTime(n.overtone, t0)

        harmGain.gain.setValueAtTime(0.0001, t0)
        harmGain.gain.linearRampToValueAtTime(n.peak * 0.16, t0 + 0.01)
        harmGain.gain.exponentialRampToValueAtTime(0.0005, t0 + n.dur * 0.55)

        harm.connect(harmGain)
        harmGain.connect(master)
        harm.start(t0)
        harm.stop(t0 + n.dur * 0.6 + 0.02)
      }
    }

    if (ctx.state === 'suspended') {
      ctx.resume().then(scheduleNotes).catch(() => {})
    } else {
      scheduleNotes()
    }
  } catch (err) {
    console.warn('[OrderAudio] Chime playback skipped:', err)
  }
}

/**
 * Softer two-note chime for incoming customer enquiries so it sounds distinct from orders.
 */
export function playEnquiryTune(): void {
  try {
    const ctx = getOrCreateAudioContext()
    if (!ctx) return

    const schedule = () => {
      const now = ctx.currentTime + 0.015
      const notes = [
        { freq: 659.25, start: 0.0, dur: 0.3, peak: 0.22 },   // E5
        { freq: 880.0, start: 0.12, dur: 0.45, peak: 0.26 },  // A5
      ]
      for (const n of notes) {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(n.freq, now + n.start)
        gain.gain.setValueAtTime(0.0001, now + n.start)
        gain.gain.linearRampToValueAtTime(n.peak, now + n.start + 0.012)
        gain.gain.exponentialRampToValueAtTime(0.0008, now + n.start + n.dur)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now + n.start)
        osc.stop(now + n.start + n.dur + 0.02)
      }
    }

    if (ctx.state === 'suspended') {
      ctx.resume().then(schedule).catch(() => {})
    } else {
      schedule()
    }
  } catch (err) {
    console.warn('[OrderAudio] Enquiry chime skipped:', err)
  }
}
