/**
 * Intelligent emotion, mood & facial reaction engine for Snegithan.
 * Detects:
 * 1. Explicit commands ("smile", "be angry", "wink at me", "look sleepy", etc.)
 * 2. Natural emotional cues in everyday chat & voice
 * 3. Emojis & punctuation signals ("?!", "!!!")
 *
 * Returns { emotion, label, reply, isExplicitCommand, accent }.
 */

export const EMOTION_META = {
  calm: { label: 'Calm', accent: '#191918', tint: 'rgba(35, 131, 226, 0.16)' },
  happy: { label: 'Happy', accent: '#2383e2', tint: 'rgba(56, 189, 248, 0.24)' },
  excited: { label: 'Excited', accent: '#0ea5e9', tint: 'rgba(14, 165, 233, 0.28)' },
  love: { label: 'Warm', accent: '#e15b7d', tint: 'rgba(244, 114, 182, 0.22)' },
  wink: { label: 'Playful', accent: '#2383e2', tint: 'rgba(56, 189, 248, 0.24)' },
  curious: { label: 'Curious', accent: '#2383e2', tint: 'rgba(96, 165, 250, 0.22)' },
  thinking: { label: 'Thinking', accent: '#1d4ed8', tint: 'rgba(59, 130, 246, 0.22)' },
  listening: { label: 'Listening', accent: '#2383e2', tint: 'rgba(56, 189, 248, 0.26)' },
  surprised: { label: 'Surprised', accent: '#f59e0b', tint: 'rgba(251, 191, 36, 0.24)' },
  sad: { label: 'Gentle', accent: '#5b7ca6', tint: 'rgba(125, 161, 204, 0.24)' },
  angry: { label: 'Serious', accent: '#d94848', tint: 'rgba(239, 68, 68, 0.2)' },
  sleepy: { label: 'Sleepy', accent: '#64748b', tint: 'rgba(148, 163, 184, 0.24)' },
  proud: { label: 'Proud', accent: '#15803d', tint: 'rgba(34, 197, 94, 0.2)' },
  confused: { label: 'Confused', accent: '#6366f1', tint: 'rgba(129, 140, 248, 0.2)' },
}

export const MOOD_CYCLE = [
  'calm',
  'happy',
  'wink',
  'excited',
  'curious',
  'love',
  'surprised',
  'proud',
  'thinking',
  'confused',
  'sad',
  'angry',
  'sleepy',
]

const EMOTION_RULES = [
  {
    emotion: 'wink',
    patterns: [/\bwink\b/i, /\bplayful\b/i, /\bcheeky\b/i, /\bflirt/i, /\bsmirk\b/i, /😉|😏/],
    reply: 'Right on it, Boss.',
  },
  {
    emotion: 'love',
    patterns: [
      /\blove\b/i,
      /\badore\b/i,
      /\bheart\b/i,
      /\bthank(s| you)\b/i,
      /\bappreciate\b/i,
      /\bcute\b/i,
      /\bsweet\b/i,
      /\bmiss you\b/i,
      /❤️|😍|🥰|💖|💕/,
    ],
    reply: 'Always here for you, Boss.',
  },
  {
    emotion: 'excited',
    patterns: [
      /\bexcited\b/i,
      /\byay\b/i,
      /\bwoohoo\b/i,
      /\bawesome\b/i,
      /\bamazing\b/i,
      /\bparty\b/i,
      /\blet'?s go\b/i,
      /\bbig news\b/i,
      /\blaunch day\b/i,
      /🎉|🥳|🤩|🔥|!!+/,
    ],
    reply: 'Energy is high — let’s make it happen!',
  },
  {
    emotion: 'proud',
    patterns: [
      /\bproud\b/i,
      /\bnailed it\b/i,
      /\bcrushed it\b/i,
      /\bsuccess\b/i,
      /\bcompleted\b/i,
      /\bwe did it\b/i,
      /\bconfident\b/i,
      /\bboss mode\b/i,
      /\bcool\b/i,
      /😎|💪|🏆/,
    ],
    reply: 'Nicely done, Boss.',
  },
  {
    emotion: 'happy',
    patterns: [
      /\bhappy\b/i,
      /\bsmile\b/i,
      /\bgrin\b/i,
      /\bcheerful\b/i,
      /\bglad\b/i,
      /\bjoy\b/i,
      /\bgreat\b/i,
      /\bgood morning\b/i,
      /\bnice\b/i,
      /\bhaha\b/i,
      /\blol\b/i,
      /\blaugh\b/i,
      /😊|😄|😁|🙂|😀|😂/,
    ],
    reply: 'Feeling bright today.',
  },
  {
    emotion: 'surprised',
    patterns: [
      /\bsurpris/i,
      /\bshock/i,
      /\bwhoa\b/i,
      /\bwow\b/i,
      /\bomg\b/i,
      /\bseriously\b/i,
      /\bunbelievable\b/i,
      /\bno way\b/i,
      /\?!+/,
      /😮|😲|🤯|😳/,
    ],
    reply: 'Oh — didn’t see that coming!',
  },
  {
    emotion: 'angry',
    patterns: [
      /\bangry\b/i,
      /\bmad\b/i,
      /\bfurious\b/i,
      /\bannoy/i,
      /\bfrustrat/i,
      /\bhate\b/i,
      /\bfrown\b/i,
      /\bserious\b/i,
      /\bstrict\b/i,
      /\bfocus mode\b/i,
      /\burgent\b/i,
      /😡|😠|😤|💢/,
    ],
    reply: 'Got it — staying sharp.',
  },
  {
    emotion: 'sad',
    patterns: [
      /\bsad\b/i,
      /\bunhappy\b/i,
      /\bcry\b/i,
      /\bsorry\b/i,
      /\bdown\b/i,
      /\bdisappoint/i,
      /\bhurt\b/i,
      /\blonely\b/i,
      /\bupset\b/i,
      /\bworst\b/i,
      /\bmiss\b/i,
      /😢|😭|😞|😔|☹️/,
    ],
    reply: 'I’ve got your back — take it easy.',
  },
  {
    emotion: 'sleepy',
    patterns: [
      /\bsleepy\b/i,
      /\bsleep\b/i,
      /\btired\b/i,
      /\bexhaust/i,
      /\byawn\b/i,
      /\bnap\b/i,
      /\bgood\s?night\b/i,
      /\bbed\b/i,
      /\bmidnight\b/i,
      /😴|🥱|😪|💤/,
    ],
    reply: 'Quiet hours mode. Rest well, Boss.',
  },
  {
    emotion: 'confused',
    patterns: [
      /\bconfus/i,
      /\bweird\b/i,
      /\bpuzzl/i,
      /\bdon'?t understand\b/i,
      /\bhuh\b/i,
      /\bwhat\s*\?\s*$/i,
      /\bstrange\b/i,
      /😕|😵|🤷/,
    ],
    reply: 'Wait — run that by me once more?',
  },
  {
    emotion: 'curious',
    patterns: [
      /\bcurious\b/i,
      /\bwonder/i,
      /\bwhy\b/i,
      /\bhow\b/i,
      /\binteresting\b/i,
      /\braise.*brow/i,
      /\bskeptical\b/i,
      /\?\s*$/,
      /🤨|🧐/,
    ],
    reply: 'Ooh, tell me more.',
  },
  {
    emotion: 'thinking',
    patterns: [
      /\bthink/i,
      /\bhmm+\b/i,
      /\bmaybe\b/i,
      /\bplan/i,
      /\bconsider\b/i,
      /\banalyz/i,
      /🤔/,
    ],
    reply: 'Let me think that through.',
  },
  {
    emotion: 'calm',
    patterns: [
      /\bcalm\b/i,
      /\bnormal\b/i,
      /\breset\b/i,
      /\bneutral\b/i,
      /\bdefault\b/i,
      /\brelax\b/i,
      /\bpeace\b/i,
    ],
    reply: 'Calm and ready.',
  },
]

const EXPLICIT_VERB_REGEX =
  /\b(be|look|act|show|make|feel|change|switch|give|turn|go|do|set|react|expression|mood|emotion|face|reaction)\b/i

/**
 * Analyzes text or voice transcript for mood/emotion/facial reaction cues.
 * Returns null if no emotional cue is found.
 */
export function detectEmotion(rawText) {
  const text = (rawText || '').trim()
  if (!text) return null

  const hasExplicitVerb = EXPLICIT_VERB_REGEX.test(text)

  for (const rule of EMOTION_RULES) {
    if (rule.patterns.some((re) => re.test(text))) {
      const meta = EMOTION_META[rule.emotion] || EMOTION_META.calm
      // Single-word mood commands like "wink", "smile", "sad" also count as explicit
      const isShortCommand = text.split(/\s+/).length <= 3
      return {
        emotion: rule.emotion,
        label: meta.label,
        accent: meta.accent,
        tint: meta.tint,
        reply: rule.reply,
        isExplicitCommand: hasExplicitVerb || isShortCommand,
      }
    }
  }

  return null
}

/**
 * Heuristic check for whether a message is purely asking for an emotion/reaction
 * rather than updating Boss's Calendar.
 */
export function isPureEmotionMessage(rawText, parsedCalendar) {
  const emotion = detectEmotion(rawText)
  if (!emotion) return false
  if (parsedCalendar && parsedCalendar.matchedDate) return false
  const hasCalendarIntent =
    /\b(calendar|schedule|update|mark|add|book|remove|delete|clear|cancel|review|meeting|sync|day)\b/i.test(
      rawText
    )
  if (hasCalendarIntent && !emotion.isExplicitCommand) return false
  return true
}
