/**
 * Intelligent emotion, mood & facial reaction engine for Snegithan (22 moods).
 * Detects explicit commands, natural chat/voice cues, emojis, and punctuation.
 */

export const EMOTION_META = {
  calm: { label: 'Calm', accent: '#0d0d0d', tint: 'rgba(35, 131, 226, 0.14)' },
  happy: { label: 'Happy', accent: '#0d0d0d', tint: 'rgba(56, 189, 248, 0.2)' },
  laughing: { label: 'Laughing', accent: '#0d0d0d', tint: 'rgba(56, 189, 248, 0.22)' },
  excited: { label: 'Excited', accent: '#0d0d0d', tint: 'rgba(14, 165, 233, 0.24)' },
  love: { label: 'Warm', accent: '#0d0d0d', tint: 'rgba(244, 114, 182, 0.18)' },
  wink: { label: 'Playful', accent: '#0d0d0d', tint: 'rgba(56, 189, 248, 0.2)' },
  smug: { label: 'Smug', accent: '#0d0d0d', tint: 'rgba(35, 131, 226, 0.16)' },
  proud: { label: 'Proud', accent: '#0d0d0d', tint: 'rgba(34, 197, 94, 0.16)' },
  shy: { label: 'Shy', accent: '#0d0d0d', tint: 'rgba(244, 114, 182, 0.16)' },
  curious: { label: 'Curious', accent: '#0d0d0d', tint: 'rgba(96, 165, 250, 0.18)' },
  thinking: { label: 'Thinking', accent: '#0d0d0d', tint: 'rgba(59, 130, 246, 0.18)' },
  listening: { label: 'Listening', accent: '#0d0d0d', tint: 'rgba(56, 189, 248, 0.22)' },
  surprised: { label: 'Surprised', accent: '#0d0d0d', tint: 'rgba(251, 191, 36, 0.2)' },
  mindblown: { label: 'Mindblown', accent: '#0d0d0d', tint: 'rgba(56, 189, 248, 0.24)' },
  relieved: { label: 'Relieved', accent: '#0d0d0d', tint: 'rgba(56, 189, 248, 0.18)' },
  sigh: { label: 'Sigh', accent: '#0d0d0d', tint: 'rgba(148, 163, 184, 0.18)' },
  sad: { label: 'Gentle', accent: '#0d0d0d', tint: 'rgba(125, 161, 204, 0.2)' },
  annoyed: { label: 'Annoyed', accent: '#0d0d0d', tint: 'rgba(148, 163, 184, 0.22)' },
  angry: { label: 'Angry', accent: '#0d0d0d', tint: 'rgba(239, 68, 68, 0.16)' },
  confused: { label: 'Confused', accent: '#0d0d0d', tint: 'rgba(129, 140, 248, 0.18)' },
  speechless: { label: 'Speechless', accent: '#0d0d0d', tint: 'rgba(148, 163, 184, 0.16)' },
  sleepy: { label: 'Sleepy', accent: '#0d0d0d', tint: 'rgba(148, 163, 184, 0.2)' },
}

export const MOOD_CYCLE = [
  'calm',
  'happy',
  'laughing',
  'wink',
  'excited',
  'love',
  'smug',
  'proud',
  'shy',
  'curious',
  'thinking',
  'surprised',
  'mindblown',
  'relieved',
  'sigh',
  'confused',
  'speechless',
  'annoyed',
  'angry',
  'sad',
  'sleepy',
]

const EMOTION_RULES = [
  {
    emotion: 'mindblown',
    patterns: [/\bmind\s?blown\b/i, /\bhead explod/i, /\binsane\b/i, /\bblown away\b/i, /\bboom\b/i, /🤯/],
    reply: 'Psss — mind officially blown.',
  },
  {
    emotion: 'laughing',
    patterns: [
      /\blaugh/i,
      /\bhahaha+/i,
      /\bhaha\b/i,
      /\blmao\b/i,
      /\brofl\b/i,
      /\bhilarious\b/i,
      /\bcrack(ed|ing) up\b/i,
      /\bfunny\b/i,
      /\blol\b/i,
      /😂|🤣|😆/,
    ],
    reply: 'Haha, good one Boss.',
  },
  {
    emotion: 'relieved',
    patterns: [/\breliev/i, /\bphew\b/i, /\bthank goodness\b/i, /\bfinally done\b/i, /\bexhale\b/i, /😌|😮‍💨/],
    reply: 'Psss… crisis averted.',
  },
  {
    emotion: 'sigh',
    patterns: [/\bsigh\b/i, /\bugh\b/i, /\bpsss+\b/i, /\bsteam\b/i, /\bexhaust/i, /\bheavy day\b/i, /💨|😒/],
    reply: 'Psss… let that one go.',
  },
  {
    emotion: 'annoyed',
    patterns: [/\bannoy/i, /\bbruh\b/i, /\bseriously\?\s*$/i, /\bnot again\b/i, /\beye\s?roll\b/i, /\bmeh\b/i, /🙄|😑/],
    reply: 'Psss… really?',
  },
  {
    emotion: 'shy',
    patterns: [/\bshy\b/i, /\bblush/i, /\bembarrass/i, /\bbashful\b/i, /\boops\b/i, /\bawkward\b/i, /😳|🤭|😊/],
    reply: 'Okay, maybe a little shy.',
  },
  {
    emotion: 'smug',
    patterns: [/\bsmug\b/i, /\bsmooth\b/i, /\btoo easy\b/i, /\beasy peasy\b/i, /\bnaturally\b/i, /😏/],
    reply: 'Too smooth, Boss.',
  },
  {
    emotion: 'speechless',
    patterns: [/\bspeechless\b/i, /\bdeadpan\b/i, /\bblank\b/i, /\bno words\b/i, /^\.\.\.+$/, /😐|😶/],
    reply: '...',
  },
  {
    emotion: 'wink',
    patterns: [/\bwink\b/i, /\bplayful\b/i, /\bcheeky\b/i, /\bsmirk\b/i, /😉/],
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
      /\blet'?s go\b/i,
      /\bparty\b/i,
      /\blaunch day\b/i,
      /🎉|🥳|🤩|🔥|!!+/,
    ],
    reply: 'Energy is high!',
  },
  {
    emotion: 'proud',
    patterns: [
      /\bproud\b/i,
      /\bnailed it\b/i,
      /\bcrushed it\b/i,
      /\bsuccess\b/i,
      /\bwe did it\b/i,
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
      /😄|😁|🙂|😀/,
    ],
    reply: 'Feeling bright today.',
  },
  {
    emotion: 'surprised',
    patterns: [/\bsurpris/i, /\bshock/i, /\bwhoa\b/i, /\bwow\b/i, /\bomg\b/i, /\bno way\b/i, /\?!+/, /😮|😲/],
    reply: 'Oh — didn’t see that coming!',
  },
  {
    emotion: 'angry',
    patterns: [
      /\bangry\b/i,
      /\bmad\b/i,
      /\bfurious\b/i,
      /\bfrustrat/i,
      /\bhate\b/i,
      /\bfrown\b/i,
      /\bserious\b/i,
      /\burgent\b/i,
      /😡|😠|😤|💢/,
    ],
    reply: 'Psss — staying sharp.',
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
      /\bmiss\b/i,
      /😢|😭|😞|😔|☹️/,
    ],
    reply: 'I’ve got your back.',
  },
  {
    emotion: 'sleepy',
    patterns: [/\bsleepy\b/i, /\bsleep\b/i, /\btired\b/i, /\byawn\b/i, /\bnap\b/i, /\bgood\s?night\b/i, /😴|🥱|😪|💤/],
    reply: 'Psss… quiet hours.',
  },
  {
    emotion: 'confused',
    patterns: [/\bconfus/i, /\bweird\b/i, /\bpuzzl/i, /\bhuh\b/i, /\bdon'?t understand\b/i, /\bstrange\b/i, /😕|😵|🤷/],
    reply: 'Wait — once more?',
  },
  {
    emotion: 'curious',
    patterns: [/\bcurious\b/i, /\bwonder\b/i, /\bwhy\b/i, /\bhow\b/i, /\binteresting\b/i, /\?\s*$/, /🤨|🧐/],
    reply: 'Ooh, tell me more.',
  },
  {
    emotion: 'thinking',
    patterns: [/\bthink/i, /\bhmm+\b/i, /\bmaybe\b/i, /\bconsider\b/i, /\banalyz/i, /🤔/],
    reply: 'Thinking it through…',
  },
  {
    emotion: 'calm',
    patterns: [/\bcalm\b/i, /\bnormal\b/i, /\breset\b/i, /\bneutral\b/i, /\bdefault\b/i, /\brelax\b/i],
    reply: 'Calm and ready.',
  },
]

const EXPLICIT_VERB_REGEX =
  /\b(be|look|act|show|make|feel|change|switch|give|turn|go|do|set|react|expression|mood|emotion|face|reaction)\b/i

export function detectEmotion(rawText) {
  const text = (rawText || '').trim()
  if (!text) return null

  const hasExplicitVerb = EXPLICIT_VERB_REGEX.test(text)

  for (const rule of EMOTION_RULES) {
    if (rule.patterns.some((re) => re.test(text))) {
      const meta = EMOTION_META[rule.emotion] || EMOTION_META.calm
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
