import { motion } from 'framer-motion'
import { useState } from 'react'

const ChildrenModal = ({ onSelect }) => {
  const [selectedCount, setSelectedCount] = useState(null)
  const [showFinal, setShowFinal] = useState(false)

  const handleSelect = (count) => {
    setSelectedCount(count)
    setShowFinal(true)
  }

  const handleLetsGo = () => {
    if (selectedCount) {
      onSelect(selectedCount)
    }
  }

  if (showFinal) {
    return (
      <motion.div
        key="final-modal"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
      >
        <motion.div
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          className="glass bg-white/20 p-12 rounded-3xl shadow-2xl max-w-md w-full text-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              repeatDelay: 1
            }}
            className="text-8xl mb-6"
          >
            🎉
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-romantic text-white mb-4 text-glow">
            Wonderful Choice!
          </h2>
          <p className="text-2xl md:text-3xl font-elegant text-white/90 mb-8">
            {selectedCount} beautiful {selectedCount === 1 ? 'child' : 'children'} 💕
          </p>
          <motion.p
            animate={{
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
            className="text-xl font-romantic text-white text-glow mb-8"
          >
            Let's go into our world...
          </motion.p>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLetsGo}
            className="px-12 py-4 bg-gradient-to-r from-deep-rose to-blush-pink text-white font-bold text-2xl rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            Let's Go! 💖
          </motion.button>
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div
      key="selection-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
    >
      <motion.div
        initial={{ scale: 0, y: -100 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="glass bg-white/20 p-8 md:p-10 rounded-3xl shadow-2xl max-w-2xl w-full relative overflow-visible"
      >
        {/* Glowing border */}
        <div className="absolute inset-0 rounded-3xl animate-glow pointer-events-none" />

        <div className="relative z-10">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl text-center mb-6"
          >
            👶✨
          </motion.div>

          <h2 className="text-3xl md:text-4xl font-romantic text-white text-center mb-8 text-glow">
            How many children do you want?
          </h2>

          {/* Number circles */}
          <div className="grid grid-cols-5 md:grid-cols-6 gap-3 md:gap-4 mb-6">
            {[...Array(19)].map((_, i) => {
              const number = i + 2
              return (
                <motion.button
                  key={number}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSelect(number)}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-deep-rose to-blush-pink text-white font-bold text-lg md:text-xl shadow-lg hover:shadow-2xl transition-all duration-200 flex items-center justify-center relative overflow-hidden"
                >
                  <motion.div
                    whileHover={{
                      boxShadow: "0 0 20px rgba(255, 77, 109, 0.8)"
                    }}
                    className="absolute inset-0 rounded-full"
                  />
                  <span className="relative z-10">{number}</span>
                </motion.button>
              )
            })}
          </div>

          <motion.p
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-center text-white/80 font-elegant text-sm md:text-base"
          >
            Pick a number to start our beautiful family 💕
          </motion.p>
        </div>

        {/* Floating hearts */}
        {[...Array(8)].map((_, i) => (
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
              duration: Math.random() * 2 + 2,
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

export default ChildrenModal
