import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FootballFieldBg } from './components/FootballFieldBg'
import { LoadingScreen } from './components/LoadingScreen'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Features } from './components/Features'
import { TurfShowcase } from './components/TurfShowcase'
import { Pricing } from './components/Pricing'
import { Testimonials } from './components/Testimonials'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

const MIN_LOADER_MS = 1000

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    let finished = false
    const started = performance.now()

    const complete = () => {
      if (cancelled || finished) return
      finished = true
      const elapsed = performance.now() - started
      window.setTimeout(
        () => {
          if (!cancelled) setLoading(false)
        },
        Math.max(0, MIN_LOADER_MS - elapsed),
      )
    }

    let maxWaitId = 0
    if (document.readyState === 'complete') {
      complete()
    } else {
      window.addEventListener('load', complete, { once: true })
      maxWaitId = window.setTimeout(complete, 3200)
    }

    return () => {
      cancelled = true
      window.removeEventListener('load', complete)
      if (maxWaitId) window.clearTimeout(maxWaitId)
    }
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? <LoadingScreen key="loader" /> : null}
      </AnimatePresence>

      <motion.div
        className={loading ? 'pointer-events-none' : ''}
        initial={false}
        animate={{
          opacity: loading ? 0 : 1,
          y: loading ? 18 : 0,
        }}
        transition={{
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1],
          delay: loading ? 0 : 0.08,
        }}
      >
        <FootballFieldBg />
        <Navbar />
        <main>
          <Hero />
          <Features />
          <TurfShowcase />
          <Pricing />
          <Testimonials />
          <FinalCTA />
        </main>
        <Footer />
      </motion.div>
    </>
  )
}
