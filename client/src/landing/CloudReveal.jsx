import skyCloudsImg from '../assets/sky-clouds.png'

/**
 * Cinematic parting-cloud fog overlay that drifts over the hero text
 * and parts left/right to reveal the screen cleanly.
 */
export function CloudReveal({ phase }) {
  return (
    <div
      className={`lnd-fog lnd-fog--${phase}`}
      aria-hidden="true"
    >
      {/* Full misty veil fading away as clouds part */}
      <div className="lnd-fog-haze" />

      {/* Left sweeping cloud bank */}
      <img
        src={skyCloudsImg}
        alt=""
        className="lnd-fog-bank lnd-fog-bank--left"
      />

      {/* Right sweeping cloud bank */}
      <img
        src={skyCloudsImg}
        alt=""
        className="lnd-fog-bank lnd-fog-bank--right"
      />

      {/* Foreground center puff clearing upward and dissolving */}
      <img
        src={skyCloudsImg}
        alt=""
        className="lnd-fog-bank lnd-fog-bank--center"
      />
    </div>
  )
}
