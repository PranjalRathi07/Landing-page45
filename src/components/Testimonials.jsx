import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

const reviews = [
  {
    quote:
      'Lights, turf, booking — all flawless. Feels like training at a pro facility every week.',
    author: 'Marcus Cole',
    role: 'Amateur league captain',
  },
  {
    quote:
      'Our academy switched to Elite Turf and parents love the transparent pricing and easy payments.',
    author: 'Elena Vasquez',
    role: 'Youth coach',
  },
  {
    quote:
      'Night sessions hit different here. The grip and roll are consistent end to end.',
    author: 'Jamal Wright',
    role: 'Semi-pro midfielder',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length)
    }, 5200)
    return () => clearInterval(id)
  }, [reduceMotion])

  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          What players say
        </motion.h2>

        <div className="relative mt-14 min-h-[220px] sm:min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, x: reduceMotion ? 0 : 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : -28 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] p-8 shadow-[0_12px_48px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-10"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.35]"
                style={{
                  background:
                    'radial-gradient(ellipse 80% 60% at 20% 0%, rgba(212, 175, 55, 0.12), transparent)',
                }}
                aria-hidden
              />
              <blockquote className="relative text-lg leading-relaxed text-white/85 sm:text-xl">
                “{reviews[index].quote}”
              </blockquote>
              <figcaption className="relative mt-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gradient-to-br from-pitch-glow/50 to-matte-elevated text-sm font-bold text-gold">
                  {reviews[index].author
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <cite className="not-italic font-semibold text-white">{reviews[index].author}</cite>
                  <p className="text-sm text-white/50">{reviews[index].role}</p>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show review ${i + 1}`}
              className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                i === index ? 'w-8 bg-gold' : 'w-2 bg-white/20 hover:bg-white/35'
              }`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
