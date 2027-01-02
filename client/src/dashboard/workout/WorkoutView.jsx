import { useEffect, useMemo, useRef, useState } from 'react'
import { CloseIcon, PlusIcon } from '../../shared/BrandIcons'
import { skyAudio } from '../../shared/skyAudio'
import { WorkoutFace } from './WorkoutFace'
import {
  COACH_LINES,
  COACH_MOODS,
  TIMER_PRESETS,
  WORKOUT_ROUTINES,
} from './workoutData'
import './workout.css'

function formatClock(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export function WorkoutView() {
  const [routines, setRoutines] = useState(WORKOUT_ROUTINES)
  const [activeRoutineId, setActiveRoutineId] = useState(WORKOUT_ROUTINES[0].id)
  const [newExercise, setNewExercise] = useState('')

  const [presetSeconds, setPresetSeconds] = useState(45)
  const [secondsLeft, setSecondsLeft] = useState(45)
  const [timerRunning, setTimerRunning] = useState(false)

  const [manualMood, setManualMood] = useState(null)
  const flashTimerRef = useRef(null)

  useEffect(() => {
    document.title = 'Workout · Snegithan'
    return () => {
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current)
    }
  }, [])

  // Countdown tick
  useEffect(() => {
    if (!timerRunning) return undefined
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false)
          skyAudio.playUpdateChime()
          setManualMood('rest')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [timerRunning])

  const activeRoutine = useMemo(
    () => routines.find((r) => r.id === activeRoutineId) || routines[0],
    [routines, activeRoutineId]
  )

  const doneCount = activeRoutine.exercises.filter((ex) => ex.done).length
  const totalCount = activeRoutine.exercises.length
  const progressPct = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100)
  const allDone = totalCount > 0 && doneCount === totalCount

  const coachState = useMemo(() => {
    if (manualMood) return manualMood
    if (allDone) return 'done'
    if (timerRunning && secondsLeft <= 8) return 'tired'
    if (timerRunning) return 'working'
    if (secondsLeft === 0) return 'rest'
    return 'ready'
  }, [manualMood, allDone, timerRunning, secondsLeft])

  const flashHyped = () => {
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current)
    setManualMood('hyped')
    flashTimerRef.current = window.setTimeout(() => {
      setManualMood(null)
    }, 1600)
  }

  const toggleExercise = (exerciseId) => {
    let checkedOn = false
    setRoutines((prev) =>
      prev.map((routine) => {
        if (routine.id !== activeRoutine.id) return routine
        return {
          ...routine,
          exercises: routine.exercises.map((ex) => {
            if (ex.id !== exerciseId) return ex
            checkedOn = !ex.done
            return { ...ex, done: !ex.done }
          }),
        }
      })
    )
    if (checkedOn) {
      skyAudio.playUpdateChime()
      flashHyped()
    }
  }

  const deleteExercise = (exerciseId) => {
    setRoutines((prev) =>
      prev.map((routine) => {
        if (routine.id !== activeRoutine.id) return routine
        return {
          ...routine,
          exercises: routine.exercises.filter((ex) => ex.id !== exerciseId),
        }
      })
    )
  }

  const handleAddExercise = (event) => {
    event.preventDefault()
    const clean = newExercise.trim()
    if (!clean) return
    setRoutines((prev) =>
      prev.map((routine) => {
        if (routine.id !== activeRoutine.id) return routine
        return {
          ...routine,
          exercises: [
            ...routine.exercises,
            { id: `ex-${Date.now()}`, name: clean, target: '3 × 12', done: false },
          ],
        }
      })
    )
    setNewExercise('')
  }

  const selectPreset = (seconds) => {
    setTimerRunning(false)
    setManualMood(null)
    setPresetSeconds(seconds)
    setSecondsLeft(seconds)
  }

  const handleResetTimer = () => {
    setTimerRunning(false)
    setManualMood(null)
    setSecondsLeft(presetSeconds)
  }

  const handleCycleMood = () => {
    const idx = COACH_MOODS.indexOf(coachState)
    const next = COACH_MOODS[(idx + 1) % COACH_MOODS.length]
    setManualMood(next)
  }

  return (
    <section className="wk-view" aria-labelledby="workout-heading">
      {/* Unified Floating Frosted-Glass Workout Sheet */}
      <div className="wk-shell">
        {/* Left Coach & Timer Pane */}
        <div className="wk-coach-pane">
          <div className="wk-toolbar">
            <div>
              <h1 id="workout-heading" className="wk-title">
                Workout
              </h1>
              <div className="wk-focus">{activeRoutine.focus}</div>
            </div>
            <span className="wk-count-pill">
              {doneCount}/{totalCount} done
            </span>
          </div>

          {/* Pure black living coach face with cap + flexing muscles */}
          <div className="wk-stage">
            <WorkoutFace state={coachState} onClick={handleCycleMood} />
            <div className="wk-coach-line">{COACH_LINES[coachState]}</div>
          </div>

          {/* Sleek Countdown Timer Dock */}
          <div className="wk-timer-card">
            <div className="wk-clock">{formatClock(secondsLeft)}</div>

            <div className="wk-presets" role="group" aria-label="Timer presets">
              {TIMER_PRESETS.map((preset) => (
                <button
                  key={preset.seconds}
                  type="button"
                  className={`wk-preset-btn${presetSeconds === preset.seconds ? ' is-active' : ''}`}
                  onClick={() => selectPreset(preset.seconds)}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="wk-timer-actions">
              <button
                type="button"
                className="wk-btn wk-btn--dark"
                onClick={() => {
                  setManualMood(null)
                  if (secondsLeft === 0) setSecondsLeft(presetSeconds)
                  setTimerRunning((prev) => !prev)
                }}
              >
                {timerRunning ? 'Pause' : secondsLeft === 0 ? 'Restart' : 'Start set'}
              </button>
              <button
                type="button"
                className="wk-btn wk-btn--stone"
                onClick={handleResetTimer}
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Right Routine Checklist Pane */}
        <aside className="wk-plan-pane" aria-label="Today's workout checklist">
          <div className="wk-plan-head">
            <div className="wk-plan-label">{activeRoutine.label} Day</div>
            <div className="wk-progress-track" aria-hidden="true">
              <div
                className="wk-progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="wk-list">
            {activeRoutine.exercises.map((ex) => (
              <div
                key={ex.id}
                className={`wk-item${ex.done ? ' is-done' : ''}`}
              >
                <button
                  type="button"
                  className="wk-item-main"
                  onClick={() => toggleExercise(ex.id)}
                  aria-pressed={ex.done}
                >
                  <span className="wk-check" aria-hidden="true">
                    {ex.done ? '✓' : ''}
                  </span>
                  <span className="wk-item-name">{ex.name}</span>
                  <span className="wk-item-target">{ex.target}</span>
                </button>
                <button
                  type="button"
                  className="cal-del-btn"
                  onClick={() => deleteExercise(ex.id)}
                  aria-label={`Remove ${ex.name}`}
                  title="Remove exercise"
                >
                  <CloseIcon size={13} />
                </button>
              </div>
            ))}
          </div>

          <form className="wk-add-form" onSubmit={handleAddExercise}>
            <PlusIcon size={14} className="cal-quick-icon" />
            <input
              type="text"
              value={newExercise}
              onChange={(event) => setNewExercise(event.target.value)}
              placeholder="Add exercise…"
              aria-label="Add exercise"
            />
          </form>
        </aside>
      </div>

      {/* Floating Routine Switcher Dock */}
      <div className="wk-routine-dock" role="tablist" aria-label="Workout routines">
        {routines.map((routine) => (
          <button
            key={routine.id}
            type="button"
            role="tab"
            aria-selected={routine.id === activeRoutineId}
            className={`wk-routine-pill${routine.id === activeRoutineId ? ' is-active' : ''}`}
            onClick={() => {
              setActiveRoutineId(routine.id)
              setManualMood(null)
            }}
          >
            {routine.label}
          </button>
        ))}
      </div>
    </section>
  )
}
