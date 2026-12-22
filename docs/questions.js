/* Chapters and questions.
   optional     -> can be skipped; everything else must be answered.
   main: false  -> no open reply box; only the labelled boxes are shown.
   short: true  -> single-line reply instead of a large text box.
   fields       -> labelled boxes under the question.
   repeats      -> groups of boxes the person can add more of. */
const GANG360_CHAPTERS = [
  { name: 'A little about you', intro: 'Let’s start with the basics.' },
  { name: 'Your life journey', intro: 'Every journey has a beginning. Let’s rewind a little.' },
  { name: 'Work, adventures & contribution', intro: 'The twists, turns and adventures along the way.' },
  { name: 'Personal journey', intro: 'Let’s get to know you better.' },
  { name: 'Curiosities, passions & inner explorations', intro: '' },
  { name: 'Your community & connections', intro: '' }
];

const GANG360_QUESTIONS = (() => {
  const q = (chapter, question, opts = {}) => ({
    chapter, chapterName: GANG360_CHAPTERS[chapter].name, intro: GANG360_CHAPTERS[chapter].intro,
    question, optional: false, main: true, short: false, fields: [], repeats: [], note: '', ...opts
  });
  const input = (key, label, extra = {}) => ({ key, label, type: 'input', ...extra });
  const group = (add, fields, title = '') => ({ add, fields, title });
  const optional = { optional: true };

  return [
    q(0, 'The Community will refer to you by this name.', {
      main: false,
      fields: [input('first', 'First name', { prefill: 'Sample' }), input('last', 'Last name', { prefill: 'Member', optional: true })],
      note: 'Pre-filled from your login. Change it if you like. (This demo uses a sample name.)'
    }),
    q(0, 'Is there a nickname or another name your friends use?', { ...optional, short: true }),
    q(0, 'What do you currently spend most of your time doing?'),
    q(0, 'Where do you work currently?', { main: false, fields: [input('org', 'Organization'), input('role', 'Role')] }),
    q(0, 'Where are you based out of?', { main: false, fields: [input('city', 'City'), input('location', 'Location / area')] }),
    q(0, 'Is there a quote, saying, book passage or thought that has stayed with you over the years?'),
    q(0, 'If you had to introduce yourself without mentioning your job or designation, what would you say?'),

    q(1, 'Where were you born?', { main: false, fields: [input('born', 'Born in'), input('home', 'Home town')] }),
    q(1, 'Which city, town or village did you grow up in?', { short: true }),
    q(1, 'Which school did you study at and where?', { main: false, repeats: [group('Add another school', [input('name', 'School name'), input('location', 'Location')])] }),
    q(1, 'What did you study in college and where?', { main: false, repeats: [group('Add another college', [input('name', 'College name'), input('location', 'Location'), input('degree', 'Subject / degree')])] }),
    q(1, 'What were you like as a child? Were you the curious one, the quiet observer, the mischief-maker, the dreamer or something else entirely? Share some details of what you remember from your growing up years.'),

    q(2, 'Let’s talk about how your professional journey began?', { main: false, fields: [input('company', 'First job: company'), input('title', 'First job: title')] }),
    q(2, 'What was the one thing you learnt from this job, if at all?', optional),
    q(2, 'Is there something that you have worked on that you’re particularly proud of — perhaps something people wouldn’t ordinarily know about?'),

    q(3, 'Looking back, is there a particular experience or turning point that changed the direction of your life?', optional),
    q(3, 'How has your journey been as a professional / entrepreneur? Would you like to share any learnings, disappointments or anything that has impacted you while you were adulting?'),
    q(3, 'Is there a principle or philosophy you try to live your life by, especially when life gets complicated?'),

    q(4, 'Beyond work and everyday responsibilities, what makes you come alive? What are your curiosities or quirks?'),
    q(4, 'Do you do anything outside of your regular work? Something like a hobby or unusual passion?'),
    q(4, 'Is there something you’ve always wanted to learn or try but haven’t got around to yet? Say, learn to skydive, play the piano, anything?', optional),

    q(5, 'What brings you to Supermorpheus?'),
    q(5, 'What kind of people would you like to interact with?'),
    q(5, 'Would you like to share or offer your expertise or knowledge with others in the community, or collaborate with them?', {
      ...optional, main: false,
      repeats: [
        group('Add another', [input('item', '')], 'Yes, I would love to collaborate on:'),
        group('Add another', [input('item', '')], 'Yes, I would love to do workshops / masterclasses on:')
      ]
    }),
    q(5, 'Finally, what’s something about you that we haven’t asked, but you’d love people to know?', optional)
  ];
})();

/* The closing "A few quick details" screen. The links are optional; the photograph is required. */
const GANG360_DETAILS = [
  { title: 'Where can people find you online?', fields: [{ key: 'linkedin', label: 'LinkedIn' }, { key: 'instagram', label: 'Instagram' }, { key: 'website', label: 'Website — work / portfolio' }, { key: 'personal', label: 'Personal website' }] },
  { title: 'Other links', fields: [{ key: 'work', label: 'Your work' }, { key: 'creative', label: 'Creative projects' }, { key: 'writing', label: 'Writing, videos, podcasts' }, { key: 'social', label: 'Any other social presence like X, GitHub, Reddit…' }] }
];
