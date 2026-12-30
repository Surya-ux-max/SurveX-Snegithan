/**
 * Color-matched passing cloud layers crafted in pure white & sky-blue tones
 * (matching sky-clouds.png with zero yellow/green tint) that glide across
 * the "Welcome Boss." text and dissolve seamlessly into the open sky.
 */
export function CloudReveal({ phase }) {
  return (
    <div className={`lnd-fog lnd-fog--${phase}`} aria-hidden="true">
      <div className="lnd-fog-haze" />
      <div className="lnd-fog-beam" />

      {/* Upper high-altitude cloud passing left -> right */}
      <div className="lnd-cloud-band lnd-cloud-band--back">
        <span className="lnd-puff lnd-puff--a" />
        <span className="lnd-puff lnd-puff--b" />
        <span className="lnd-puff lnd-puff--c" />
        <span className="lnd-puff lnd-puff--d" />
      </div>

      {/* Hero foreground cloud sweeping directly across "Welcome Boss." */}
      <div className="lnd-cloud-band lnd-cloud-band--hero">
        <span className="lnd-puff lnd-puff--e" />
        <span className="lnd-puff lnd-puff--f" />
        <span className="lnd-puff lnd-puff--g" />
        <span className="lnd-puff lnd-puff--h" />
        <span className="lnd-puff lnd-puff--i" />
      </div>

      {/* Lower counter-drifting wisp passing right -> left */}
      <div className="lnd-cloud-band lnd-cloud-band--lower">
        <span className="lnd-puff lnd-puff--j" />
        <span className="lnd-puff lnd-puff--k" />
        <span className="lnd-puff lnd-puff--l" />
      </div>

      {/* Trailing soft center mist that dissolves last */}
      <div className="lnd-cloud-band lnd-cloud-band--trail">
        <span className="lnd-puff lnd-puff--m" />
        <span className="lnd-puff lnd-puff--n" />
      </div>
    </div>
  )
}
