export interface TenseBreakdown {
  subject: string;
  auxiliary: string;
  verb: string;
}

export interface Tense {
  id: string;
  name: string;
  formula: string;
  breakdown: TenseBreakdown;
  explanation: string;
  examples: string[];
  usageNotes: string[];
}

export const tenses: Tense[] = [
  {
    id: 'simple-present',
    name: 'Simple Present',
    formula: 'Subject + Verb (base form / s/es)',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: '—',
      verb: 'work / works'
    },
    explanation: 'Used for habits, general truths, and permanent situations. The verb takes -s or -es with third person singular (he, she, it).',
    examples: [
      'I work at a tech company.',
      'She writes code every day.',
      'The sun rises in the east.'
    ],
    usageNotes: [
      'Expresses habitual actions',
      'States facts and general truths',
      'Describes permanent situations'
    ]
  },
  {
    id: 'present-continuous',
    name: 'Present Continuous',
    formula: 'Subject + am/is/are + Verb-ing',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: 'am / is / are',
      verb: 'working'
    },
    explanation: 'Used for actions happening right now or temporary situations around the present time.',
    examples: [
      'I am working on a new project.',
      'She is learning React.',
      'They are building a web application.'
    ],
    usageNotes: [
      'Actions happening at the moment of speaking',
      'Temporary situations',
      'Future arrangements (with time expressions)'
    ]
  },
  {
    id: 'present-perfect',
    name: 'Present Perfect',
    formula: 'Subject + has/have + Past Participle',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: 'has / have',
      verb: 'worked'
    },
    explanation: 'Connects past actions to the present. Used for experiences, changes, and actions with present results.',
    examples: [
      'I have worked here for five years.',
      'She has finished the project.',
      'They have visited Paris twice.'
    ],
    usageNotes: [
      'Life experiences (without specific time)',
      'Actions with present results',
      'Situations that started in the past and continue'
    ]
  },
  {
    id: 'present-perfect-continuous',
    name: 'Present Perfect Continuous',
    formula: 'Subject + has/have + been + Verb-ing',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: 'has / have been',
      verb: 'working'
    },
    explanation: 'Emphasizes the duration of an action that started in the past and continues to the present.',
    examples: [
      'I have been working here since 2020.',
      'She has been learning TypeScript for three months.',
      'They have been developing this feature all week.'
    ],
    usageNotes: [
      'Emphasizes duration of ongoing actions',
      'Actions that recently stopped with visible results',
      'Often used with "for" and "since"'
    ]
  },
  {
    id: 'simple-past',
    name: 'Simple Past',
    formula: 'Subject + Verb (past form)',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: '—',
      verb: 'worked'
    },
    explanation: 'Used for completed actions at a specific time in the past.',
    examples: [
      'I worked at Google last year.',
      'She wrote the documentation yesterday.',
      'They launched the product in 2023.'
    ],
    usageNotes: [
      'Completed actions in the past',
      'Specific time mentioned or understood',
      'Sequential past events'
    ]
  },
  {
    id: 'past-continuous',
    name: 'Past Continuous',
    formula: 'Subject + was/were + Verb-ing',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: 'was / were',
      verb: 'working'
    },
    explanation: 'Used for actions in progress at a specific moment in the past or interrupted actions.',
    examples: [
      'I was working when you called.',
      'She was coding at 10 PM last night.',
      'They were discussing the bug when the meeting ended.'
    ],
    usageNotes: [
      'Actions in progress at a specific past time',
      'Interrupted actions',
      'Background actions in storytelling'
    ]
  },
  {
    id: 'past-perfect',
    name: 'Past Perfect',
    formula: 'Subject + had + Past Participle',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: 'had',
      verb: 'worked'
    },
    explanation: 'Used for actions completed before another past action. Shows which action happened first.',
    examples: [
      'I had finished the code before the deadline.',
      'She had already left when I arrived.',
      'They had tested everything before deployment.'
    ],
    usageNotes: [
      'Action completed before another past action',
      'Shows sequence of past events',
      'Often used with "before", "after", "already"'
    ]
  },
  {
    id: 'past-perfect-continuous',
    name: 'Past Perfect Continuous',
    formula: 'Subject + had + been + Verb-ing',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: 'had been',
      verb: 'working'
    },
    explanation: 'Emphasizes the duration of an action that was ongoing before another past action.',
    examples: [
      'I had been working for hours before I took a break.',
      'She had been debugging for two days when she found the issue.',
      'They had been planning the feature for months before starting.'
    ],
    usageNotes: [
      'Duration of action before another past action',
      'Cause of a past situation',
      'Emphasizes continuous nature'
    ]
  },
  {
    id: 'simple-future',
    name: 'Simple Future',
    formula: 'Subject + will + Verb (base form)',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: 'will',
      verb: 'work'
    },
    explanation: 'Used for predictions, spontaneous decisions, and promises about the future.',
    examples: [
      'I will work on this tomorrow.',
      'She will finish the project next week.',
      'They will launch the app in December.'
    ],
    usageNotes: [
      'Predictions about the future',
      'Spontaneous decisions',
      'Promises and offers'
    ]
  },
  {
    id: 'future-continuous',
    name: 'Future Continuous',
    formula: 'Subject + will + be + Verb-ing',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: 'will be',
      verb: 'working'
    },
    explanation: 'Used for actions that will be in progress at a specific time in the future.',
    examples: [
      'I will be working at 9 PM tonight.',
      'She will be presenting at the conference tomorrow.',
      'They will be testing the feature next Monday.'
    ],
    usageNotes: [
      'Actions in progress at a specific future time',
      'Future plans and arrangements',
      'Polite inquiries about plans'
    ]
  },
  {
    id: 'future-perfect',
    name: 'Future Perfect',
    formula: 'Subject + will + have + Past Participle',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: 'will have',
      verb: 'worked'
    },
    explanation: 'Used for actions that will be completed before a specific time in the future.',
    examples: [
      'I will have finished by 5 PM.',
      'She will have completed the course by next month.',
      'They will have deployed the app before the deadline.'
    ],
    usageNotes: [
      'Actions completed before a future time',
      'Predictions about completed actions',
      'Often used with time expressions'
    ]
  },
  {
    id: 'future-perfect-continuous',
    name: 'Future Perfect Continuous',
    formula: 'Subject + will + have + been + Verb-ing',
    breakdown: {
      subject: 'I / You / We / They / He / She / It',
      auxiliary: 'will have been',
      verb: 'working'
    },
    explanation: 'Emphasizes the duration of an action that will continue up to a specific time in the future.',
    examples: [
      'I will have been working here for 10 years next month.',
      'She will have been coding for 5 hours by midnight.',
      'They will have been developing this for a year by launch.'
    ],
    usageNotes: [
      'Duration of action up to a future point',
      'Emphasizes continuous nature',
      'Often used with "for" and "by"'
    ]
  }
];
