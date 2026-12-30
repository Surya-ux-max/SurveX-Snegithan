import skyCloudsImg from '../assets/sky-clouds.png'
import './CloudBackground.css'

export function CloudBackground({ intensity = 'hero' }) {
  return (
    <div className={`cld-bg cld-bg--${intensity}`} aria-hidden="true">
      <img
        src={skyCloudsImg}
        alt=""
        className="cld-image"
        decoding="async"
        fetchPriority="high"
      />
      <div className="cld-sun-bloom" />
      <div className="cld-drift cld-drift--a" />
      <div className="cld-drift cld-drift--b" />
      <div className="cld-veil" />
    </div>
  )
}
