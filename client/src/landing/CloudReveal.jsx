import skyCloudsImg from '../assets/sky-clouds.png'

/**
 * Multi-layer passing clouds that glide directly across the Welcome Boss text
 * at varied depths and speeds before vanishing cleanly into the clear sky.
 */
export function CloudReveal({ phase }) {
  return (
    <div className={`lnd-fog lnd-fog--${phase}`} aria-hidden="true">
      <div className="lnd-fog-haze" />
      <div className="lnd-fog-beam" />

      {/* Upper high-altitude stream drifting left -> right */}
      <img
        src={skyCloudsImg}
        alt=""
        className="lnd-fog-stream lnd-fog-stream--back"
      />

      {/* Hero foreground cloud sweeping directly across "Welcome Boss." and vanishing */}
      <img
        src={skyCloudsImg}
        alt=""
        className="lnd-fog-stream lnd-fog-stream--hero"
      />

      {/* Subtle counter-drifting lower wisp skimming past the subtitle */}
      <img
        src={skyCloudsImg}
        alt=""
        className="lnd-fog-stream lnd-fog-stream--lower"
      />

      {/* Soft trailing mist puff that lingers briefly and dissolves */}
      <img
        src={skyCloudsImg}
        alt=""
        className="lnd-fog-stream lnd-fog-stream--trail"
      />
    </div>
  )
}
