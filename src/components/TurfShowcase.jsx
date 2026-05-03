import { motion } from 'framer-motion'

const turfs = [
  {
    name: 'Nova Arena',
    location: 'Downtown District',
    price: 89,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Vertex Pitch',
    location: 'Riverside Hub',
    price: 75,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1577223625816-d754e1c2325d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Apex Turf',
    location: 'North Ridge',
    price: 95,
    rating: 5.0,
    image:
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Lumen Field',
    location: 'Tech Quarter',
    price: 82,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=80',
  },
]

export function TurfShowcase() {
  return (
    <section id="turfs" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Premium turfs
            </h2>
            <p className="mt-4 text-white/55">
              Handpicked venues with pro maintenance, night lighting, and seamless access.
            </p>
          </div>
          <a
            href="#pricing"
            className="text-sm font-semibold text-gold transition-colors hover:text-gold-bright"
          >
            View all locations →
          </a>
        </motion.div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {turfs.map((turf, i) => (
            <motion.article
              key={turf.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: 0.06 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-matte-soft shadow-[0_12px_48px_rgba(0,0,0,0.4)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <motion.img
                  src={turf.image}
                  alt={`${turf.name} football turf`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-matte via-matte/40 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-95"
                  aria-hidden
                />
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(13,40,24,0.5) 0%, transparent 45%, rgba(212,175,55,0.12) 100%)',
                  }}
                  aria-hidden
                />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-1 text-gold">
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20" aria-hidden>
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm font-semibold text-white">{turf.rating}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-white">{turf.name}</h3>
                  <p className="mt-1 text-sm text-white/55">{turf.location}</p>
                  <p className="mt-3 text-lg font-semibold text-gold">
                    ${turf.price}
                    <span className="text-sm font-normal text-white/45"> / hr</span>
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
