import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const CinematicEntry = ({ onComplete }) => {
  const [showText1, setShowText1] = useState(false)
  const [showText2, setShowText2] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Heartbeat sound effect simulation
    const audio = new Audio()
    // You can add a heartbeat sound file here

    const timer1 = setTimeout(() => setShowText1(true), 1000)
    const timer2 = setTimeout(() => setShowText2(true), 3000)
    const timer3 = setTimeout(() => {
      setFadeOut(true)
      setTimeout(onComplete, 1500)
    }, 6000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: fadeOut ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
    >
      {/* Particles background */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: Math.random(),
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="text-center z-10 px-4">
        {showText1 && (
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-romantic text-white mb-8 text-glow"
          >
            Some stories are written in the stars...
          </motion.h1>
        )}

        {showText2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-8xl"
          >
            <motion.span
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              💕
            </motion.span>
          </motion.div>
        )}
      </div>

      {/* Heartbeat pulse effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          backgroundColor: ['rgba(255,77,109,0)', 'rgba(255,77,109,0.05)', 'rgba(255,77,109,0)'],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  )
}

export default CinematicEntry
