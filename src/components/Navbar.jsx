import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#turfs', label: 'Turfs' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <motion.header
      className={`sticky top-0 z-[90] border-b transition-[background-color,backdrop-filter,border-color,box-shadow] duration-500 ${
        scrolled
          ? 'border-white/10 bg-matte/75 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-2xl'
          : 'border-transparent bg-black/15 backdrop-blur-xl'
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-white"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold/35 bg-gradient-to-br from-pitch-glow/40 to-matte-elevated shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-[box-shadow,transform] duration-300 group-hover:shadow-[0_0_28px_rgba(212,175,55,0.35)] group-hover:scale-105">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-gold"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 3v4M12 17v4M3 12h4M17 12h4" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-semibold tracking-tight">
            Elite<span className="text-gold">Turf</span>
          </span>
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="group relative text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                {label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-gold to-gold-bright transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#pricing"
            className="rounded-full bg-gradient-to-r from-gold-dim to-gold px-5 py-2.5 text-sm font-semibold text-matte shadow-[0_0_24px_rgba(212,175,55,0.25)] transition-[transform,box-shadow] duration-300 hover:scale-[1.03] hover:shadow-[0_0_36px_rgba(212,175,55,0.45)]"
          >
            Book Now
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 top-[73px] z-[89] bg-matte/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.ul
              className="flex flex-col gap-1 px-4 py-6"
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: { transition: { staggerChildren: 0.06 } },
                closed: {},
              }}
            >
              {links.map(({ href, label }) => (
                <motion.li
                  key={href}
                  variants={{
                    open: { opacity: 1, x: 0 },
                    closed: { opacity: 0, x: 12 },
                  }}
                >
                  <a
                    href={href}
                    className="block rounded-xl px-4 py-3 text-lg font-medium text-white/90 active:bg-white/5"
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                variants={{
                  open: { opacity: 1, x: 0 },
                  closed: { opacity: 0, x: 12 },
                }}
              >
                <a
                  href="#pricing"
                  className="mx-4 mt-4 block rounded-full bg-gradient-to-r from-gold-dim to-gold py-3 text-center text-sm font-semibold text-matte"
                  onClick={() => setOpen(false)}
                >
                  Book Now
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
