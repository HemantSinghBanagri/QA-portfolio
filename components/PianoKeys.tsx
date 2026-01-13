"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface PianoKey {
  note: string
  section: string
  label: string
  isBlack?: boolean
}

const pianoKeys: PianoKey[] = [
  { note: "C", section: "#hero", label: "Home", isBlack: false },
  { note: "C#", section: "#skills", label: "Skills", isBlack: true },
  { note: "D", section: "#projects", label: "Projects", isBlack: false },
  { note: "D#", section: "#artifacts", label: "Artifacts", isBlack: true },
  { note: "E", section: "#api-testing", label: "API", isBlack: false },
  { note: "F", section: "#agile", label: "Agile", isBlack: false },
  { note: "F#", section: "#experience", label: "Experience", isBlack: true },
  { note: "G", section: "#contact", label: "Contact", isBlack: false },
]

interface Bubble {
  id: number
  x: number
  y: number
  text: string
  opacity: number
}

export function PianoKeys() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const navRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const nav = document.querySelector("nav")
    if (!nav) return

    navRef.current = nav as HTMLElement

    const handleMouseEnter = () => setIsVisible(true)
    const handleMouseLeave = () => {
      setIsVisible(false)
      setActiveKey(null)
    }

    nav.addEventListener("mouseenter", handleMouseEnter)
    nav.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      nav.removeEventListener("mouseenter", handleMouseEnter)
      nav.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  const handleKeyClick = (key: PianoKey) => {
    setActiveKey(key.note)

    // Create bubble animation
    const bubble: Bubble = {
      id: Date.now() + Math.random(),
      x: window.innerWidth / 2,
      y: 100,
      text: key.label,
      opacity: 1,
    }
    setBubbles((prev) => [...prev, bubble])

    // Remove bubble after animation
    setTimeout(() => {
      setBubbles((prev) => prev.filter((b) => b.id !== bubble.id))
    }, 2500)

    // Reset active key after a short delay
    setTimeout(() => {
      setActiveKey(null)
    }, 200)

    // Scroll to section
    setTimeout(() => {
      const element = document.querySelector(key.section)
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }, 300)
  }

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t border-primary/20 shadow-2xl z-50"
            style={{ marginTop: "1px" }}
          >
            <div className="max-w-7xl mx-auto px-4 py-4">
              <div className="flex items-end justify-center gap-0.5 h-20 relative">
                {pianoKeys.map((key) => (
                  <motion.button
                    key={key.note}
                    onClick={() => handleKeyClick(key)}
                    onMouseEnter={() => setActiveKey(key.note)}
                    onMouseLeave={() => setActiveKey(null)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`
                      relative transition-all duration-150 cursor-pointer
                      ${key.isBlack
                        ? "bg-gradient-to-b from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 text-white text-xs w-8 h-12 z-10 -mx-1 rounded-b shadow-lg"
                        : "bg-gradient-to-b from-white to-slate-50 hover:from-slate-100 hover:to-slate-200 text-slate-800 text-xs w-10 h-20 rounded-b border border-slate-300 shadow-md"
                      }
                      ${activeKey === key.note 
                        ? key.isBlack 
                          ? "bg-gradient-to-b from-primary/80 to-primary/90" 
                          : "bg-gradient-to-b from-primary/20 to-primary/30"
                        : ""
                      }
                    `}
                    style={{
                      boxShadow: activeKey === key.note
                        ? key.isBlack
                          ? "0 6px 12px rgba(59, 130, 246, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.1)"
                          : "0 6px 12px rgba(59, 130, 246, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.3)"
                        : key.isBlack
                          ? "0 2px 4px rgba(0, 0, 0, 0.3)"
                          : "0 2px 4px rgba(0, 0, 0, 0.1)",
                    }}
                    aria-label={`Navigate to ${key.label}`}
                  >
                    <span className={`absolute bottom-2 left-1/2 -translate-x-1/2 font-semibold ${
                      activeKey === key.note ? "text-white" : ""
                    }`}>
                      {key.note}
                    </span>
                    {activeKey === key.note && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-bold text-primary whitespace-nowrap bg-background/90 px-2 py-1 rounded shadow-md"
                      >
                        {key.label}
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bubbles showing section names */}
      <AnimatePresence>
        {bubbles.map((bubble) => (
          <motion.div
            key={bubble.id}
            initial={{ opacity: 0, scale: 0, y: 80 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0, 1.3, 1.1, 0.9],
              y: -80,
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            className="fixed left-1/2 top-20 -translate-x-1/2 pointer-events-none z-[60]"
          >
            <div className="relative">
              {/* Outer glow bubble */}
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.6, 0.4],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 bg-primary/40 rounded-full blur-2xl -z-10"
                style={{ width: "150%", height: "150%", left: "-25%", top: "-25%" }}
              />
              
              {/* Main bubble with shimmer */}
              <div className="relative bg-gradient-to-br from-primary/50 via-purple-500/50 to-pink-500/50 backdrop-blur-md border-2 border-primary/70 rounded-full px-8 py-4 shadow-2xl overflow-hidden">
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
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
                />
                <span className="relative text-white font-bold text-lg whitespace-nowrap z-10 drop-shadow-lg">
                  {bubble.text}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  )
}

