const MONTHS = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
}

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export function toDateKey(year, monthIndex, day) {
  const m = String(monthIndex + 1).padStart(2, '0')
  const d = String(day).padStart(2, '0')
  return `${year}-${m}-${d}`
}

export function formatReadableDate(year, monthIndex, day) {
  return `${MONTH_NAMES[monthIndex]} ${day}, ${year}`
}

function titleCase(text) {
  return text
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/(^|\s)\S/g, (ch) => ch.toUpperCase())
}

function extractTime(input) {
  const match = input.match(/\bat\s+(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)/i)
  return match ? match[1].toUpperCase().replace(/\s+/, ' ') : 'All day'
}

function detectTone(title) {
  const lower = title.toLowerCase()
  if (lower.includes('review') || lower.includes('audit') || lower.includes('sync')) {
    return 'blue'
  }
  if (lower.includes('launch') || lower.includes('ship') || lower.includes('release')) {
    return 'green'
  }
  if (lower.includes('deadline') || lower.includes('urgent') || lower.includes('freeze')) {
    return 'rose'
  }
  if (lower.includes('off') || lower.includes('holiday') || lower.includes('travel')) {
    return 'amber'
  }
  return 'blue'
}

function extractTitle(rawInput, dateMatchText) {
  let cleaned = rawInput

  if (dateMatchText) {
    cleaned = cleaned.replace(dateMatchText, ' ')
  }

  const asMatch = rawInput.match(/\bas\s+(?:a|an|the)?\s*([^.,!]+?)(?:\s+at\s+\d|$)/i)
  if (asMatch && asMatch[1].trim()) {
    return titleCase(asMatch[1])
  }

  cleaned = cleaned
    .replace(/\b(update|mark|set|schedule|add|book|put|plan|create|block|make|move)\b/gi, ' ')
    .replace(/\b(on|for|at|to|as|the|a|an|my|boss's|boss|calendar|please|can you|could you)\b/gi, ' ')
    .replace(/\d{1,2}(?::\d{2})?\s*(?:am|pm)/gi, ' ')
    .replace(/[.,!?]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  return cleaned ? titleCase(cleaned) : 'Review Day'
}

/**
 * Parses natural-language scheduling requests like:
 * - "Update January 2 as a review day."
 * - "Update Jan 1 as review day"
 * - "Schedule team sync on Jan 5 at 10am"
 * - "Mark December 31 as holiday"
 */
export function parseCalendarRequest(rawInput, defaultYear = 2027) {
  const input = rawInput.trim()
  if (!input) return null

  const monthKeys = Object.keys(MONTHS).join('|')
  const monthFirstRegex = new RegExp(
    `\\b(${monthKeys})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s*(\\d{4}))?\\b`,
    'i'
  )
  const dayFirstRegex = new RegExp(
    `\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?(${monthKeys})\\.?(?:,?\\s*(\\d{4}))?\\b`,
    'i'
  )

  let monthIndex = 0
  let day = 2
  let year = defaultYear
  let dateMatchText = ''
  let matchedDate = false

  const m1 = input.match(monthFirstRegex)
  const m2 = input.match(dayFirstRegex)

  if (m1) {
    monthIndex = MONTHS[m1[1].toLowerCase()]
    day = Math.min(31, Math.max(1, parseInt(m1[2], 10)))
    year = m1[3] ? parseInt(m1[3], 10) : monthIndex === 11 ? 2026 : defaultYear
    dateMatchText = m1[0]
    matchedDate = true
  } else if (m2) {
    day = Math.min(31, Math.max(1, parseInt(m2[1], 10)))
    monthIndex = MONTHS[m2[2].toLowerCase()]
    year = m2[3] ? parseInt(m2[3], 10) : monthIndex === 11 ? 2026 : defaultYear
    dateMatchText = m2[0]
    matchedDate = true
  }

  // Clamp day to actual days in that month
  const maxDay = new Date(year, monthIndex + 1, 0).getDate()
  day = Math.min(day, maxDay)

  const title = extractTitle(input, dateMatchText)
  const time = extractTime(input)
  const tone = detectTone(title)
  const dateKey = toDateKey(year, monthIndex, day)
  const isRemoval = /\b(remove|delete|clear|cancel)\b/i.test(input)

  return {
    id: `ai-${Date.now()}`,
    raw: input,
    year,
    monthIndex,
    day,
    dateKey,
    readableDate: formatReadableDate(year, monthIndex, day),
    title,
    time,
    tone,
    source: 'ai',
    action: isRemoval ? 'remove' : 'update',
    matchedDate,
  }
}
