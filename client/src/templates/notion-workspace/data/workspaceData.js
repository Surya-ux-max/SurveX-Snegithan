export const HERO_PAGES = [
  {
    id: 'scaling',
    title: 'Scaling plans',
    crumb: 'Workspace / Strategy',
    summary:
      'Align hiring, agent automations, and Q3 infrastructure milestones in one living doc.',
    prompt: 'Summarize blockers across our Q3 scaling checklist.',
    agentNote: 'Synced live with doc blocks. Ready to draft your next sprint update.',
    tasks: [
      { id: 't1', label: 'Finalize agent onboarding checklist', tag: 'Ops', done: true },
      { id: 't2', label: 'Review EU data residency spec', tag: 'Security', done: true },
      { id: 't3', label: 'Ship self-serve teamspace templates', tag: 'Product', done: false },
      { id: 't4', label: 'Publish customer migration guide', tag: 'Docs', done: false },
    ],
  },
  {
    id: 'roadmap',
    title: 'Product roadmap',
    crumb: 'Workspace / EPD',
    summary:
      'Track every spec, launch gate, and autonomous review workflow from draft to release.',
    prompt: 'Highlight items ready for design sign-off this week.',
    agentNote: '2 specs awaiting review. Context Hub links pulled from recent PR notes.',
    tasks: [
      { id: 'r1', label: 'Context Hub connector v2', tag: 'Core', done: true },
      { id: 'r2', label: 'Inline slash-command blocks', tag: 'Editor', done: false },
      { id: 'r3', label: 'Multi-agent permission roles', tag: 'Enterprise', done: false },
    ],
  },
  {
    id: 'weekly',
    title: 'Weekly notes',
    crumb: 'Workspace / Standup',
    summary:
      'Decisions, owner assignments, and follow-up tasks automatically indexed for your agents.',
    prompt: 'Turn Monday standup notes into owned action blocks.',
    agentNote: 'Captured 3 decisions from today’s sync. Zero unresolved mentions.',
    tasks: [
      { id: 'w1', label: 'Share launch KPI snapshot with leadership', tag: 'GTM', done: true },
      { id: 'w2', label: 'Audit billing webhook retries', tag: 'Infra', done: false },
      { id: 'w3', label: 'Confirm design QA schedule', tag: 'Design', done: false },
    ],
  },
]

export const TRUSTED_LOGOS = [
  { name: 'Kestrel', variant: 'square' },
  { name: 'Northstar', variant: 'diamond' },
  { name: 'Verve', variant: 'circle' },
  { name: 'Linearity', variant: 'square' },
  { name: 'Mono Press', variant: 'circle' },
]

export const HUB_TABS = {
  gtm: {
    id: 'gtm',
    label: 'GTM',
    symbol: '★',
    comment: '“Can Ops Agent prep the Q3 expansion brief before the partner call?”',
    commentAuthor: 'Maya · GTM Lead',
    rows: [
      { title: 'Enterprise pilot deck refresh', owner: '@maya', status: 'In review', tone: 'blue' },
      { title: 'Partner enablement playbook', owner: '@devon', status: 'Ready', tone: 'green' },
      { title: 'Annual pricing FAQ update', owner: '@nina', status: 'Draft', tone: 'amber' },
      { title: 'Customer story: Kestrel AI', owner: '@lucas', status: 'Live', tone: 'green' },
      { title: 'Q3 outbound messaging matrix', owner: '@maya', status: 'Blocked', tone: 'rose' },
    ],
  },
  epd: {
    id: 'epd',
    label: 'EPD',
    symbol: '✎',
    comment: '“Pull the latest latency numbers into the rollout doc before Friday.”',
    commentAuthor: 'Arjun · Staff Eng',
    rows: [
      { title: 'Streaming block sync protocol', owner: '@arjun', status: 'Shipped', tone: 'green' },
      { title: 'Context index sharding RFC', owner: '@tessa', status: 'In review', tone: 'blue' },
      { title: 'Mobile table touch gestures', owner: '@sam', status: 'Draft', tone: 'amber' },
      { title: 'SSO SAML metadata importer', owner: '@arjun', status: 'Ready', tone: 'green' },
      { title: 'Rate-limit fallback alerts', owner: '@kai', status: 'Blocked', tone: 'rose' },
    ],
  },
  cx: {
    id: 'cx',
    label: 'CX',
    symbol: '◉',
    comment: '“Summarize top onboarding questions for the new welcome guide.”',
    commentAuthor: 'Claire · CX Ops',
    rows: [
      { title: 'First-week workspace checklist', owner: '@claire', status: 'Live', tone: 'green' },
      { title: 'Migration concierge runbook', owner: '@omar', status: 'In review', tone: 'blue' },
      { title: 'Agent prompt library v1', owner: '@claire', status: 'Ready', tone: 'green' },
      { title: 'Escalation SLA matrix', owner: '@priya', status: 'Draft', tone: 'amber' },
      { title: 'Renewal health scoring rules', owner: '@omar', status: 'In review', tone: 'blue' },
    ],
  },
}

export const ORBIT_BADGES = [
  {
    id: 'star',
    label: '✦',
    name: 'Gemini Sync',
    source: 'Source: Gemini Notes',
    modifier: 'slt-orbit-badge--star',
    reply: 'Indexed 14 executive meeting transcripts and linked owners to Acme HQ tasks.',
  },
  {
    id: 'burst',
    label: '✹',
    name: 'Pulse CRM',
    source: 'Source: Pulse CRM',
    modifier: 'slt-orbit-badge--burst',
    reply: 'Flagged 2 enterprise accounts waiting on security questionnaire sign-off.',
  },
  {
    id: 'knot',
    label: '⌘',
    name: 'Core Wiki',
    source: 'Source: Core Wiki',
    modifier: 'slt-orbit-badge--knot',
    reply: 'Cross-referenced 38 internal specs so replies stay grounded in policy.',
  },
  {
    id: 'box',
    label: 'box',
    name: 'Box Drive',
    source: 'Source: Box Drive',
    modifier: 'slt-orbit-badge--box',
    reply: 'Attached the latest signed MSA and onboarding PDFs directly to this brief.',
  },
  {
    id: 'hex',
    label: 'HEX',
    name: 'Hex Metrics',
    source: 'Source: Hex Metrics',
    modifier: 'slt-orbit-badge--hex',
    reply: 'Live adoption dashboard shows 94% weekly active workspaces across GTM & EPD.',
  },
  {
    id: 'arc',
    label: 'A',
    name: 'Arc Mail',
    source: 'Source: Arc Mail',
    modifier: 'slt-orbit-badge--arc',
    reply: 'Captured 3 customer feature requests from this morning’s feedback thread.',
  },
]

export const DECK_CARDS = [
  {
    id: 'kestrel',
    team: 'Kestrel AI',
    role: 'Agent Ops',
    themeClass: 'slt-deck-card--kestrel',
    favorites: ['Launch Hub', 'Model Evals'],
    agents: [
      { initials: 'OP', name: 'Ops Agent', bg: '#e8f1fd' },
      { initials: 'QA', name: 'Eval Runner', bg: '#eef0f4' },
    ],
    spaces: ['Core Research', 'Release Notes'],
  },
  {
    id: 'studio',
    team: 'Studio 24',
    role: 'Brand & Design',
    themeClass: 'slt-deck-card--studio',
    favorites: ['Design Crit', 'Asset Library'],
    agents: [
      { initials: 'CR', name: 'Copy Coach', bg: '#fcece5' },
      { initials: 'BR', name: 'Brand Guard', bg: '#f6f2e9' },
    ],
    spaces: ['Campaigns', 'Systems'],
  },
  {
    id: 'prism',
    team: 'Prism Grid',
    role: 'Product Eng',
    themeClass: 'slt-deck-card--prism',
    favorites: ['RFC Index', 'Sprint 14'],
    agents: [
      { initials: 'PR', name: 'PR Reviewer', bg: '#f3e8ff' },
      { initials: 'IN', name: 'Incident Bot', bg: '#fce7f3' },
    ],
    spaces: ['Platform', 'Architecture'],
  },
  {
    id: 'olive',
    team: 'Olive Ops',
    role: 'People & Finance',
    themeClass: 'slt-deck-card--olive',
    favorites: ['Hiring Loop', 'Q3 Budget'],
    agents: [
      { initials: 'FN', name: 'Spend Watch', bg: '#ecfccb' },
      { initials: 'HR', name: 'Onboarder', bg: '#f1f5eb' },
    ],
    spaces: ['Handbook', 'Leadership'],
  },
  {
    id: 'cloud',
    team: 'Cloud Docs',
    role: 'Knowledge Base',
    themeClass: 'slt-deck-card--cloud',
    favorites: ['API Guides', 'Changelog'],
    agents: [
      { initials: 'DC', name: 'Doc Steward', bg: '#e6eff8' },
      { initials: 'TR', name: 'Translator', bg: '#eef2f6' },
    ],
    spaces: ['Developers', 'Support'],
  },
  {
    id: 'pressroom',
    team: 'Pressroom',
    role: 'Editorial',
    themeClass: 'slt-deck-card--pressroom',
    favorites: ['Issue #42', 'Style Guide'],
    agents: [
      { initials: 'ED', name: 'Fact Checker', bg: '#fdf2e3' },
      { initials: 'PB', name: 'Publisher', bg: '#f5efe6' },
    ],
    spaces: ['Stories', 'Newsroom'],
  },
]

export const PLAYGROUND_TABS = [
  {
    id: 'docs',
    label: 'Docs',
    heading: 'Structured documents that think ahead.',
    description:
      'Compose specs, briefs, and onboarding playbooks with clean composable blocks your whole team and AI agents can read natively.',
    lines: [
      { cmd: '/heading', text: 'Welcome Boss — Workspace Overview' },
      { cmd: '/callout', text: 'Agent status: Onboarded & indexed 42 pages' },
      { cmd: '/toggle', text: 'Expand Q3 milestones and owner notes' },
    ],
  },
  {
    id: 'wiki',
    label: 'Wiki',
    heading: 'One verified home for team truth.',
    description:
      'Organize policies, handbooks, and architecture records with automatic verification badges and clear page ownership.',
    lines: [
      { cmd: 'verified', text: 'Security Handbook · Updated 2h ago' },
      { cmd: 'owner', text: '@maya · GTM Playbook & Pricing Rules' },
      { cmd: 'linked', text: 'Referenced by 6 active agent workflows' },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    heading: 'Ship faster with living roadmaps.',
    description:
      'Turn scattered notes into owned task tables with instant status filtering, timelines, and live completion rollups.',
    lines: [
      { cmd: 'status', text: 'In Review · Context Hub Connector v2' },
      { cmd: 'due', text: 'Fri · Self-serve teamspace templates' },
      { cmd: 'progress', text: '18 / 24 launch tasks completed' },
    ],
  },
  {
    id: 'agent',
    label: 'AI Agent',
    heading: 'Autonomous help grounded in your docs.',
    description:
      'Ask questions, generate weekly digests, or draft action items with full source citations pointing directly back to Slate blocks.',
    lines: [
      { cmd: 'prompt', text: '“Brief me on what changed while I was away.”' },
      { cmd: 'source', text: 'Acme HQ / GTM + EPD Weekly Notes' },
      { cmd: 'ready', text: 'Drafted 3 follow-ups awaiting your approval' },
    ],
  },
]

export const PRICING_TIERS = [
  {
    id: 'free',
    name: 'Free',
    monthly: '$0',
    annual: '$0',
    unit: 'per seat / mo',
    description: 'For individuals and small teams getting started with structured docs.',
    cta: 'Start free',
    featured: false,
    features: [
      'Unlimited pages & basic blocks',
      '1 onboarded workspace agent',
      '7-day page version history',
      'Shareable public docs',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    monthly: '$15',
    annual: '$12',
    unit: 'per seat / mo',
    description: 'For growing teams connecting live Context Hub tools and agents.',
    cta: 'Try Business free',
    featured: true,
    badge: 'Most popular',
    features: [
      'Unlimited teamspaces & wikis',
      'Context Hub tool connectors',
      'Synced AI Agent sidebar & citations',
      'SAML SSO & granular permissions',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthly: 'Custom',
    annual: 'Custom',
    unit: 'tailored plan',
    description: 'For organizations requiring dedicated governance and custom SLAs.',
    cta: 'Request a demo',
    featured: false,
    features: [
      'Dedicated data residency regions',
      'Audit logs & SCIM provisioning',
      'Custom agent guardrails & evaluations',
      'Priority onboarding & solutions lead',
    ],
  },
]

export const FOOTER_COLUMNS = [
  {
    heading: 'Product',
    links: ['Docs & Blocks', 'Teamspaces', 'Context Hub', 'AI Agents', 'Pricing'],
  },
  {
    heading: 'Solutions',
    links: ['Product Teams', 'Engineering', 'Go-To-Market', 'Operations', 'Enterprise'],
  },
  {
    heading: 'Resources',
    links: ['Documentation', 'Templates', 'API Reference', 'Changelog', 'Community'],
  },
  {
    heading: 'Company',
    links: ['About', 'Customers', 'Security', 'Careers', 'Contact'],
  },
]
