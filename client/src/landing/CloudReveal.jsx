import cloudWispA from '../assets/cloud-wisp-a.png'
import cloudWispB from '../assets/cloud-wisp-b.png'

/**
 * Restrained, airy sky motion:
 * - One light cloud wisp glides gracefully across the headline on arrival and dissolves
 * - One subtle distant wisp keeps the open sky gently alive
 */
export function CloudReveal({ phase }) {
  return (
    <div className={`lnd-sky-motion lnd-sky-motion--${phase}`} aria-hidden="true">
      <img
        src={cloudWispA}
        alt=""
        className="lnd-sweep-wisp"
      />
      <img
        src={cloudWispB}
        alt=""
        className="lnd-ambient-wisp"
      />
    </div>
  )
}
