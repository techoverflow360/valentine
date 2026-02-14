import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import SwiperCore, { EffectCoverflow, Autoplay, Pagination } from 'swiper'
import { useState, useRef, useEffect } from 'react'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'

// Import images
import randomClicks from '../images/Random Clicks.jpg'
import ourHug from '../images/Our Hug.jpg'
import ourSmilingFace from '../images/Our Smiling Face.jpg'
import handsLocked from '../images/Hands Locked.jpg'
import ourHeart from '../images/Our Heart.jpg'
import jaanuForeheadKiss from '../images/Jaanu Forehead kiss.jpg'
import mineForeheadKiss from '../images/Mine Forehead kiss.jpg'
import eyesLocked from '../images/Eyes Locked.jpg'
import ourLove from '../images/Our Love.jpg'
import firstDinner from '../images/First Dinner.jpg'

SwiperCore.use([EffectCoverflow, Autoplay, Pagination])

const LoveGallery = () => {
  const [hoveredSlide, setHoveredSlide] = useState(null)
  const [isInView, setIsInView] = useState(false)
  const swiperRef = useRef(null)
  const sectionRef = useRef(null)

  // You can replace these with actual photos
  const memories = [
    {
      id: 1,
      title: 'Random Clicks',
      image: randomClicks
    },
    {
      id: 2,
      title: 'Our Hug',
      image: ourHug
    },
    {
      id: 3,
      title: 'Our Smiling Face',
      image: ourSmilingFace
    },
    {
      id: 4,
      title: 'Hands Locked',
      image: handsLocked
    },
    {
      id: 5,
      title: 'Our Heart',
      image: ourHeart
    },
    {
      id: 6,
      title: 'Jaanu Forehead kiss',
      image: jaanuForeheadKiss
    },
    {
      id: 7,
      title: 'Mine Forehead kiss',
      image: mineForeheadKiss
    },
    {
      id: 8,
      title: 'Eyes Locked',
      image: eyesLocked
    },
    {
      id: 9,
      title: 'Our Love',
      image: ourLove
    },
    {
      id: 10,
      title: 'First Dinner',
      image: firstDinner
    }
  ]

  const handleSlideClick = (index) => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideTo(index)
    }
  }

  const handleMouseEnter = (index) => {
    setHoveredSlide(index)
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.stop()
    }
  }

  const handleMouseLeave = () => {
    setHoveredSlide(null)
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.start()
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView) {
          setIsInView(true)
          if (swiperRef.current && swiperRef.current.swiper) {
            swiperRef.current.swiper.autoplay.start()
          }
        } else if (!entry.isIntersecting && isInView) {
          if (swiperRef.current && swiperRef.current.swiper) {
            swiperRef.current.swiper.autoplay.stop()
          }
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
  }, [isInView])

  return (
    <section ref={sectionRef} className="min-h-screen bg-gradient-to-br from-soft-pink via-lavender to-blush-pink py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-5xl md:text-7xl font-romantic text-deep-rose text-center mb-4 text-glow">
          Our Love Story 💕
        </h2>
        <p className="text-xl md:text-2xl font-elegant text-white text-center mb-16 text-shadow">
          Every moment with you is a treasure
        </p>

        {/* Swiper Gallery */}
        <div className="mb-12 overflow-visible">
          <Swiper
            ref={swiperRef}
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            className="mySwiper !overflow-visible"
          >
            {memories.map((memory, index) => (
              <SwiperSlide key={memory.id} className="!w-80 md:!w-96 !overflow-visible">
                <motion.div
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                  animate={{
                    scale: hoveredSlide === index ? 1.5 : 1,
                    zIndex: hoveredSlide === index ? 50 : 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20
                  }}
                  className={`glass rounded-2xl shadow-2xl h-96 relative group border-2 overflow-hidden p-1 ${
                    hoveredSlide === index ? 'border-deep-rose ring-4 ring-deep-rose ring-offset-4 ring-offset-white/20' : 'border-white/50'
                  }`}
                  style={{
                    boxShadow: hoveredSlide === index 
                      ? '0 25px 50px -12px rgba(255, 77, 109, 0.5), 0 0 30px rgba(255, 77, 109, 0.3)' 
                      : undefined
                  }}
                >
                  {/* Actual images */}
                  <img 
                    src={memory.image} 
                    alt={memory.title}
                    className="w-full h-full object-contain rounded-xl bg-black/10"
                  />

                  {/* Overlay */}
                  <div className={`absolute inset-1 bg-black/40 ${
                    hoveredSlide === index ? 'opacity-100' : 'opacity-0'
                  } transition-opacity duration-300 flex flex-col items-center justify-center p-6 rounded-xl`}>
                    <h3 className="text-3xl font-romantic text-white mb-2 text-glow">
                      {memory.title}
                    </h3>
                  </div>

                  {/* Always visible caption */}
                  <div className="absolute bottom-1 left-1 right-1 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-xl">
                    <h3 className="text-2xl font-romantic text-white text-shadow">
                      {memory.title}
                    </h3>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Timeline - Now with clickable buttons */}
        <div className="flex flex-wrap justify-center gap-2 mt-16">
          {memories.map((memory, index) => (
            <motion.button
              key={memory.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => handleSlideClick(index)}
              className="glass px-6 py-3 rounded-full backdrop-blur-lg hover:bg-deep-rose/30 transition-all duration-300 cursor-pointer"
            >
              <span className="text-white font-elegant text-lg">{memory.title}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default LoveGallery
