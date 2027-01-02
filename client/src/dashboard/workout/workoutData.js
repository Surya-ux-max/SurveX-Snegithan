export const WORKOUT_ROUTINES = [
  {
    id: 'push',
    label: 'Push',
    focus: 'Chest · Shoulders · Arms',
    exercises: [
      { id: 'p1', name: 'Push-ups', target: '3 × 15', done: false },
      { id: 'p2', name: 'Incline Press', target: '3 × 10', done: false },
      { id: 'p3', name: 'Shoulder Press', target: '3 × 12', done: false },
      { id: 'p4', name: 'Tricep Dips', target: '3 × 12', done: false },
      { id: 'p5', name: 'Lateral Raises', target: '3 × 15', done: false },
    ],
  },
  {
    id: 'pull',
    label: 'Pull',
    focus: 'Back · Biceps',
    exercises: [
      { id: 'l1', name: 'Pull-ups', target: '3 × 8', done: false },
      { id: 'l2', name: 'Bent-over Rows', target: '3 × 12', done: false },
      { id: 'l3', name: 'Dumbbell Curls', target: '3 × 12', done: false },
      { id: 'l4', name: 'Face Pulls', target: '3 × 15', done: false },
    ],
  },
  {
    id: 'legs',
    label: 'Legs',
    focus: 'Quads · Glutes · Calves',
    exercises: [
      { id: 'g1', name: 'Squats', target: '4 × 12', done: false },
      { id: 'g2', name: 'Walking Lunges', target: '3 × 10', done: false },
      { id: 'g3', name: 'Romanian Deadlifts', target: '3 × 10', done: false },
      { id: 'g4', name: 'Calf Raises', target: '3 × 20', done: false },
    ],
  },
  {
    id: 'core',
    label: 'Core',
    focus: 'Abs · Stability',
    exercises: [
      { id: 'c1', name: 'Plank Hold', target: '3 × 45s', done: false },
      { id: 'c2', name: 'Leg Raises', target: '3 × 12', done: false },
      { id: 'c3', name: 'Russian Twists', target: '3 × 20', done: false },
      { id: 'c4', name: 'Dead Bug', target: '3 × 10', done: false },
    ],
  },
]

export const TIMER_PRESETS = [
  { label: '0:30', seconds: 30 },
  { label: '0:45', seconds: 45 },
  { label: '1:00', seconds: 60 },
  { label: '1:30', seconds: 90 },
]

export const COACH_LINES = {
  ready: 'Ready when you are, Boss.',
  working: 'Keep moving — strong form!',
  rest: 'Psss… breathe and recover.',
  hyped: 'BOOM! Set crushed!',
  tired: 'Psss… last push, you got this.',
  done: 'Workout complete. Respect, Boss.',
}

export const COACH_MOODS = ['ready', 'working', 'hyped', 'rest', 'tired', 'done']
