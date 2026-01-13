// Piano note frequencies (in Hz) for each key
const noteFrequencies: { [key: string]: number } = {
  Q: 261.63, // C4
  W: 277.18, // C#4
  E: 293.66, // D4
  R: 311.13, // D#4
  T: 329.63, // E4
  Y: 349.23, // F4
  U: 369.99, // F#4
  I: 392.00, // G4
  O: 415.30, // G#4
  P: 440.00, // A4
  A: 466.16, // A#4
  S: 493.88, // B4
  D: 523.25, // C5
  F: 554.37, // C#5
  G: 587.33, // D5
  H: 622.25, // D#5
  J: 659.25, // E5
  K: 698.46, // F5
  L: 739.99, // F#5
  Z: 783.99, // G5
  X: 830.61, // G#5
  C: 880.00, // A5
  V: 932.33, // A#5
  B: 987.77, // B5
  N: 1046.50, // C6
  M: 1108.73, // C#6
}

// Create audio context (singleton)
let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  }
  return audioContext
}

// Generate a piano-like tone using multiple harmonics
export function playPianoSound(letter: string) {
  const frequency = noteFrequencies[letter.toUpperCase()]
  if (!frequency) return

  try {
    const ctx = getAudioContext()
    
    // Create oscillator for the fundamental frequency
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()
    
    // Connect oscillator to gain node, then to destination
    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)
    
    // Set oscillator type to 'sine' for a smoother piano-like sound
    oscillator.type = 'sine'
    oscillator.frequency.value = frequency
    
    // Create an envelope for the sound (attack, decay, sustain, release)
    const now = ctx.currentTime
    const attackTime = 0.01
    const decayTime = 0.1
    const sustainLevel = 0.3
    const releaseTime = 0.3
    
    // Set gain envelope (ADSR)
    gainNode.gain.setValueAtTime(0, now)
    gainNode.gain.linearRampToValueAtTime(0.3, now + attackTime) // Attack
    gainNode.gain.linearRampToValueAtTime(sustainLevel, now + attackTime + decayTime) // Decay
    gainNode.gain.setValueAtTime(sustainLevel, now + attackTime + decayTime + 0.1) // Sustain
    gainNode.gain.linearRampToValueAtTime(0, now + attackTime + decayTime + 0.1 + releaseTime) // Release
    
    // Start and stop the oscillator
    oscillator.start(now)
    oscillator.stop(now + attackTime + decayTime + 0.1 + releaseTime)
    
    // Add harmonics for richer piano sound
    const harmonics = [2, 3, 4] // 2nd, 3rd, 4th harmonics
    harmonics.forEach((harmonic, index) => {
      const harmonicOsc = ctx.createOscillator()
      const harmonicGain = ctx.createGain()
      
      harmonicOsc.connect(harmonicGain)
      harmonicGain.connect(ctx.destination)
      
      harmonicOsc.type = 'sine'
      harmonicOsc.frequency.value = frequency * harmonic
      
      // Lower volume for harmonics
      const harmonicVolume = 0.1 / (index + 1)
      
      harmonicGain.gain.setValueAtTime(0, now)
      harmonicGain.gain.linearRampToValueAtTime(harmonicVolume, now + attackTime)
      harmonicGain.gain.linearRampToValueAtTime(harmonicVolume * sustainLevel, now + attackTime + decayTime)
      harmonicGain.gain.setValueAtTime(harmonicVolume * sustainLevel, now + attackTime + decayTime + 0.1)
      harmonicGain.gain.linearRampToValueAtTime(0, now + attackTime + decayTime + 0.1 + releaseTime)
      
      harmonicOsc.start(now)
      harmonicOsc.stop(now + attackTime + decayTime + 0.1 + releaseTime)
    })
  } catch (error) {
    console.warn('Could not play piano sound:', error)
  }
}

