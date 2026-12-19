export type PodId = 'first-party' | 'addressability' | 'rte' | 'supergraph'

export type Source = {
  id: string
  label: string
  period: string
  href?: string
}

export type Pod = {
  id: PodId
  shortName: string
  name: string
  color: string
  activeIssues: number
  status: string
  headline: string
  metrics: Array<{ value: string; label: string; source: string }>
  milestones: string[]
}

export type Twin = {
  id: string
  name: string
  role: string
  pod: PodId
  twinId: string
  sharedSignal: string
  surpriseSignal: string
  gift: string
}

export const report = {
  through: 'December 18, 2026',
  activeIssues: 16015,
  dataIssues: 15420,
  custIssues: 595,
  workStreams: 7,
  pods: 4,
  status: 'Deeply Integrated',
  statusRule:
    'Four pods contributed to seven shared work streams, with documented handoffs spanning graph, activation, event, and first-party infrastructure.',
}

export const monthlyActivity = [
  { month: 'Jan', value: 965 },
  { month: 'Feb', value: 1595 },
  { month: 'Mar', value: 1080 },
  { month: 'Apr', value: 916 },
  { month: 'May', value: 1286 },
  { month: 'Jun', value: 1322 },
  { month: 'Jul', value: 1030 },
  { month: 'Aug', value: 1659 },
  { month: 'Sep', value: 1597 },
  { month: 'Oct', value: 1604 },
  { month: 'Nov', value: 1811 },
  { month: 'Dec*', value: 1150 },
]

export const pods: Pod[] = [
  {
    id: 'first-party',
    shortName: '1PID',
    name: '1st Party Identity',
    color: '#c9ff5b',
    activeIssues: 7630,
    status: 'Foundation layer',
    headline: 'The identity spine kept learning how to merge, separate, and serve.',
    metrics: [
      { value: '7,630', label: 'issues active in 2026', source: 'jira' },
      { value: '4', label: 'quarterly delivery plans', source: '1pid-q4' },
      { value: '7', label: 'shared identity work streams', source: 'work-streams' },
    ],
    milestones: [
      'Expanded the ZID profile and identity-linking foundation.',
      'Advanced merge and unmerge behavior with service teams.',
      'Supported the shared identity spine across activation and events.',
    ],
  },
  {
    id: 'addressability',
    shortName: 'ADDR',
    name: 'Addressability',
    color: '#ffb86b',
    activeIssues: 1447,
    status: 'Scale without drama',
    headline: 'Less noise, fewer calls, and enormous systems staying quiet on the loudest weekend.',
    metrics: [
      { value: '1.6T', label: 'Griffin/MAUI requests in November', source: 'addressability-nov' },
      { value: '99.99%', label: 'Griffin/MAUI availability', source: 'addressability-nov' },
      { value: '38–45%', label: 'fewer MAUI calls in bidder canary', source: 'addressability-nov' },
    ],
    milestones: [
      'Reduced MAUI logging from roughly 3 GB/s to 200 MB/s.',
      'Handled 39.6B November impressions and 565.7M conversions.',
      'Completed Black Friday weekend without a reported incident.',
    ],
  },
  {
    id: 'rte',
    shortName: 'RTE',
    name: 'Real-time Events',
    color: '#a99bff',
    activeIssues: 5190,
    status: 'The live wire',
    headline: 'The stream moved forward while the processors moved home.',
    metrics: [
      { value: '481', label: 'regression tests passed', source: 'rte-nov' },
      { value: '48.9B', label: 'Zync requests in November', source: 'rte-nov' },
      { value: '99.9999%', label: 'Gennaro availability', source: 'rte-nov' },
    ],
    milestones: [
      'Moved first-party tracking from proof of concept toward production.',
      'Returned main and Yahoo processors to EKS with stability protections.',
      'Prepared and scaled event systems for Black Friday.',
    ],
  },
  {
    id: 'supergraph',
    shortName: 'GRAPH',
    name: 'Super Graph',
    color: '#6be7ff',
    activeIssues: 1748,
    status: 'The connective tissue',
    headline: 'The graph became something teams could see, measure, and activate.',
    metrics: [
      { value: '234 / 728', label: 'DWH V2 jobs by December 18', source: 'supergraph-nov-dec' },
      { value: '31.5B', label: 'unused CTV pairs no longer generated', source: 'supergraph-nov-dec' },
      { value: '90 days', label: 'live Exposure Log attribution window', source: 'supergraph-nov-dec' },
    ],
    milestones: [
      'Launched Exposure Log and BizOps audiences in MAUI.',
      'Published the ZID SQL Iceberg table.',
      'Added Home IP and CTV signals to reach clusters.',
    ],
  },
]

export const workStreams = [
  'Unified ID Graph',
  'Advanced ID Linkages',
  'International Expansion',
  'Common Identity Spine',
  'Global Tag / nonID',
  '1st Party Graph Evolution',
  'Athena OS Support',
]

export const receipts = [
  {
    stat: '16,015',
    label: 'unique in-scope issues active in 2026',
    definition: 'Issues in DATA or CUST, in one of four Product Areas, updated from January 1 through December 18.',
    source: 'Jira query using Product Area custom field 10496',
    caveat: 'Monthly counts overlap and are not summed into this number.',
  },
  {
    stat: '3 GB/s → 200 MB/s',
    label: 'MAUI log-volume reduction',
    definition: 'Pod-reported before-and-after logging throughput.',
    source: 'Addressability November update',
    caveat: 'Approximate values as reported by the pod.',
  },
  {
    stat: '31.5B',
    label: 'unused CTV pairs no longer generated',
    definition: 'A removed generation path documented by SuperGraph.',
    source: 'SuperGraph November/December update',
    caveat: 'Operational estimate, not a financial measure.',
  },
  {
    stat: '481',
    label: 'RTE regression tests passed',
    definition: 'The regression suite result reported for November.',
    source: 'Real-time Events November update',
    caveat: 'Point-in-time suite result, not a yearly count.',
  },
]

const twinSeed: Omit<Twin, 'id'>[] = [
  { name: 'Gareth Evans', role: 'Product', pod: 'supergraph', twinId: 'christian-tommerup', sharedSignal: 'Turning identity infrastructure into an activation story', surpriseSignal: 'Both made quieter systems a visible product outcome', gift: 'Borrow Addressability’s canary discipline for the next graph launch' },
  { name: 'Christian Tommerup', role: 'Product', pod: 'addressability', twinId: 'gareth-evans', sharedSignal: 'Turning identity infrastructure into an activation story', surpriseSignal: 'Both made quieter systems a visible product outcome', gift: 'Borrow SuperGraph’s evidence-led launch narrative' },
  { name: 'Søren Frimann', role: 'Engineering', pod: 'supergraph', twinId: 'lyndsey-rathburn', sharedSignal: 'Coordinating foundations that multiple pods depend on', surpriseSignal: 'Their work is most successful when it feels invisible', gift: 'Trade a dependency map for a customer journey map' },
  { name: 'Lyndsey Rathburn', role: 'Product', pod: 'first-party', twinId: 'soren-frimann', sharedSignal: 'Coordinating foundations that multiple pods depend on', surpriseSignal: 'Their work is most successful when it feels invisible', gift: 'Trade a customer journey map for a dependency map' },
  { name: 'Niels Boldt', role: 'Engineering', pod: 'supergraph', twinId: 'ayusman-dikshit', sharedSignal: 'Stewarding the identity spine across team boundaries', surpriseSignal: 'Both pair long-horizon architecture with weekly delivery', gift: 'Exchange one architecture review across pods' },
  { name: 'Ayusman Dikshit', role: 'Engineering', pod: 'first-party', twinId: 'niels-boldt', sharedSignal: 'Stewarding the identity spine across team boundaries', surpriseSignal: 'Both pair long-horizon architecture with weekly delivery', gift: 'Exchange one architecture review across pods' },
  { name: 'Nick Murphy', role: 'Engineering', pod: 'supergraph', twinId: 'abhinav-kumar', sharedSignal: 'Making identity data usable downstream', surpriseSignal: 'Both translate graph complexity into service behavior', gift: 'Pair on a lineage walkthrough' },
  { name: 'Abhinav Kumar', role: 'Engineering', pod: 'first-party', twinId: 'nick-murphy', sharedSignal: 'Making identity data usable downstream', surpriseSignal: 'Both translate graph complexity into service behavior', gift: 'Pair on a lineage walkthrough' },
  { name: 'Gianfranco Abrusci', role: 'Engineering', pod: 'supergraph', twinId: 'aravindh-nathan', sharedSignal: 'Identity quality at the edges of the graph', surpriseSignal: 'Both care about what happens after a link is made', gift: 'Trade a quality dashboard review' },
  { name: 'Aravindh Nathan', role: 'Engineering', pod: 'first-party', twinId: 'gianfranco-abrusci', sharedSignal: 'Identity quality at the edges of the graph', surpriseSignal: 'Both care about what happens after a link is made', gift: 'Trade a quality dashboard review' },
  { name: 'Saurabh Khattry', role: 'Engineering', pod: 'supergraph', twinId: 'vishal-verma', sharedSignal: 'Building durable graph and profile foundations', surpriseSignal: 'Both connect storage decisions to identity outcomes', gift: 'Swap one performance experiment' },
  { name: 'Vishal Verma', role: 'Engineering', pod: 'first-party', twinId: 'saurabh-khattry', sharedSignal: 'Building durable graph and profile foundations', surpriseSignal: 'Both connect storage decisions to identity outcomes', gift: 'Swap one performance experiment' },
  { name: 'Wilson Mai', role: 'Engineering', pod: 'first-party', twinId: 'rohit-gopalan', sharedSignal: 'Connecting first-party signals to event infrastructure', surpriseSignal: 'Both work where product promises meet platform constraints', gift: 'Co-host a first-party signal trace' },
  { name: 'Rohit Gopalan', role: 'Engineering', pod: 'rte', twinId: 'wilson-mai', sharedSignal: 'Connecting first-party signals to event infrastructure', surpriseSignal: 'Both work where product promises meet platform constraints', gift: 'Co-host a first-party signal trace' },
  { name: 'Ilia Petriaev', role: 'Engineering', pod: 'addressability', twinId: 'viktor-dreiling', sharedSignal: 'Keeping high-volume serving systems dependable', surpriseSignal: 'Both mixed migrations with live operations', gift: 'Trade a pre-flight checklist' },
  { name: 'Viktor Dreiling', role: 'Engineering', pod: 'rte', twinId: 'ilia-petriaev', sharedSignal: 'Keeping high-volume serving systems dependable', surpriseSignal: 'Both mixed migrations with live operations', gift: 'Trade a pre-flight checklist' },
  { name: 'Dejan Mijic', role: 'Engineering', pod: 'addressability', twinId: 'peixun-zhang', sharedSignal: 'Modernizing services without interrupting traffic', surpriseSignal: 'Both turned migrations into reliability work', gift: 'Pair on one rollback game day' },
  { name: 'Peixun Zhang', role: 'Engineering', pod: 'rte', twinId: 'dejan-mijic', sharedSignal: 'Modernizing services without interrupting traffic', surpriseSignal: 'Both turned migrations into reliability work', gift: 'Pair on one rollback game day' },
  { name: 'Manoj Kumar', role: 'Engineering', pod: 'addressability', twinId: 'vijayabhaskar-kalusivalingam', sharedSignal: 'Operating at real-time scale', surpriseSignal: 'Both find leverage in repeatable safeguards', gift: 'Exchange one load-test recipe' },
  { name: 'Vijayabhaskar Kalusivalingam', role: 'Engineering', pod: 'rte', twinId: 'manoj-kumar', sharedSignal: 'Operating at real-time scale', surpriseSignal: 'Both find leverage in repeatable safeguards', gift: 'Exchange one load-test recipe' },
  { name: 'Maxim Schuwalow', role: 'Engineering', pod: 'addressability', twinId: 'wiem-zine-elabidine', sharedSignal: 'Reducing noisy work in high-throughput systems', surpriseSignal: 'Both turn observability into product confidence', gift: 'Swap one signal-to-noise audit' },
  { name: 'Wiem Zine Elabidine', role: 'Engineering', pod: 'rte', twinId: 'maxim-schuwalow', sharedSignal: 'Reducing noisy work in high-throughput systems', surpriseSignal: 'Both turn observability into product confidence', gift: 'Swap one signal-to-noise audit' },
  { name: 'Mikhail Malikov', role: 'Engineering', pod: 'addressability', twinId: 'jose-lorenzo-caspe', sharedSignal: 'Protecting service quality through change', surpriseSignal: 'Both combine implementation work with operational care', gift: 'Review one another’s service health rubric' },
  { name: 'Jose Lorenzo Caspe', role: 'Engineering', pod: 'rte', twinId: 'mikhail-malikov', sharedSignal: 'Protecting service quality through change', surpriseSignal: 'Both combine implementation work with operational care', gift: 'Review one another’s service health rubric' },
  { name: 'Ramkumar Srinivasan', role: 'Engineering', pod: 'addressability', twinId: 'anuranjan-prakash', sharedSignal: 'Scaling critical paths for peak demand', surpriseSignal: 'Both made Black Friday preparation part of daily engineering', gift: 'Run a joint peak-readiness review' },
  { name: 'Anuranjan Prakash', role: 'Engineering', pod: 'rte', twinId: 'ramkumar-srinivasan', sharedSignal: 'Scaling critical paths for peak demand', surpriseSignal: 'Both made Black Friday preparation part of daily engineering', gift: 'Run a joint peak-readiness review' },
  { name: 'Shairine Manlosa', role: 'Quality', pod: 'addressability', twinId: 'janzen-yumiaco', sharedSignal: 'Making confidence repeatable', surpriseSignal: 'Both turn edge cases into team memory', gift: 'Build one shared regression story' },
  { name: 'Janzen Yumiaco', role: 'Quality', pod: 'addressability', twinId: 'shairine-manlosa', sharedSignal: 'Making confidence repeatable', surpriseSignal: 'Both turn edge cases into team memory', gift: 'Build one shared regression story' },
]

const slugify = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/ø/g, 'o')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const twins: Twin[] = twinSeed.map((person) => ({ ...person, id: slugify(person.name) }))

export const sources: Source[] = [
  { id: 'jira', label: 'Jira annual and monthly activity queries', period: 'Jan 1–Dec 18, 2026' },
  { id: 'work-streams', label: '2026 Identity Work Streams', period: '2026', href: 'https://zetaglobal.atlassian.net/wiki/spaces/DL/pages/1076527147' },
  { id: 'supergraph-nov-dec', label: 'SuperGraph November/December update', period: 'Nov 1–Dec 18, 2026', href: 'https://zetaglobal.atlassian.net/wiki/spaces/DL/pages/3148972105' },
  { id: 'addressability-nov', label: 'Addressability November update', period: 'November 2026', href: 'https://zetaglobal.atlassian.net/wiki/spaces/DL/pages/3069083688' },
  { id: 'rte-nov', label: 'Real-time Events November update', period: 'November 2026', href: 'https://zetaglobal.atlassian.net/wiki/spaces/DL/pages/3128656053' },
  { id: '1pid-q4', label: '1PID Q4 plan', period: 'Q4 2026', href: 'https://zetaglobal.atlassian.net/wiki/spaces/DL/pages/2581856282' },
]

export const nextTrack = [
  { title: 'Audience lifecycle on ZID', text: 'Unify graph, audience, and activation work around one durable identity spine.' },
  { title: 'Identity quality as a product', text: 'Make quality, lineage, and measurement visible enough to guide daily decisions.' },
  { title: 'Regional graph infrastructure', text: 'Carry 2026’s international groundwork into a practical hosted graph model.' },
  { title: 'First-party at the edge', text: 'Move tracking and first-party graph evolution from implementation into repeatable adoption.' },
]
