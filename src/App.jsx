import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CinematicEntry from './components/CinematicEntry'
import ProposalModal from './components/ProposalModal'
import ChildrenModal from './components/ChildrenModal'
import LoveGallery from './components/LoveGallery'
import LoveLetter from './components/LoveLetter'
import CountdownTimer from './components/CountdownTimer'
import FloatingHearts from './components/FloatingHearts'
import CursorGlow from './components/CursorGlow'
import MusicToggle from './components/MusicToggle'
import Confetti from 'react-confetti'

function App() {
  const [showEntry, setShowEntry] = useState(true)
  const [showProposal, setShowProposal] = useState(false)
  const [proposalStage, setProposalStage] = useState(1) // 1, 2, 3
  const [showChildrenModal, setShowChildrenModal] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleEntryComplete = () => {
    setShowEntry(false)
    setTimeout(() => setShowProposal(true), 500)
  }

  const handleStageAccept = () => {
    if (proposalStage < 3) {
      setProposalStage(proposalStage + 1)
    } else {
      // Stage 3 accepted, hide proposal and show children modal
      setShowProposal(false)
      setTimeout(() => {
        setShowChildrenModal(true)
      }, 300)
    }
  }

  const handleChildrenSelect = (count) => {
    setShowChildrenModal(false)
    setAccepted(true)
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 8000)
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Cursor Glow Effect */}
      <CursorGlow />

      {/* Floating Hearts Background */}
      <FloatingHearts />

      {/* Music Toggle */}
      <MusicToggle />

      {/* Confetti */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={500}
          recycle={true}
          colors={['#ff4d6d', '#ff8fa3', '#ffc2d1', '#cdb4db', '#ffd166']}
        />
      )}

      {/* Cinematic Entry */}
      <AnimatePresence>
        {showEntry && <CinematicEntry onComplete={handleEntryComplete} />}
      </AnimatePresence>

      {/* Proposal Modal */}
      <AnimatePresence>
        {showProposal && (
          <ProposalModal 
            onAccept={handleStageAccept} 
            stage={proposalStage}
          />
        )}
      </AnimatePresence>

      {/* Children Selection Modal */}
      <AnimatePresence mode="wait">
        {showChildrenModal && (
          <ChildrenModal onSelect={handleChildrenSelect} />
        )}
      </AnimatePresence>

      {/* Main Content */}
      {accepted && !showEntry && !showProposal && !showChildrenModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          {/* Hero Section */}
          <section className="min-h-screen flex items-center justify-center gradient-sunset relative overflow-hidden">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-center px-4"
            >
              <motion.h1
                className="text-6xl md:text-8xl font-romantic text-white text-glow mb-6"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                She Said YES! 💍
              </motion.h1>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-2xl md:text-4xl font-elegant text-white text-shadow"
              >
                Our Forever Begins Now ✨
              </motion.p>
            </motion.div>

            {/* Animated hearts */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-4xl"
                  initial={{
                    x: Math.random() * window.innerWidth,
                    y: window.innerHeight + 100,
                    opacity: 0.7,
                  }}
                  animate={{
                    y: -100,
                    opacity: [0.7, 1, 0],
                  }}
                  transition={{
                    duration: Math.random() * 3 + 4,
                    repeat: Infinity,
                    delay: Math.random() * 5,
                  }}
                >
                  💕
                </motion.div>
              ))}
            </div>
          </section>

          {/* Love Gallery */}
          <LoveGallery />

          {/* Love Letter */}
          <LoveLetter />

          {/* Countdown Timer */}
          <CountdownTimer />

          {/* Final Message */}
          <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-deep-rose via-blush-pink to-lavender relative">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="text-center px-4"
            >
              <h2 className="text-5xl md:text-7xl font-romantic text-white text-glow mb-8">
                Forever Starts With You
              </h2>
              <p className="text-xl md:text-2xl font-elegant text-white max-w-2xl mx-auto leading-relaxed">
                From the first moment I saw you, I knew you were someone special. 
                Thank you for saying yes to this beautiful journey together. 
                Here's to our forever. ❤️
              </p>
              
              <motion.div
                className="mt-12 text-6xl"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                💖
              </motion.div>
            </motion.div>
          </section>
        </motion.div>
      )}
    </div>
  )
}

export default App
