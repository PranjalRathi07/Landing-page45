import { useState, useEffect, useRef } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import heroImage from '../assets/hero_v2.png'

const IMAGES = [
  {
    url: heroImage,
    alt: 'Premium floodlit football stadium at night',
  },
  {
    url: 'https://images.unsplash.com/photo-1529908756515-831bd51fbb72?auto=format&fit=crop&w=2400&q=85',
    alt: 'Professional football turf under stadium lights',
  },
]

export function Hero() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % IMAGES.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? ['0%', '0%'] : ['0%', '32%'],
  )
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [1, 1.14],
  )
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35])

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 -z-20"
        style={{ y, scale, opacity }}
      >
        <AnimatePresence mode="popLayout">
          <motion.img
            key={index}
            src={IMAGES[index].url}
            alt={IMAGES[index].alt}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-[120%] w-full object-cover object-center"
            fetchPriority="high"
          />
        </AnimatePresence>
        <div
          className="absolute inset-0 bg-gradient-to-b from-matte/50 via-matte/75 to-matte"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-pitch-deep/80 via-transparent to-pitch-deep/60"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            background:
              'radial-gradient(ellipse 90% 60% at 50% 20%, rgba(212, 175, 55, 0.15), transparent 60%)',
          }}
          aria-hidden
        />
      </motion.div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold/95 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_#d4af37]" />
            Pro-grade surfaces
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Play Like a{' '}
            <span className="bg-gradient-to-r from-white via-white to-gold/90 bg-clip-text text-transparent">
              Pro
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/65 sm:text-xl">
            Book premium football turfs anytime, anywhere — floodlit pitches,
            FIFA-style quality, and instant checkout.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <motion.a
              href="#pricing"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 text-center text-sm font-semibold text-matte"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-gold via-gold-bright to-gold transition-opacity duration-300 group-hover:opacity-100" />
              <span
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  boxShadow: 'inset 0 0 40px rgba(255,255,255,0.35)',
                }}
              />
              <span className="absolute -inset-1 rounded-full bg-gold/0 opacity-0 blur-xl transition-all duration-300 group-hover:bg-gold/50 group-hover:opacity-100" />
              <span className="relative">Book Now</span>
            </motion.a>

            <motion.a
              href="#turfs"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-300 hover:border-gold/40 hover:bg-white/10 hover:shadow-[0_0_32px_rgba(212,175,55,0.2)]"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Turfs
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 md:bottom-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          aria-hidden
        >
          <motion.div
            className="flex h-10 w-6 justify-center rounded-full border border-white/20 pt-2"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="h-2 w-1 rounded-full bg-gold/80" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
