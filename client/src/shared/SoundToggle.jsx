import { useEffect, useState } from 'react'
import { skyAudio } from './skyAudio'
import './SoundToggle.css'

export function SoundToggle({ className = '' }) {
  const [on, setOn] = useState(skyAudio.isActive())

  useEffect(() => {
    skyAudio.initAutoStart()
    return skyAudio.subscribe(setOn)
  }, [])

  const handleClick = (event) => {
    event.stopPropagation()
    skyAudio.toggle()
  }

  const handlePointerDown = (event) => {
    // Prevent Landing page full-screen tap handler from firing on mute toggle
    event.stopPropagation()
  }

  return (
    <button
      type="button"
      className={`snd-toggle${on ? ' is-playing' : ''} ${className}`}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      aria-pressed={on}
      aria-label={on ? 'Mute breezy melody' : 'Play breezy melody'}
      title={on ? 'Mute music' : 'Play music'}
    >
      <span className="snd-bars" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="snd-label">{on ? 'Sound on' : 'Sound off'}</span>
    </button>
  )
}
