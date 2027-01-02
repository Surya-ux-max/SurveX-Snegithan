/**
 * Centralized API endpoint registry for the Snegithan / Boss's Calendar backend.
 * Set VITE_API_BASE_URL in client/.env when connecting to your live server
 * (e.g. VITE_API_BASE_URL=http://localhost:5000/api/v1).
 */

export const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL) || ''

export const API_ENDPOINTS = {
  // AI Scheduler & Intent Interpretation
  AI_INTERPRET: '/ai/interpret',         // POST   { text, inputMode: 'text' | 'voice', timezone, defaultYear }
  AI_EMOTION: '/ai/emotion',             // POST   { text, inputMode } -> { emotion, label, reply }
  AI_VOICE_TRANSCRIBE: '/ai/transcribe', // POST   multipart/form-data { audio } (optional server STT fallback)
  AI_STREAM_WS: '/ai/stream',            // WS     optional real-time token/state/emotion stream

  // Boss's Calendar CRUD
  CALENDAR_EVENTS: '/calendar/events',                    // GET    ?year=2027&month=0
  CALENDAR_EVENT_CREATE: '/calendar/events',              // POST   { dateKey, title, time, tone, source }
  CALENDAR_EVENT_BY_ID: (id) => `/calendar/events/${id}`, // PATCH / DELETE
  CALENDAR_CLEAR_DATE: (dateKey) => `/calendar/dates/${dateKey}`, // DELETE all events on dateKey

  // Prompt History
  HISTORY_LIST: '/scheduler/history', // GET    recent scheduler prompts
  HISTORY_CREATE: '/scheduler/history', // POST  save executed prompt

  // Workout Coach
  WORKOUT_ROUTINES: '/workout/routines',                 // GET    all routines + exercises
  WORKOUT_EXERCISE_CREATE: '/workout/exercises',         // POST   { routineId, name, target }
  WORKOUT_EXERCISE_BY_ID: (id) => `/workout/exercises/${id}`, // PATCH / DELETE
}
