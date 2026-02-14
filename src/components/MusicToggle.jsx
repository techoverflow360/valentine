import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaMusic, FaVolumeMute } from 'react-icons/fa'

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(true)
  const audioRef = useRef(null)
  const hasAttemptedPlay = useRef(false)

  // Play romantic music automatically
  useEffect(() => {
    audioRef.current = new Audio('/romantic-music.mp3')
    audioRef.current.loop = true
    audioRef.current.volume = 0.3
    
    // Function to play audio
    const attemptPlay = () => {
      if (hasAttemptedPlay.current) return
      
      audioRef.current.volume = 0.3 // Ensure volume is set
      audioRef.current.play()
        .then(() => {
          console.log('Music playing with volume:', audioRef.current.volume)
          audioRef.current.volume = 0.3 // Set again after play starts
          setIsPlaying(true)
          hasAttemptedPlay.current = true
        })
        .catch(() => {
          // Autoplay blocked - retry on any user action
          if (!hasAttemptedPlay.current) {
            const tryPlay = () => {
              audioRef.current.volume = 0.3
              audioRef.current.play()
                .then(() => {
                  audioRef.current.volume = 0.3
                  setIsPlaying(true)
                  hasAttemptedPlay.current = true
                })
                .catch(() => {})
            }
            
            // Listen for ANY user interaction
            document.body.addEventListener('click', tryPlay, { once: true })
            document.body.addEventListener('touchstart', tryPlay, { once: true })
            document.body.addEventListener('keydown', tryPlay, { once: true })
          }
        })
    }
    
    // Try immediately and keep trying
    attemptPlay()
    const interval = setInterval(() => {
      if (!hasAttemptedPlay.current) attemptPlay()
    }, 100)
    
    setTimeout(() => clearInterval(interval), 3000)

    return () => {
      clearInterval(interval)
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.volume = 0 // Mute instead of pause
      } else {
        audioRef.current.volume = 0.3 // Unmute
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleMusic}
      className="fixed top-8 right-8 z-50 w-16 h-16 bg-gradient-to-br from-deep-rose to-blush-pink rounded-full shadow-2xl flex items-center justify-center text-white text-2xl hover:shadow-[0_0_30px_rgba(255,77,109,0.8)] transition-all duration-300"
      title={isPlaying ? 'Pause Music' : 'Play Music'}
    >
      <motion.div
        animate={{
          rotate: isPlaying ? 360 : 0,
        }}
        transition={{
          duration: 3,
          repeat: isPlaying ? Infinity : 0,
          ease: 'linear',
        }}
      >
        {isPlaying ? <FaMusic /> : <FaVolumeMute />}
      </motion.div>

      {/* Pulsing ring when playing */}
      {isPlaying && (
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-white"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.8, 0, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      )}
    </motion.button>
  )
}

export default MusicToggle
