import { motion } from 'framer-motion'

export function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-matte"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(31, 92, 58, 0.5), transparent), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(212, 175, 55, 0.12), transparent)',
        }}
      />
      <motion.div
        className="relative flex flex-col items-center gap-6"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative h-16 w-16">
          <motion.div
            className="absolute inset-0 rounded-2xl border-2 border-gold/40"
            animate={{ rotate: 360 }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-2 rounded-xl bg-gradient-to-br from-pitch-glow/80 to-matte-elevated"
            initial={{ scale: 0.85, opacity: 0.6 }}
            animate={{ scale: [0.85, 1, 0.85], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-gold">
            <svg
              className="h-7 w-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 3v4M12 17v4M3 12h4M17 12h4" strokeLinecap="round" />
            </svg>
          </div>
        </div>
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold/90">
            Elite Turf
          </p>
          <p className="mt-2 text-sm text-white/45">Preparing your pitch…</p>
        </div>
        <div className="h-0.5 w-40 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent bg-[length:200%_100%]"
            animate={{ x: ['-100%', '280%'] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
