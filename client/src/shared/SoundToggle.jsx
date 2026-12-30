import { useEffect, useState } from 'react'
import { skyAudio } from './skyAudio'
import './SoundToggle.css'

export function SoundToggle({ className = '' }) {
  const [playing, setPlaying] = useState(skyAudio.isPlaying)

  useEffect(() => {
    return skyAudio.subscribe(setPlaying)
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
      className={`snd-toggle${playing ? ' is-playing' : ''} ${className}`}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      aria-pressed={playing}
      aria-label={playing ? 'Mute ambient sky music' : 'Play ambient sky music'}
      title={playing ? 'Mute music' : 'Play ambient music'}
    >
      <span className="snd-bars" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="snd-label">{playing ? 'Sound on' : 'Sound off'}</span>
    </button>
  )
}
