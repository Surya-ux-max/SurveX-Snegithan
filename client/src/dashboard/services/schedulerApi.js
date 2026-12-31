import { API_BASE_URL, API_ENDPOINTS } from './apiEndpoints'
import { parseCalendarRequest } from '../utils/calendarParser'
import { INITIAL_CALENDAR_EVENTS } from '../utils/initialEvents'

const HAS_BACKEND = Boolean(API_BASE_URL && API_BASE_URL.trim().length > 0)

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`API ${response.status}: ${response.statusText}`)
  }

  return response.status === 204 ? null : response.json()
}

/**
 * Interprets a natural-language text or voice scheduling prompt.
 * Falls back cleanly to the local parser when VITE_API_BASE_URL is unset.
 */
export async function interpretSchedulePrompt({
  text,
  inputMode = 'text',
  defaultYear = 2027,
}) {
  if (HAS_BACKEND) {
    return requestJson(API_ENDPOINTS.AI_INTERPRET, {
      method: 'POST',
      body: JSON.stringify({
        text,
        inputMode,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        defaultYear,
      }),
    })
  }

  return parseCalendarRequest(text, defaultYear)
}

/**
 * Fetches Boss's Calendar events (for a given year/month when backend is live).
 */
export async function fetchCalendarEvents({ year, monthIndex } = {}) {
  if (HAS_BACKEND) {
    const query =
      typeof year === 'number' && typeof monthIndex === 'number'
        ? `?year=${year}&month=${monthIndex}`
        : ''
    return requestJson(`${API_ENDPOINTS.CALENDAR_EVENTS}${query}`)
  }

  return INITIAL_CALENDAR_EVENTS
}

/**
 * Creates a calendar event from an AI-interpreted update or manual action.
 */
export async function createCalendarEvent(eventPayload) {
  if (HAS_BACKEND) {
    return requestJson(API_ENDPOINTS.CALENDAR_EVENT_CREATE, {
      method: 'POST',
      body: JSON.stringify(eventPayload),
    })
  }

  return eventPayload
}

/**
 * Deletes a single calendar event by ID.
 */
export async function deleteCalendarEventById(eventId) {
  if (HAS_BACKEND) {
    return requestJson(API_ENDPOINTS.CALENDAR_EVENT_BY_ID(eventId), {
      method: 'DELETE',
    })
  }

  return { deleted: true, id: eventId }
}

/**
 * Clears all events scheduled on a specific dateKey (YYYY-MM-DD).
 */
export async function clearCalendarDate(dateKey) {
  if (HAS_BACKEND) {
    return requestJson(API_ENDPOINTS.CALENDAR_CLEAR_DATE(dateKey), {
      method: 'DELETE',
    })
  }

  return { cleared: true, dateKey }
}

/**
 * Lists recent scheduler prompts from history.
 */
export async function fetchSchedulerHistory() {
  if (HAS_BACKEND) {
    return requestJson(API_ENDPOINTS.HISTORY_LIST)
  }

  return []
}
