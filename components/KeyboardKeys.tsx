"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { playPianoSound } from "@/lib/utils/pianoSound"

interface Bubble {
  id: number
  letter: string
  x: number
  y: number
}

interface PianoKey {
  letter: string
  isBlack: boolean
}

// Piano keys layout - mapping letters to piano keys
const pianoKeys: PianoKey[] = [
  { letter: "Q", isBlack: false },
  { letter: "W", isBlack: true },
  { letter: "E", isBlack: false },
  { letter: "R", isBlack: true },
  { letter: "T", isBlack: false },
  { letter: "Y", isBlack: false },
  { letter: "U", isBlack: true },
  { letter: "I", isBlack: false },
  { letter: "O", isBlack: true },
  { letter: "P", isBlack: false },
  { letter: "A", isBlack: true },
  { letter: "S", isBlack: false },
  { letter: "D", isBlack: true },
  { letter: "F", isBlack: false },
  { letter: "G", isBlack: true },
  { letter: "H", isBlack: false },
  { letter: "J", isBlack: true },
  { letter: "K", isBlack: false },
  { letter: "L", isBlack: true },
  { letter: "Z", isBlack: false },
  { letter: "X", isBlack: true },
  { letter: "C", isBlack: false },
  { letter: "V", isBlack: true },
  { letter: "B", isBlack: false },
  { letter: "N", isBlack: true },
  { letter: "M", isBlack: false },
]

export function KeyboardKeys() {
  const [pressedKey, setPressedKey] = useState<string | null>(null)
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const keyRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({})

  const triggerKeyPress = (letter: string) => {
    setPressedKey(letter)

    // Play piano sound
    playPianoSound(letter)

    // Get button position relative to viewport for bubble placement
    const button = keyRefs.current[letter]
    if (button) {
      const rect = button.getBoundingClientRect()
      const bubble: Bubble = {
        id: Date.now() + Math.random(),
        letter,
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      }
      setBubbles((prev) => [...prev, bubble])

      // Remove bubble after animation
      setTimeout(() => {
        setBubbles((prev) => prev.filter((b) => b.id !== bubble.id))
      }, 3000)
    }

    // Reset pressed key after animation
    setTimeout(() => {
      setPressedKey(null)
    }, 300)
  }

  const handleKeyClick = (letter: string, event: React.MouseEvent<HTMLButtonElement>) => {
    triggerKeyPress(letter)
  }

  // Listen for keyboard key presses
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const pressedLetter = event.key.toUpperCase()
      
      // Check if the pressed key exists in our piano keys
      const keyExists = pianoKeys.some((key) => key.letter === pressedLetter)
      
      if (keyExists) {
        // Prevent default behavior for these keys
        event.preventDefault()
        triggerKeyPress(pressedLetter)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  return (
    <>
      <div className="mt-6 flex items-end justify-center gap-0.5 h-24 relative">
        {pianoKeys.map((key) => (
          <motion.button
            key={key.letter}
            ref={(el) => {
              keyRefs.current[key.letter] = el
            }}
            onClick={(e) => handleKeyClick(key.letter, e)}
            onMouseEnter={() => !pressedKey && setPressedKey(key.letter)}
            onMouseLeave={() => !pressedKey && setPressedKey(null)}
            whileHover={{ scale: pressedKey ? 1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              scale: pressedKey === key.letter ? 0.95 : 1,
              y: pressedKey === key.letter ? 2 : 0,
            }}
            transition={{ duration: 0.1 }}
            className={`
              relative transition-all duration-150 cursor-pointer
              ${key.isBlack
                ? "bg-gradient-to-b from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 text-white text-xs w-8 h-16 z-10 -mx-1 rounded-b shadow-lg"
                : "bg-gradient-to-b from-white to-slate-50 hover:from-slate-100 hover:to-slate-200 text-slate-800 text-xs w-10 h-24 rounded-b border border-slate-300 shadow-md"
              }
              ${pressedKey === key.letter 
                ? key.isBlack 
                  ? "bg-gradient-to-b from-primary/80 to-primary/90" 
                  : "bg-gradient-to-b from-primary/20 to-primary/30"
                : ""
              }
            `}
            style={{
              boxShadow: pressedKey === key.letter
                ? key.isBlack
                  ? "0 6px 12px rgba(59, 130, 246, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.1)"
                  : "0 6px 12px rgba(59, 130, 246, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.3)"
                : key.isBlack
                  ? "0 2px 4px rgba(0, 0, 0, 0.3)"
                  : "0 2px 4px rgba(0, 0, 0, 0.1)",
            }}
            aria-label={`Press ${key.letter} key`}
          >
            <span className={`absolute bottom-2 left-1/2 -translate-x-1/2 font-semibold transition-colors ${
              pressedKey === key.letter ? "text-white" : ""
            }`}>
              {key.letter}
            </span>
            {pressedKey === key.letter && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                exit={{ scale: 0 }}
                className="absolute inset-0 bg-primary/20 rounded-b"
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Bubbles showing pressed letters in background */}
      <AnimatePresence>
        {bubbles.map((bubble) => {
          const randomX = (Math.random() - 0.5) * 300
          const randomY = -150 - Math.random() * 100
          
          return (
            <motion.div
              key={bubble.id}
              initial={{ 
                opacity: 0, 
                scale: 0,
                x: bubble.x,
                y: bubble.y,
              }}
              animate={{
                opacity: [0, 1, 1, 0.8, 0],
                scale: [0, 1.4, 1.3, 1.1, 0.9],
                x: bubble.x + randomX,
                y: bubble.y + randomY,
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ 
                duration: 3, 
                ease: [0.34, 1.56, 0.64, 1], // Custom easing for pop effect
                times: [0, 0.2, 0.5, 0.8, 1],
              }}
              className="fixed pointer-events-none z-40"
              style={{
                transform: "translate(-50%, -50%)",
              }}
            >
              {/* Outer glow bubble */}
              <motion.div
                animate={{
                  scale: [1, 1.5, 1.3],
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 bg-primary/40 rounded-full blur-2xl -z-10"
                style={{ width: "250%", height: "250%", left: "-75%", top: "-75%" }}
              />

              {/* Main bubble with shimmer */}
              <div className="relative bg-gradient-to-br from-primary/70 via-purple-500/70 to-pink-500/70 backdrop-blur-md border-2 border-primary/90 rounded-full w-20 h-20 flex items-center justify-center shadow-2xl overflow-hidden">
                {/* Shimmer effect */}
                <motion.div
                  animate={{
                    x: ["-100%", "200%"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-12"
                />
                <span className="relative text-white font-bold text-3xl z-10 drop-shadow-lg">
                  {bubble.letter}
                </span>
              </div>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </>
  )
}

