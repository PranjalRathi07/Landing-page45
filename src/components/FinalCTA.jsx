import { motion } from 'framer-motion'

export function FinalCTA() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-gold/20 px-6 py-16 text-center sm:px-12 sm:py-20"
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-pitch-deep via-matte-elevated to-pitch"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              'radial-gradient(ellipse 90% 70% at 50% -20%, rgba(212, 175, 55, 0.22), transparent 55%), radial-gradient(ellipse 60% 50% at 100% 100%, rgba(31, 92, 58, 0.35), transparent 50%)',
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 40px,
              rgba(255,255,255,0.5) 40px,
              rgba(255,255,255,0.5) 41px
            )`,
          }}
          aria-hidden
        />

        <div className="relative">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Ready to dominate the field?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/60">
            Lock in your slot tonight. Pro turf, pro lights, zero hassle.
          </p>
          <motion.a
            href="#pricing"
            className="animate-pulse-glow relative mt-10 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold via-gold-bright to-gold px-10 py-4 text-sm font-bold text-matte"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
          >
            Book your pitch
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
