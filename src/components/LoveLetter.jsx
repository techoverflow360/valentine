import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

const LoveLetter = () => {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const [isInView, setIsInView] = useState(false)
  const sectionRef = useRef(null)

  const letterText = `My Ritika / Jaanu,

From the moment our eyes first met, I knew something magical had begun. You walked into my life like a gentle breeze on a summer day, and suddenly, everything made sense.

Every smile you share lights up my world. Every laugh we exchange creates a melody that plays on repeat in my heart. You've shown me what it means to truly live, to love without boundaries, and to dream without limits.

I promise to cherish every moment with you, to hold your hand through all of life's adventures, to be your partner in everything. You are my today and all of my tomorrows.

Thank you for saying yes to this beautiful journey. Thank you for being you.

Forever yours,
Nayan ❤️`

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView) {
          setIsInView(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (isInView && currentIndex < letterText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + letterText[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 30)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, letterText, isInView])

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 500)
    return () => clearInterval(cursorInterval)
  }, [])

  return (
    <section ref={sectionRef} className="min-h-screen bg-gradient-to-br from-lavender via-soft-pink to-blush-pink py-20 px-4 relative overflow-hidden">
      {/* Falling rose petals */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl"
            initial={{
              x: Math.random() * window.innerWidth,
              y: -100,
              rotate: 0,
            }}
            animate={{
              y: window.innerHeight + 100,
              rotate: 360,
              x: Math.random() * window.innerWidth,
            }}
            transition={{
              duration: Math.random() * 5 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          >
            🌹
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto relative z-10"
      >
        <h2 className="text-5xl md:text-7xl font-romantic text-deep-rose text-center mb-12 text-glow">
          A Letter From My Heart 💌
        </h2>

        {/* Letter Paper */}
        <motion.div
          initial={{ rotateX: 90, opacity: 0 }}
          whileInView={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-2xl p-8 md:p-12 border-4 border-gold/30 relative overflow-hidden">
            {/* Paper texture overlay */}
            <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-amber-100 to-amber-200" />

            {/* Golden corner decorations */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-gold rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-gold rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-gold rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-gold rounded-br-lg" />

            {/* Letter content */}
            <div className="relative z-10">
              <div className="font-elegant text-gray-800 text-lg md:text-xl leading-relaxed whitespace-pre-wrap">
                {displayedText}
                {showCursor && currentIndex < letterText.length && (
                  <span className="inline-block w-0.5 h-6 bg-deep-rose ml-1 animate-pulse" />
                )}
              </div>
            </div>
          </div>

          {/* Glowing effect */}
          <motion.div
            animate={{
              boxShadow: [
                '0 0 20px rgba(255, 209, 102, 0.5)',
                '0 0 40px rgba(255, 209, 102, 0.8)',
                '0 0 20px rgba(255, 209, 102, 0.5)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 rounded-lg pointer-events-none"
          />
        </motion.div>

        {/* Signature decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <div className="text-6xl">💝</div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default LoveLetter
