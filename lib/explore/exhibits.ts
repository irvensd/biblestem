import type { Topic } from './collections'

function esv(reference: string) {
  const path = encodeURIComponent(reference.replaceAll('–', '-'))
  return [reference + ' · ESV', 'https://www.esv.org/verses/' + path + '/'] as const
}

export const sources = {
  siege: [
    'BiblePlaces · Lachish relief in the British Museum',
    'https://www.bibleplaces.com/blog/2014/08/artifact-of-month-siege-of-lachish-wall/',
  ],
  palace: [
    'Livius · Lachish relief drawing and date',
    'https://www.livius.org/pictures/iraq/mosul-nineveh/nineveh-palace-of-senacherib/nineveh-palace-of-senacherib-lachish-relief',
  ],
  psalm46: esv('Psalm 46:10'),
  psalm119: esv('Psalm 119:105'),
  kings: esv('2 Kings 18:9–17'),
  chronology: [
    'Themelios · Competing chronologies of the Hebrew kings',
    'https://www.thegospelcoalition.org/themelios/article/has-the-chronology-of-the-hebrew-kings-been-finally-settled/',
  ],
  isa36: esv('Isaiah 36:1–3'),
  isa53: esv('Isaiah 53:3–11'),
  witnesses: [
    'Isaiah 53:11 · NIV textual notes a–b',
    'https://www.biblegateway.com/passage/?search=Isaiah+53%3A11&version=NIV',
  ],
  scroll: [
    'Israel Museum · Great Isaiah Scroll, p. 10 (PDF)',
    'https://museum.imj.org.il/pdf/dss-english.pdf#page=10',
  ],
  museum: [
    'Israel Museum · A Voice from the Desert',
    'https://www.imj.org.il/en/exhibitions/voice-desert',
  ],
  john: esv('John 11:32–36'),
  matthew: esv('Matthew 8:16–17'),
  hebrews: esv('Hebrews 2:14–18'),
  canon: [
    'My Jewish Learning · Torah, Prophets and Writings',
    'https://www.myjewishlearning.com/article/hebrew-bible/',
  ],
  codex: [
    'Center for the Study of New Testament Manuscripts · GA 01 facsimile',
    'https://manuscripts.csntm.org/manuscript/View/GA_01',
  ],
  press: [
    'Library of Congress · The Gutenberg Bible',
    'https://www.loc.gov/exhibits/bibles/the-gutenberg-bible.html',
  ],
  english: [
    'Library of Congress · Other Bibles, King James Bible',
    'https://www.loc.gov/exhibits/bibles/other-bibles.html',
  ],
} as const
export type Source = keyof typeof sources
type Kind =
  | 'Established history'
  | 'Approximate date'
  | 'Biblical account'
  | 'Textual evidence'
  | 'Disputed chronology'
  | 'Interpretation'
  | 'Theological interpretation'
  | 'Fulfillment quotation'
  | 'Source analysis'
  | 'Scholarly question'
export interface Exhibit {
  label: string
  title: string
  kind: Kind
  body: string
  question: string
  refs: [Source, ...Source[]]
}
export interface Activity {
  prompt: string
  items: Exhibit[]
  check: { question: string; answers: [string, string, string]; correct: 0 | 1 | 2; why: string }
  next: Topic
}

const siege: Exhibit = {
  label: '701 BCE',
  title: 'The siege of Lachish',
  kind: 'Established history',
  body: 'Sennacherib’s campaign against Judah included the capture of Lachish. A series of stone panels from his palace in Nineveh depicts the siege.',
  question: 'Where did the event happen, and where was its story displayed?',
  refs: ['siege', 'palace', 'kings'],
}
const scroll: Exhibit = {
  label: '120–100 BCE',
  title: 'The Great Isaiah Scroll',
  kind: 'Approximate date',
  body: 'The Israel Museum dates this Hebrew copy of Isaiah to a range of years. Its text is close to the Masoretic tradition. The dating applies to this particular copy.',
  question: 'Can the age of a copy establish when its author first wrote the book?',
  refs: ['scroll', 'museum'],
}
const codex: Exhibit = {
  label: '4th century CE',
  title: 'Codex Sinaiticus',
  kind: 'Approximate date',
  body: 'This Greek manuscript was copied on parchment. Open the facsimile viewer and select a page. Notice how the columns and line breaks organize the writing.',
  question: 'What do you learn from the page that a typed transcription leaves out?',
  refs: ['codex'],
}
const printing: Exhibit = {
  label: 'Around 1455',
  title: 'The Gutenberg Bible',
  kind: 'Approximate date',
  body: 'The Library of Congress places the likely completion of printing in late 1455 in Mainz. In this copy, the headings and initial letters were decorated by hand.',
  question: 'Which parts of the book still relied on handwork?',
  refs: ['press'],
}
const english: Exhibit = {
  label: '1611',
  title: 'The King James Bible',
  kind: 'Established history',
  body: 'The King James translation appeared in English in 1611. The Library of Congress describes a large edition with a map, a calendar and genealogical charts.',
  question: 'How might a map change the way someone reads a journey?',
  refs: ['english'],
}
const lachish: Exhibit = {
  label: 'Lachish',
  title: 'A message leaves Lachish',
  kind: 'Biblical account',
  body: 'In Isaiah 36, the Assyrian king sends his representative from Lachish to Jerusalem. A relief from Nineveh depicts the siege of Lachish from the Assyrian point of view.',
  question: 'Which detail comes from the narrative? Which comes from the relief?',
  refs: ['isa36', 'siege'],
}
const jerusalem: Exhibit = {
  label: 'Jerusalem',
  title: 'Outside Jerusalem',
  kind: 'Biblical account',
  body: 'Isaiah places the encounter at the conduit of the upper pool. Compare the account in 2 Kings. The texts give endpoints without specifying a complete itinerary.',
  question: 'Why would a map of every turn overstate what the passage says?',
  refs: ['isa36', 'kings'],
}
const difference: Exhibit = {
  label: 'Compare',
  title: 'One word in Isaiah 53:11',
  kind: 'Textual evidence',
  body: 'The NIV footnotes identify a reading about light in the Dead Sea Scrolls and an alternative in the Masoretic Text. The comparison here summarizes those notes. It is not a transcription of a manuscript page.',
  question: 'Open footnotes a and b. What changes when the translator follows a different reading?',
  refs: ['witnesses', 'isa53'],
}
const interpretation: Exhibit = {
  label: 'Interpret',
  title: 'What does preservation mean?',
  kind: 'Theological interpretation',
  body: 'BibleStem understands preservation as God’s care for Scripture through its transmission. This is a theological conviction. A comparison of readings can document continuity and differences in the wording.',
  question:
    'How would you explain the difference between an observation about a text and a conviction about God?',
  refs: ['scroll', 'witnesses'],
}
const limit: Exhibit = {
  label: 'Limits',
  title: 'What the panel leaves open',
  kind: 'Source analysis',
  body: 'The relief is evidence of how the Assyrian court represented Lachish. It cannot by itself establish each detail of the conversation in Jerusalem or settle a theological claim.',
  question: 'What other sources would you look for before reaching a broader conclusion?',
  refs: ['siege', 'isa36'],
}
const variantCheck: Activity['check'] = {
  question: 'What can a comparison of Isaiah 53:11 establish?',
  answers: [
    'Every copy is identical.',
    'Different witnesses preserve different wording here.',
    'The date when the book was composed.',
  ],
  correct: 1,
  why: 'A variant documents a particular difference. Its significance needs interpretation, and one verse cannot settle the history of a whole book.',
}
const historyCheck: Activity['check'] = {
  question: 'Which date belongs to the production of a particular copy?',
  answers: [
    'The estimated date of the Great Isaiah Scroll',
    'The year an author first conceived a passage',
    'The date of the events it describes',
  ],
  correct: 0,
  why: 'A physical manuscript, a literary composition and the events a text describes have separate histories.',
}
const evidenceCheck: Activity['check'] = {
  question: 'Which claim does the palace relief directly support?',
  answers: [
    'The exact words spoken in Jerusalem',
    'Every proposed date in the reign of Hezekiah',
    'An Assyrian representation of the siege of Lachish survives',
  ],
  correct: 2,
  why: 'The subject and origin of the panel are documented. Further claims need their own evidence.',
}

export const activities: Record<Topic, Activity> = {
  timeline: {
    prompt: 'Select a date to investigate the event and its sources.',
    items: [siege, scroll, codex, printing, english],
    check: historyCheck,
    next: 'history-of-scripture',
  },
  maps: {
    prompt: 'Trace the journey in Isaiah 36. Select each place to compare the accounts.',
    items: [lachish, jerusalem],
    check: {
      question: 'What can the journey line show with confidence?',
      answers: [
        'An exact ancient road',
        'The order of the two locations in Isaiah 36',
        'How long the journey took',
      ],
      correct: 1,
      why: 'The narrative gives the origin and destination. The connecting line only indicates direction.',
    },
    next: 'context',
  },
  manuscripts: {
    prompt:
      'Examine the evidence behind a translation choice. Switch between readings to isolate the difference.',
    items: [difference, scroll, { ...codex, label: 'Open a codex' }, interpretation],
    check: variantCheck,
    next: 'investigations',
  },
  connections: {
    prompt:
      'Follow the theme of suffering. Select a passage to investigate why it belongs in this thread.',
    items: [
      {
        label: 'Isaiah 53:3–5',
        title: 'The suffering servant',
        kind: 'Biblical account',
        body: 'Isaiah describes a figure marked by rejection and grief who carries the pain of others. Follow the thread to John to see how a narrative portrays sorrow.',
        question: 'Who experiences pain here, and whose pain is carried?',
        refs: ['isa53'],
      },
      {
        label: 'John 11:35',
        title: 'Grief in a shared moment',
        kind: 'Interpretation',
        body: 'John describes Jesus weeping with mourners. BibleStem connects this scene to Isaiah through the theme of grief. John does not introduce this verse as a quotation of Isaiah.',
        question: 'What is the difference between sharing a theme and quoting another passage?',
        refs: ['john', 'isa53'],
      },
      {
        label: 'Matthew 8:17',
        title: 'A prophet quoted by name',
        kind: 'Fulfillment quotation',
        body: 'Matthew describes Jesus healing sick people, then quotes Isaiah 53:4. Matthew presents these healings as fulfillment of the prophet’s words. Compare that explicit link with the shared theme in John.',
        question: 'Which words tell you that Matthew himself connects this scene to Isaiah?',
        refs: ['matthew', 'isa53'],
      },
      {
        label: 'Hebrews 2:18',
        title: 'From suffering to help',
        kind: 'Interpretation',
        body: 'Hebrews links the suffering and testing of Jesus with his ability to help others. Read verses 14 through 18 to trace that argument.',
        question: 'How does the author move from experience to compassion?',
        refs: ['hebrews', 'john'],
      },
    ],
    check: {
      question: 'What connects John 11:35 and Isaiah 53 in this study?',
      answers: [
        'A shared theme of grief',
        'A verbatim quotation',
        'An identical historical setting',
      ],
      correct: 0,
      why: 'This is a thematic connection. The passages use different settings and forms of writing.',
    },
    next: 'manuscripts',
  },
  'history-of-scripture': {
    prompt: 'Explore how texts were written, collected, copied, printed and translated.',
    items: [
      { ...scroll, label: 'Copying' },
      {
        label: 'Collection',
        title: 'How books are grouped',
        kind: 'Source analysis',
        body: 'The Hebrew Bible groups its books into Torah, Prophets and Writings. Look for the books of Kings among the Prophets. Where would you look for them in your own Bible?',
        question: 'Does changing the order of books also change the words within them?',
        refs: ['canon'],
      },
      { ...codex, label: 'Parchment' },
      { ...printing, label: 'Printing' },
      { ...english, label: 'Translation' },
    ],
    check: historyCheck,
    next: 'manuscripts',
  },
  context: {
    prompt: 'Investigate the people, power and disputed dates behind the story in 2 Kings 18.',
    items: [
      {
        label: 'Sennacherib',
        title: 'The Assyrian king',
        kind: 'Established history',
        body: 'Sennacherib campaigned in Judah in 701 BCE. Palace reliefs in Nineveh depict the capture of Lachish from the perspective of the Assyrian court.',
        question: 'How might the intended audience influence a royal account?',
        refs: ['kings', 'palace', 'siege'],
      },
      {
        label: 'Hezekiah',
        title: 'Judah’s response',
        kind: 'Biblical account',
        body: 'In 2 Kings 18:13–16, Hezekiah sends a message to Sennacherib at Lachish and pays tribute. Read the parallel opening in Isaiah 36 and look for what each account includes.',
        question: 'Which details of the tribute are specific to the Kings passage?',
        refs: ['kings', 'isa36'],
      },
      {
        label: 'Dating debate',
        title: 'Counting the years',
        kind: 'Disputed chronology',
        body: 'Compare the years of Hezekiah’s reign in 2 Kings 18:9–10 and 18:13. One proposed chronology counts a period when Hezekiah shared the throne with his father. Other reconstructions use only his sole reign. The dates depend on the starting point.',
        question: 'Which dates rest on a proposed way of counting the years?',
        refs: ['kings', 'chronology'],
      },
    ],
    check: evidenceCheck,
    next: 'evidence',
  },
  evidence: {
    prompt: 'Compare a photograph of the Lachish relief with the biblical narrative.',
    items: [
      { ...siege, label: 'Object', title: 'The Lachish reliefs' },
      { ...lachish, label: 'Text' },
      limit,
    ],
    check: evidenceCheck,
    next: 'maps',
  },
  investigations: {
    prompt: 'How did Isaiah reach us? Follow the three clues in order, then test your conclusion.',
    items: [
      { ...scroll, label: '1 · The copy' },
      { ...difference, label: '2 · The variant' },
      { ...interpretation, label: '3 · The meaning' },
    ],
    check: variantCheck,
    next: 'connections',
  },
}
