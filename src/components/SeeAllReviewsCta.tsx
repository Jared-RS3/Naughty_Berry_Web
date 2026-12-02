import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { REVIEWS } from '../data/reviews'

const PINK = '#E8176D'

/** Little hearts and stars that pop out of the pill on hover / tap. */
const BURST = [
  { x: -46, y: -30, r: -20, kind: 'heart', delay: 0 },
  { x: -18, y: -40, r: 12, kind: 'star', delay: 0.04 },
  { x: 14, y: -38, r: -8, kind: 'heart', delay: 0.08 },
  { x: 44, y: -28, r: 18, kind: 'star', delay: 0.02 },
  { x: 62, y: -8, r: 24, kind: 'heart', delay: 0.06 },
] as const

const burstVariants: Variants = {
  rest: { opacity: 0, x: 0, y: 0, scale: 0.3, rotate: 0 },
  hover: (b: (typeof BURST)[number]) => ({
    opacity: [0, 1, 0],
    x: b.x,
    y: b.y,
    scale: [0.3, 1, 0.8],
    rotate: b.r,
    transition: { duration: 0.85, delay: b.delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

const pillVariants: Variants = {
  rest: { scale: 1, y: 0, rotate: 0 },
  hover: { scale: 1.06, y: -2, rotate: -1.5, transition: { type: 'spring', stiffness: 320, damping: 14 } },
  tap: { scale: 0.94, rotate: 1 },
}

const berryVariants: Variants = {
  rest: { rotate: 0, scale: 1 },
  hover: {
    rotate: [0, -22, 16, -10, 0],
    scale: [1, 1.25, 1.15, 1.2, 1.15],
    transition: { duration: 0.6 },
  },
}

const arrowVariants: Variants = {
  rest: { x: 0 },
  hover: { x: 5, transition: { type: 'spring', stiffness: 400, damping: 12 } },
}

/**
 * Small "See all reviews" pill for the home Reviews stage. Cream pill, pink
 * type, a strawberry that does a little wiggle every few seconds to catch the
 * eye, and a pop of hearts and stars when you hover or tap it. Links to the
 * standalone /reviews page.
 */
export default function SeeAllReviewsCta({
  className = '',
  compact = false,
}: {
  className?: string
  /** Narrow phones: shorter label, no trailing arrow, so it fits between the prev/next buttons. */
  compact?: boolean
}) {
  const reduce = useReducedMotion()

  return (
    <motion.a
      href="/reviews"
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      whileTap="tap"
      variants={pillVariants}
      className={`nb-pill group relative inline-flex shrink-0 items-center font-bold uppercase outline-none ${
        compact ? 'gap-1.5 py-1.5 pl-1.5 pr-3 text-[10px] tracking-[0.12em]' : 'gap-2 py-2 pl-2 pr-4 text-[11px] tracking-[0.16em]'
      } focus-visible:ring-2 focus-visible:ring-[#E8176D]/50 ${className}`}
      style={{ color: PINK }}
      aria-label={`See all ${REVIEWS.length} reviews`}
    >
      {/* Burst — sits behind the pill so it reads as popping out of it */}
      {!reduce && (
        <span className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden="true">
          {BURST.map((b, i) => (
            <motion.span key={i} custom={b} variants={burstVariants} className="absolute -ml-1.5 -mt-1.5 block">
              {b.kind === 'heart' ? (
                <svg viewBox="0 0 24 24" className="h-3 w-3" fill={PINK}>
                  <path d="M12 21s-7.5-4.6-9.5-9.2C1.1 8.4 3.3 5 6.7 5c2 0 3.6 1.1 4.3 2.6h2C13.7 6.1 15.3 5 17.3 5c3.4 0 5.6 3.4 4.2 6.8C19.5 16.4 12 21 12 21z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-3 w-3" fill="#FFB547">
                  <path d="M12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7-6.2-3.7L5.8 21l1.6-7L2 9.2l7.1-.6L12 2z" />
                </svg>
              )}
            </motion.span>
          ))}
        </span>
      )}

      {/* Strawberry badge — idle wiggle every few seconds, bigger shimmy on hover */}
      <motion.span
        variants={berryVariants}
        className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#FFDCEA]"
        aria-hidden="true"
      >
        <motion.img
          src="/realistic-vector-icon-illustration-whole-red-strawberry-covered-chocolate-chocolate-dripping.png"
          alt=""
          className="h-5 w-5 object-contain"
          draggable={false}
          animate={reduce ? undefined : { rotate: [0, -14, 12, -6, 0], y: [0, -2, 0, -1, 0] }}
          transition={reduce ? undefined : { duration: 0.9, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' }}
        />
      </motion.span>

      <span className="relative whitespace-nowrap">{compact ? 'All reviews' : 'See all reviews'}</span>

      {!compact && (
      <motion.span variants={arrowVariants} className="relative flex" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </motion.span>
      )}
    </motion.a>
  )
}
