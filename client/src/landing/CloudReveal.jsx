import skyCloudsImg from '../assets/sky-clouds.png'

/**
 * Multi-plane atmospheric cloud reveal:
 * - Soft luminous sun-beam sweep
 * - Mist veil dissolving outward from center
 * - Paired feathered cloud curtains parting smoothly left & right
 */
export function CloudReveal({ phase }) {
  return (
    <div className={`lnd-fog lnd-fog--${phase}`} aria-hidden="true">
      <div className="lnd-fog-haze" />
      <div className="lnd-fog-beam" />
      <div className="lnd-fog-corridor" />

      <img
        src={skyCloudsImg}
        alt=""
        className="lnd-fog-bank lnd-fog-bank--left"
      />
      <img
        src={skyCloudsImg}
        alt=""
        className="lnd-fog-bank lnd-fog-bank--right"
      />
      <img
        src={skyCloudsImg}
        alt=""
        className="lnd-fog-bank lnd-fog-bank--upper"
      />
    </div>
  )
}
