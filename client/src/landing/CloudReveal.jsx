import cloudWispA from '../assets/cloud-wisp-a.png'
import cloudWispB from '../assets/cloud-wisp-b.png'

/**
 * Photographic transparent-alpha cloud sprites that glide across "Welcome Boss."
 * at varied depths/speeds during the intro and vanish cleanly into open sky,
 * plus one ultra-soft ambient horizon wisp keeping the sky serene and alive.
 */
export function CloudReveal({ phase }) {
  return (
    <>
      {/* Dramatic intro passing clouds (sweep across text & vanish) */}
      <div className={`lnd-fog lnd-fog--${phase}`} aria-hidden="true">
        <div className="lnd-fog-haze" />
        <div className="lnd-fog-beam" />

        <img
          src={cloudWispB}
          alt=""
          className="lnd-sprite lnd-sprite--back"
        />
        <img
          src={cloudWispA}
          alt=""
          className="lnd-sprite lnd-sprite--hero"
        />
        <img
          src={cloudWispB}
          alt=""
          className="lnd-sprite lnd-sprite--lower"
        />
        <img
          src={cloudWispA}
          alt=""
          className="lnd-sprite lnd-sprite--trail"
        />
      </div>

      {/* Subtle continuous ambient drifting wisps after the intro clears */}
      <div className="lnd-ambient-clouds" aria-hidden="true">
        <img
          src={cloudWispB}
          alt=""
          className="lnd-ambient-wisp lnd-ambient-wisp--left"
        />
        <img
          src={cloudWispA}
          alt=""
          className="lnd-ambient-wisp lnd-ambient-wisp--right"
        />
      </div>
    </>
  )
}
