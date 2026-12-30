import cloudWispA from '../assets/cloud-wisp-a.png'
import cloudWispB from '../assets/cloud-wisp-b.png'

/**
 * Balanced cinematic multi-layer sky reveal (~2.15s):
 * - Pure white & ice-blue mist lift + subtle diagonal light sheen
 * - 3 transparent HD photographic cloud sprites gliding across "Welcome Boss."
 * - 2 quiet outer ambient wisps keeping the sky peacefully alive afterward
 */
export function CloudReveal({ phase }) {
  return (
    <>
      <div className={`lnd-fog lnd-fog--${phase}`} aria-hidden="true">
        <div className="lnd-fog-haze" />
        <div className="lnd-fog-beam" />

        <img
          src={cloudWispB}
          alt=""
          className="lnd-sprite lnd-sprite--upper"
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
      </div>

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
