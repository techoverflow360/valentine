import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

const ProposalModal = ({ onAccept, stage = 1 }) => {
  const [attempts, setAttempts] = useState(0)
  const [buttonPos, setButtonPos] = useState({ x: 0, y: 0 })
  const noButtonRef = useRef(null)
  const resetTimeoutRef = useRef(null)

  const stageContent = {
    1: {
      emoji: '💍',
      question: 'Will you be my forever?',
      description: 'From the first moment I saw you, I knew you were the one. Will you make me the happiest person alive?',
      messages: [
        "Hey! Come back here! 😄",
        "You can't catch me! 😜",
        "Still trying? 😆",
        "Just click Yes already! 💕"
      ]
    },
    2: {
      emoji: '💑',
      question: 'Will you truly marry me, my love?',
      description: 'I promise to cherish every moment with you, to hold your hand through all of life\'s adventures, and to love you endlessly. Will you please marry me for sure?',
      messages: [
        "Don't be shy now! 😊",
        "You know you want to! 💕",
        "I'm waiting for you! 💖",
        "Please say yes! 🥺"
      ]
    },
    3: {
      emoji: '👶',
      question: 'Will you be the mother of our beautiful children?',
      description: 'Together we will create a family filled with love, laughter, and endless joy. Will you bless me by becoming the wonderful mother of our children and building our dream life together?',
      messages: [
        "Our future awaits! 👪",
        "Can you imagine it? 💕",
        "We'll be amazing parents! 😊",
        "Say yes to our family! 💖"
      ]
    }
  }

  const content = stageContent[stage]

  const moveButton = () => {
    setAttempts((prev) => prev + 1)

    // Clear existing timeout
    if (resetTimeoutRef.current) {
      clearTimeout(resetTimeoutRef.current)
    }

    // Random position within larger boundaries (600px x 400px)
    const newX = (Math.random() - 0.5) * 600
    const newY = (Math.random() - 0.5) * 400
    setButtonPos({ x: newX, y: newY })

    // Auto-return to original position after 5 seconds
    resetTimeoutRef.current = setTimeout(() => {
      setButtonPos({ x: 0, y: 0 })
    }, 5000)
  }

  const handleYes = () => {
    if (resetTimeoutRef.current) {
      clearTimeout(resetTimeoutRef.current)
    }
    onAccept()
  }

  // Reset button position when stage changes
  useEffect(() => {
    setButtonPos({ x: 0, y: 0 })
    setAttempts(0)
    if (resetTimeoutRef.current) {
      clearTimeout(resetTimeoutRef.current)
    }
  }, [stage])

  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current)
      }
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -2000 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
    >
      <motion.div
        key={stage}
        initial={{ y: -1000, rotate: 0 }}
        animate={{ 
          y: [0, -50, 0, -30, 0, -10, 0],
          rotate: [0, 5, -5, 3, -3, 0]
        }}
        exit={{ opacity: 0, x: -2000, rotate: -180 }}
        transition={{ 
          duration: 0.8,
          times: [0, 0.2, 0.4, 0.6, 0.75, 0.9, 1],
          ease: "easeOut"
        }}
        className="glass bg-white/20 p-8 md:p-12 rounded-3xl shadow-2xl max-w-lg w-full relative overflow-visible"
      >
        {/* Glowing border effect */}
        <div className="absolute inset-0 rounded-3xl animate-glow pointer-events-none" />

        {/* Content */}
        <div className="relative z-10">
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              repeatDelay: 2,
            }}
            className="text-7xl md:text-8xl text-center mb-6"
          >
            {content.emoji}
          </motion.div>

          <h2 className="text-3xl md:text-5xl font-romantic text-white text-center mb-8 text-glow">
            {content.question}
          </h2>

          <p className="text-lg md:text-xl font-elegant text-white/90 text-center mb-10">
            {content.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Yes Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleYes}
              className="px-12 py-4 bg-gradient-to-r from-deep-rose to-blush-pink text-white font-bold text-xl rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 animate-pulse-slow"
            >
              Yes! 💖
            </motion.button>

            {/* No Button (escaping forever) */}
            <motion.button
              ref={noButtonRef}
              animate={{
                x: buttonPos.x,
                y: buttonPos.y,
              }}
              transition={{ type: "spring", stiffness: 800, damping: 20 }}
              onMouseEnter={moveButton}
              onTouchStart={moveButton}
              className="px-8 py-4 bg-gray-400/50 text-white font-bold text-xl rounded-full shadow-lg relative z-50"
            >
              Let me think 🤔
            </motion.button>
          </div>

          {/* Dynamic message based on attempts */}
          {attempts > 0 && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-white mt-6 font-romantic text-2xl md:text-3xl text-glow"
            >
              {attempts < 5 && content.messages[0]}
              {attempts >= 5 && attempts < 10 && content.messages[1]}
              {attempts >= 10 && attempts < 15 && content.messages[2]}
              {attempts >= 15 && content.messages[3]}
            </motion.p>
          )}
        </div>

        {/* Floating hearts */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            initial={{
              x: Math.random() * 100 + '%',
              y: '100%',
              opacity: 0,
            }}
            animate={{
              y: '-100%',
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            💕
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default ProposalModal
