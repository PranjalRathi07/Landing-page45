import { motion } from 'framer-motion'

const plans = [
  {
    name: 'Warm-up',
    hours: '1 hour',
    price: 49,
    desc: 'Perfect for a quick kickabout or solo training.',
    features: ['Single pitch access', 'Changing rooms', 'Water station'],
    popular: false,
  },
  {
    name: 'Match Night',
    hours: '2 hours',
    price: 89,
    desc: 'Full match block with lights included.',
    features: ['Priority lighting', 'Ball bundle add-on', 'Digital locker QR'],
    popular: true,
  },
  {
    name: 'Squad Session',
    hours: '4 hours',
    price: 159,
    desc: 'Extended block for teams and academies.',
    features: ['Half-pitch option', 'Coach bench area', 'Hydration package'],
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hourly packages
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/55">
            Transparent pricing. Upgrade anytime — no hidden fees.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                delay: 0.1 * i,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative flex flex-col rounded-2xl border bg-gradient-to-b p-8 backdrop-blur-xl ${
                plan.popular
                  ? 'border-gold/50 from-gold/10 via-white/[0.06] to-matte-elevated shadow-[0_0_60px_rgba(212,175,55,0.18),0_20px_60px_rgba(0,0,0,0.45)]'
                  : 'border-white/[0.08] from-white/[0.06] to-matte-soft shadow-[0_12px_48px_rgba(0,0,0,0.35)]'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-gold/40 bg-matte px-4 py-1 text-xs font-semibold uppercase tracking-wider text-gold shadow-[0_0_24px_rgba(212,175,55,0.35)]">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
              <p className="mt-1 text-sm text-gold/90">{plan.hours}</p>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">${plan.price}</span>
                <span className="text-white/45">/ session</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/55">{plan.desc}</p>
              <ul className="mt-8 flex flex-col gap-3 text-sm text-white/70">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="2">
                        <path d="M2 6l3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-10 inline-flex justify-center rounded-full px-6 py-3 text-center text-sm font-semibold transition-[transform,box-shadow] duration-300 hover:scale-[1.02] ${
                  plan.popular
                    ? 'bg-gradient-to-r from-gold-dim to-gold text-matte shadow-[0_0_28px_rgba(212,175,55,0.35)] hover:shadow-[0_0_40px_rgba(212,175,55,0.5)]'
                    : 'border border-white/15 bg-white/5 text-white hover:border-gold/35 hover:bg-white/10'
                }`}
              >
                Choose plan
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
