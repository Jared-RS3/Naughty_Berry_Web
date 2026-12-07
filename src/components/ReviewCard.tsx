import type { Review } from '../data/reviews'

const PINK = '#E8176D'
const CREAM = '#FFF9ED'

export function Stars({ size = 9 }: { size?: number }) {
  return (
    <div className="flex gap-[3px] mt-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          style={{ width: size, height: size }}
          fill={PINK}
          aria-hidden="true"
        >
          <path d="M12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7-6.2-3.7L5.8 21l1.6-7L2 9.2l7.1-.6L12 2z" />
        </svg>
      ))}
    </div>
  )
}

/** Cream review card — shared by the home Reviews stage and /reviews. */
export default function ReviewCard({
  t,
  compact = false,
  large = false,
}: {
  t: Review
  compact?: boolean
  /** Roomier type for the standalone page, where cards aren't squeezed round a cup. */
  large?: boolean
}) {
  const pad = compact ? 'p-3.5' : large ? 'p-6 sm:p-7' : 'p-5'
  const avatar = compact ? 'w-7 h-7 text-[11px]' : large ? 'w-11 h-11 text-sm' : 'w-9 h-9 text-xs'
  const nameSize = compact ? 'text-[10px]' : large ? 'text-[12px]' : 'text-[11px]'
  const quoteSize = compact ? 'text-[11.5px]' : large ? 'text-[16px]' : 'text-[13px]'

  return (
    <figure
      className={`rounded-[20px] text-left ${pad}`}
      style={{ background: CREAM, boxShadow: '0 18px 40px rgba(180, 40, 95, 0.12)' }}
    >
      <figcaption className={`flex items-center gap-2.5 ${compact ? 'mb-2' : large ? 'mb-4' : 'mb-3'}`}>
        <div
          className={`rounded-full flex items-center justify-center font-bold text-white shrink-0 ${avatar}`}
          style={{ background: 'linear-gradient(135deg, #E8143C, #C01057)' }}
          aria-hidden="true"
        >
          {t.name[0]}
        </div>
        <div>
          <p className={`font-extrabold tracking-[0.08em] uppercase ${nameSize}`} style={{ color: PINK }}>
            {t.name}
          </p>
          {large && t.handle && (
            <p className="text-[11px] text-[#7A3B5E]/60">{t.handle}</p>
          )}
          {t.rating !== null && <Stars size={large ? 11 : 9} />}
        </div>
      </figcaption>
      <blockquote className={`whitespace-pre-line leading-relaxed text-[#6E5A62] ${quoteSize}`}>{t.quote}</blockquote>
    </figure>
  )
}
