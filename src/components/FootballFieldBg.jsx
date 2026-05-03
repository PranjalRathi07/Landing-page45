export function FootballFieldBg({ className = '' }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden ${className}`}
      aria-hidden
    >
      <svg
        className="absolute -left-[20%] top-[40%] h-[120%] w-[140%] opacity-[0.04]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="pitch-lines"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 40h80M40 0v80"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-white"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pitch-lines)" />
        <ellipse
          cx="600"
          cy="400"
          rx="140"
          ry="220"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-emerald-500/30"
        />
        <line
          x1="600"
          y1="80"
          x2="600"
          y2="720"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-emerald-500/25"
        />
        <circle cx="600" cy="400" r="8" fill="currentColor" className="text-gold/20" />
      </svg>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 80% at 50% -20%, rgba(13, 40, 24, 0.35), transparent 55%)',
        }}
      />
    </div>
  )
}
