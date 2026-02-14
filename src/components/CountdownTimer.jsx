import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const CountdownTimer = () => {
  // Set the start date of your love story (Oct 30, 2013, 10:00 AM)
  const startDate = new Date(2013, 9, 30, 10, 0, 0) // Oct 30, 2013, 10:00 AM

  const [timeElapsed, setTimeElapsed] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeElapsed = () => {
      const now = new Date()
      const start = new Date(startDate)
      
      let years = now.getFullYear() - start.getFullYear()
      let months = now.getMonth() - start.getMonth()
      let days = now.getDate() - start.getDate()
      let hours = now.getHours() - start.getHours()
      let minutes = now.getMinutes() - start.getMinutes()
      let seconds = now.getSeconds() - start.getSeconds()

      // Adjust for negative values
      if (seconds < 0) {
        seconds += 60
        minutes--
      }
      if (minutes < 0) {
        minutes += 60
        hours--
      }
      if (hours < 0) {
        hours += 24
        days--
      }
      if (days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0)
        days += prevMonth.getDate()
        months--
      }
      if (months < 0) {
        months += 12
        years--
      }

      setTimeElapsed({
        years,
        months,
        days,
        hours,
        minutes,
        seconds,
      })
    }

    calculateTimeElapsed()
    const timer = setInterval(calculateTimeElapsed, 1000)

    return () => clearInterval(timer)
  }, [])

  const TimeUnit = ({ value, label }) => (
    <motion.div
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 200 }}
      viewport={{ once: true }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="w-24 h-24 md:w-32 md:h-32 glass bg-white/20 rounded-2xl flex items-center justify-center mb-4 shadow-2xl relative overflow-hidden"
      >
        {/* Glowing background */}
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-gradient-to-br from-deep-rose to-blush-pink"
        />

        <span className="text-4xl md:text-5xl font-bold text-white relative z-10 text-glow">
          {String(value).padStart(2, '0')}
        </span>
      </motion.div>
      <span className="text-xl md:text-2xl font-elegant text-white text-shadow">
        {label}
      </span>
    </motion.div>
  )

  return (
    <section className="min-h-screen bg-gradient-to-br from-deep-rose via-blush-pink to-lavender py-20 px-4 relative overflow-hidden">
      {/* Heartbeat pulse background */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="text-[500px] opacity-10">💖</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto text-center relative z-10"
      >
        <motion.h2
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-5xl md:text-7xl font-romantic text-white text-center mb-6 text-glow"
        >
          Our Forever Love Journey Started From
        </motion.h2>

        <p className="text-xl md:text-2xl font-elegant text-white/90 mb-16 text-shadow">
          Since October 30, 2013 ✨
        </p>

        {/* Countdown Display */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
          <TimeUnit value={timeElapsed.years} label="Years" />
          <TimeUnit value={timeElapsed.months} label="Months" />
          <TimeUnit value={timeElapsed.days} label="Days" />
          <TimeUnit value={timeElapsed.hours} label="Hours" />
          <TimeUnit value={timeElapsed.minutes} label="Minutes" />
          <TimeUnit value={timeElapsed.seconds} label="Seconds" />
        </div>

        {/* Heartbeat animation */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-8xl"
        >
          💕
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-romantic text-white mt-8 text-glow"
        >
          Every second together makes our love stronger
        </motion.p>

        {/* Floating hearts */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-3xl"
              initial={{
                x: Math.random() * window.innerWidth,
                y: window.innerHeight + 50,
              }}
              animate={{
                y: -50,
                x: Math.random() * window.innerWidth,
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "linear",
              }}
            >
              {['💕', '❤️', '💖', '💗', '💝'][Math.floor(Math.random() * 5)]}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default CountdownTimer
