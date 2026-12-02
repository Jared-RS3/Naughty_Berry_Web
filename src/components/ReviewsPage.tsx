import { useEffect, useLayoutEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Instagram } from 'lucide-react'
import { STAGGER, POP, RISE } from '../motionPresets'
import { REVIEWS } from '../data/reviews'
import ReviewCard from './ReviewCard'

/**
 * /reviews — every review in one place, reached from the "See all reviews"
 * pill on the home page's Reviews stage. Like /story, this route never mounts
 * the home Navbar or Footer, so it carries slim versions of both.
 *
 * Cards sit in a masonry column layout with a slight hand-placed tilt, like
 * notes pinned to a board, and straighten up when you hover them.
 */

/** Small, alternating tilts so the wall feels hand-placed rather than gridded. */
const TILTS = [-1.6, 1.2, -0.6, 1.8, -1.2, 0.8, -1.9, 1.4]

function ReviewsNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E8176D]/10 bg-[#FFDCEA]/95 sm:bg-[#FFDCEA]/85 sm:backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8176D] transition-colors hover:text-[#C01057]"
        >
          <ArrowLeft size={15} />
          <span className="hidden sm:inline">Back to Naughty Berry</span>
          <span className="sm:hidden">Back</span>
        </a>

        <a href="/" aria-label="Naughty Berry home">
          <img src="/naughty-berry-logo.png" alt="Naughty Berry" className="h-8 w-auto object-contain sm:h-9" />
        </a>

        <a
          href="https://www.instagram.com/naughtyberrycpt"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Naughty Berry on Instagram"
          className="flex h-9 w-9 items-center justify-center rounded-full text-[#E8176D] transition-colors hover:bg-[#E8176D] hover:text-white"
        >
          <Instagram size={17} />
        </a>
      </div>
    </header>
  )
}

export default function ReviewsPage() {
  const reduce = useReducedMotion()

  // This route never mounts LoadingScreen, so nothing else would clear the
  // boot screen from index.html. Before paint, so it doesn't flash.
  useLayoutEffect(() => {
    document.getElementById('boot')?.remove()
  }, [])

  useEffect(() => {
    document.title = 'Reviews – Naughty Berry | Cape Town'
    window.scrollTo(0, 0)
  }, [])

  const people = new Set(REVIEWS.map((r) => r.name)).size

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FFDCEA] text-[#2D1225]">
      <ReviewsNav />

      <main>
        {/* ── Hero: giant REVIEWS with the cup bobbing over it ── */}
        <section className="mx-auto max-w-6xl px-6 pb-10 pt-10 text-center md:pb-14 md:pt-14">
          <motion.div initial="hidden" animate="show" variants={STAGGER} style={{ containerType: 'inline-size' }}>
            <motion.div variants={POP} className="flex items-center justify-center gap-3">
              <img
                src="/realistic-vector-icon-illustration-whole-red-strawberry-covered-chocolate-chocolate-dripping.png"
                alt=""
                aria-hidden="true"
                className="h-6 w-6 object-contain opacity-85"
                draggable={false}
              />
              <span className="hidden h-[1px] w-6 bg-[#E8176D]/60 sm:block" aria-hidden="true" />
              <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8176D] sm:text-[12px] sm:tracking-[0.24em]">
                The Naughty Berry Club
              </span>
              <span className="hidden h-[1px] w-6 bg-[#E8176D]/60 sm:block" aria-hidden="true" />
            </motion.div>

            <div className="relative mt-6">
              <motion.h1
                variants={RISE}
                className="select-none uppercase text-[#E8176D]"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'min(17cqw, 190px)',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                }}
              >
                Reviews
              </motion.h1>

              <motion.img
                src="/naughty-hero-cup.webp"
                alt=""
                aria-hidden="true"
                initial={{ opacity: 0, y: 40, scale: 0.85 }}
                animate={
                  reduce
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 1, y: [0, -10, 0], scale: 1, rotate: [0, -2, 0] }
                }
                transition={
                  reduce
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.5, delay: 0.3 },
                        scale: { type: 'spring', stiffness: 90, damping: 14, delay: 0.3 },
                        y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                        rotate: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                      }
                }
                className="cup-img relative z-10 mx-auto -mt-[6cqw] w-[38%] max-w-[230px] select-none"
                style={{ '--cup-shadow': 'drop-shadow(0 18px 30px rgba(80,30,55,0.3))' } as React.CSSProperties}
                draggable={false}
              />
            </div>

            <motion.p variants={RISE} className="mx-auto mt-6 max-w-xl text-[17px] leading-[1.7] text-[#7A3B5E]">
              Sweet words from the Cape Town crowd. {REVIEWS.length} reviews from {people} happy berry
              lovers, and every single one is five stars.
            </motion.p>

            <motion.div variants={POP} className="mt-6 flex justify-center">
              <div className="nb-pill inline-flex items-center gap-3 px-5 py-2.5">
                <span className="text-[13px] font-extrabold text-[#E8176D]">5.0</span>
                <span className="flex gap-[3px]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.svg
                      key={i}
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="#E8176D"
                      initial={{ scale: 0, rotate: -40 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 0.6 + i * 0.08 }}
                    >
                      <path d="M12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7-6.2-3.7L5.8 21l1.6-7L2 9.2l7.1-.6L12 2z" />
                    </motion.svg>
                  ))}
                </span>
                <span className="sr-only">Rated 5 out of 5 across {REVIEWS.length} reviews</span>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ── The wall: every review, masonry columns, slight tilt ── */}
        <section aria-label="All reviews" className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {REVIEWS.map((r, i) => (
              <motion.div
                key={`${r.name}-${i}`}
                className="mb-6 break-inside-avoid"
                initial={{ opacity: 0, y: 40, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: reduce ? 0 : TILTS[i % TILTS.length] }}
                whileHover={reduce ? undefined : { rotate: 0, scale: 1.03, y: -4 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: 'spring', stiffness: 140, damping: 16, delay: (i % 3) * 0.08 }}
              >
                <ReviewCard t={r} large />
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Close: nudge to leave one, or book us ── */}
        <div className="mx-auto max-w-6xl px-6 pb-16 md:pb-20">
          <motion.section
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="nb-card-berry relative overflow-hidden px-5 py-14 text-center sm:px-8 md:px-20 md:py-16"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-white/12 blur-3xl"
            />

            <h2
              className="relative uppercase leading-[1.08] text-white text-[clamp(1.6rem,4vw,2.6rem)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Had a Naughty Moment?
            </h2>

            <p className="relative mx-auto mt-5 max-w-xl text-[17px] leading-[1.75] text-white/85">
              Tag us on Instagram and tell us about it. We read every one, and the best might just
              end up on this wall.
            </p>

            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://www.instagram.com/naughtyberrycpt"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-pill inline-flex items-center gap-2 whitespace-nowrap px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8176D] transition-transform hover:-translate-y-0.5 sm:px-7 sm:text-[12px] sm:tracking-[0.18em]"
              >
                <Instagram size={15} />
                Tag @naughtyberrycpt
              </a>
              <a
                href="/quote"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/50 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10 sm:px-7 sm:text-[12px] sm:tracking-[0.18em]"
              >
                Book us for your event
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.section>
        </div>
      </main>

      <footer className="border-t border-[#E8176D]/10 bg-[#FFF8FB]" role="contentinfo">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-8 text-center sm:flex-row sm:text-left">
          <img src="/naughty-berry-logo.png" alt="Naughty Berry" className="h-10 w-auto object-contain" />
          <p className="text-[11px] text-[#7A3B5E]/55">
            © {new Date().getFullYear()} Naughty Berry. Made in Cape Town.
          </p>
          <a
            href="/#contact"
            className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A3B5E] transition-colors hover:text-[#E8176D]"
          >
            Get in touch
          </a>
        </div>
      </footer>
    </div>
  )
}
