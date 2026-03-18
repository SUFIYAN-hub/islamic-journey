// ============================================
// SOUND SYSTEM — Halal natural sounds only
// Web Audio API — no music, no instruments
// All sounds are natural or mechanical
// ============================================

export function createSoundSystem() {
  let ctx = null
  let initialized = false

  // Master gain (volume control)
  let masterGain = null

  // Active sound nodes
  let windNode    = null
  let engineNode  = null
  let windGain    = null
  let engineGain  = null

  // ── Initialize AudioContext on first user gesture ──
  function init() {
    if (initialized) return
    initialized = true

    ctx = new (window.AudioContext || window.webkitAudioContext)()

    masterGain = ctx.createGain()
    masterGain.gain.value = 0.7
    masterGain.connect(ctx.destination)

    startWind()
    startEngine()
  }

  // ============================================
  // WIND — gentle natural breeze loop
  // ============================================

  function startWind() {
    // White noise source
    const bufferSize = ctx.sampleRate * 3
    const buffer     = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data       = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1)
    }

    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop   = true

    // Low pass filter — makes it sound like wind not static
    const lowpass = ctx.createBiquadFilter()
    lowpass.type            = 'lowpass'
    lowpass.frequency.value = 400
    lowpass.Q.value         = 0.5

    // High pass to remove rumble
    const highpass = ctx.createBiquadFilter()
    highpass.type            = 'highpass'
    highpass.frequency.value = 80

    windGain = ctx.createGain()
    windGain.gain.value = 0.08

    source.connect(lowpass)
    lowpass.connect(highpass)
    highpass.connect(windGain)
    windGain.connect(masterGain)
    source.start()

    windNode = source

    // Wind slowly swells and fades naturally
    swellWind()
  }

  function swellWind() {
    if (!windGain) return
    const duration = 4 + Math.random() * 6
    const target   = 0.04 + Math.random() * 0.1

    windGain.gain.linearRampToValueAtTime(
      target,
      ctx.currentTime + duration
    )
    setTimeout(swellWind, duration * 1000)
  }

  // ============================================
  // ENGINE HUM — low mechanical car hum
  // ============================================

  function startEngine() {
    // Low oscillator simulates engine idle
    const osc1 = ctx.createOscillator()
    osc1.type            = 'sawtooth'
    osc1.frequency.value = 42  // very low rumble

    const osc2 = ctx.createOscillator()
    osc2.type            = 'sine'
    osc2.frequency.value = 48

    // Low pass to make it a rumble not a buzz
    const filter = ctx.createBiquadFilter()
    filter.type            = 'lowpass'
    filter.frequency.value = 120
    filter.Q.value         = 1.2

    // Slight wavering — engine irregularity
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 3.5
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 2
    lfo.connect(lfoGain)
    lfoGain.connect(osc1.frequency)

    engineGain = ctx.createGain()
    engineGain.gain.value = 0.04

    osc1.connect(filter)
    osc2.connect(filter)
    filter.connect(engineGain)
    engineGain.connect(masterGain)

    osc1.start()
    osc2.start()
    lfo.start()

    engineNode = { osc1, osc2, lfo }
  }

  // ============================================
  // PAGE TURN — soft paper rustle
  // ============================================

  function playPageTurn() {
    if (!ctx) return

    const bufferSize = ctx.sampleRate * 0.18
    const buffer     = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data       = buffer.getChannelData(0)

    // Short burst of shaped noise = paper rustle
    for (let i = 0; i < bufferSize; i++) {
      const t        = i / bufferSize
      const envelope = Math.sin(t * Math.PI)   // fade in + out
      data[i]        = (Math.random() * 2 - 1) * envelope * 0.9
    }

    const source = ctx.createBufferSource()
    source.buffer = buffer

    // Band pass — paper has a specific frequency range
    const band = ctx.createBiquadFilter()
    band.type            = 'bandpass'
    band.frequency.value = 3000
    band.Q.value         = 0.8

    const gain = ctx.createGain()
    gain.gain.value = 0.35

    source.connect(band)
    band.connect(gain)
    gain.connect(masterGain)
    source.start()
  }

  // ============================================
  // ARRIVAL TONE — pure sine wave bell
  // Halal: pure tone, no musical instrument sample
  // ============================================

  function playArrivalTone() {
    if (!ctx) return

    // Two pure sine tones — harmonious interval
    const freqs = [528, 396]

    freqs.forEach((freq, i) => {
      const osc  = ctx.createOscillator()
      osc.type   = 'sine'
      osc.frequency.value = freq

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0, ctx.currentTime)
      gain.gain.linearRampToValueAtTime(
        0.12,
        ctx.currentTime + 0.05
      )
      // Long natural decay — like a resonant surface
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + 2.5 + i * 0.4
      )

      osc.connect(gain)
      gain.connect(masterGain)
      osc.start(ctx.currentTime + i * 0.08)
      osc.stop(ctx.currentTime + 3)
    })
  }

  // ============================================
  // LEAVES RUSTLE — trees in wind
  // ============================================

  function playLeafRustle() {
    if (!ctx) return

    const bufferSize = ctx.sampleRate * 0.4
    const buffer     = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data       = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      const t        = i / bufferSize
      const envelope = Math.pow(Math.sin(t * Math.PI), 0.4)
      data[i]        = (Math.random() * 2 - 1) * envelope
    }

    const source  = ctx.createBufferSource()
    source.buffer = buffer

    const high = ctx.createBiquadFilter()
    high.type            = 'highpass'
    high.frequency.value = 2000

    const gain = ctx.createGain()
    gain.gain.value = 0.15

    source.connect(high)
    high.connect(gain)
    gain.connect(masterGain)
    source.start()
  }

  // ============================================
  // ENGINE SPEED — pitch up when driving
  // ============================================

  function setEngineSpeed(speed) {
    if (!ctx || !engineNode) return

    // Speed 0 = idle (42hz), Speed max = higher (80hz)
    const baseFreq    = 42
    const maxFreq     = 82
    const targetFreq  = baseFreq + speed * (maxFreq - baseFreq)
    const targetVol   = 0.03 + speed * 0.05

    engineNode.osc1.frequency.linearRampToValueAtTime(
      targetFreq,
      ctx.currentTime + 0.1
    )
    engineNode.osc2.frequency.linearRampToValueAtTime(
      targetFreq * 1.15,
      ctx.currentTime + 0.1
    )
    engineGain.gain.linearRampToValueAtTime(
      targetVol,
      ctx.currentTime + 0.1
    )
  }

  // ============================================
  // WIND SPEED — stronger when driving fast
  // ============================================

  function setWindSpeed(speed) {
    if (!ctx || !windGain) return
    const target = 0.05 + speed * 0.12
    windGain.gain.linearRampToValueAtTime(
      target,
      ctx.currentTime + 0.3
    )
  }

  // ============================================
  // PUBLIC API
  // ============================================

  return {
    // Call on first user click to unlock AudioContext
    init,

    // Update every frame with current car speed (0 to 1)
    update(normalizedSpeed) {
      if (!initialized) return
      setEngineSpeed(normalizedSpeed)
      setWindSpeed(normalizedSpeed)
    },

    // Call when arriving at masjid
    onArrive() {
      if (!initialized) init()
      playArrivalTone()
    },

    // Call when opening parchment page
    onPageOpen() {
      if (!initialized) init()
      playPageTurn()
    },

    // Call when closing parchment page
    onPageClose() {
      if (!initialized) init()
      playPageTurn()
    },

    // Call when passing trees
    onPassTree() {
      if (!initialized) init()
      if (Math.random() > 0.85) playLeafRustle()
    },
  }
}