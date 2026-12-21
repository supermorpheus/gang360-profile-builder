/* Chapters and questions.
   main: false  -> no open reply box; only the labelled fields are shown.
   short: true  -> single-line reply instead of a large text box.
   fields       -> labelled boxes under the question.
   repeat       -> a group of boxes the person can add more of. */
const GANG360_CHAPTERS = [
  { name: 'A little about you', intro: 'Let’s start with the basics.' },
  { name: 'Your life journey', intro: 'Every journey has a beginning. Let’s rewind a little.' },
  { name: 'Work, adventures & contribution', intro: 'The twists, turns and adventures along the way.' },
  { name: 'Personal journey', intro: 'Let’s get to know you better.' },
  { name: 'Curiosities, passions & inner explorations', intro: 'Beyond work and everyday responsibilities, what makes you come alive?' },
  { name: 'Your community & connections', intro: '' }
];

const GANG360_QUESTIONS = (() => {
  const q = (chapter, question, opts = {}) => ({
    chapter, chapterName: GANG360_CHAPTERS[chapter].name, intro: GANG360_CHAPTERS[chapter].intro,
    question, main: true, short: false, fields: [], repeat: null, ...opts
  });
  const input = (key, label) => ({ key, label, type: 'input' });
  const area = (key, label, placeholder = '') => ({ key, label, type: 'textarea', placeholder });
  const repeat = (add, ...fields) => ({ main: false, repeat: { add, fields } });

  return [
    q(0, 'The Community will refer to you by this name.', { main: false, fields: [input('first', 'First name'), input('last', 'Last name')] }),
    q(0, 'Is there a nickname or another name your friends use?', { short: true }),
    q(0, 'What do you currently spend most of your time doing?'),
    q(0, 'Where do you work currently?', { main: false, fields: [input('org', 'Organization'), input('role', 'Role')] }),
    q(0, 'Is there a quote, saying, book passage or thought that has stayed with you over the years?'),
    q(0, 'If you had to introduce yourself without mentioning your job or designation, what would you say?'),

    q(1, 'Where were you born?', { main: false, fields: [input('born', 'Born in'), input('home', 'Home town')] }),
    q(1, 'What is your earliest or fondest childhood memory?'),
    q(1, 'What were you like as a child? Were you the curious one, the quiet observer, the mischief-maker, the dreamer or something else entirely?'),
    q(1, 'Which school did you study at and where?', repeat('Add another school', input('name', 'School name'), input('location', 'Location'))),
    q(1, 'What did you study in college and where?', repeat('Add another college', input('name', 'College name'), input('location', 'Location'), input('degree', 'Subject / degree'))),
    q(1, 'Any friends, teachers, adventures or incidents that you still remember with a smile during your school or college days?'),
    q(1, 'Was there something you were unusually passionate about while in college?'),

    q(2, 'Let’s talk about how your professional journey began?', { main: false, fields: [input('company', 'First job: company'), input('title', 'First job: title')] }),
    q(2, 'What was the one thing you learnt from this job, if at all?'),
    q(2, 'Is there something that you have worked on that you’re particularly proud of — perhaps something people wouldn’t ordinarily know about?'),

    q(3, 'Have you lived in different cities or countries?', repeat('Add another place', input('place', 'City / country'))),
    q(3, 'What took you to these places?'),
    q(3, 'Which place has left the strongest impression on you, and why?'),
    q(3, 'Looking back, is there a particular experience or turning point that changed the direction of your life?'),
    q(3, 'Would you like to share any aspects of yourself while you were adulting?'),
    q(3, 'What do you think is your most distinctive trait?'),
    q(3, 'Is there a principle or philosophy you try to live by, especially when life gets complicated?'),
    q(3, 'What has been one of the more challenging experiences in your journey? What did it teach you?'),
    q(3, 'Who are some of the people who have had a profound influence on your life?'),

    q(4, 'What are you curious about these days?'),
    q(4, 'Do you do anything outside of your regular work? Something like a hobby or unusual passion?'),
    q(4, 'Is there something you’ve always wanted to learn or try but haven’t got around to yet?'),

    q(5, 'What brings you to Supermorpheus?'),
    q(5, 'What kind of people would you like to interact with?'),
    q(5, 'What are you expecting to find here?'),
    q(5, 'What sort of conversations engage you?'),
    q(5, 'Would you like to collaborate? List the areas or projects you’re looking for people to collaborate on.'),
    q(5, 'What are you happy to help people with? List the areas or specialisations.'),
    q(5, 'Would you like to share your expertise or knowledge with others in the community?', repeat('Add another expertise', input('expertise', 'Expertise'), area('details', 'Share more details', 'For example, through workshops or masterclasses'))),
    q(5, 'Finally, what’s something about you that we haven’t asked, but you’d love people to know?')
  ];
})();

/* The closing "A few quick details" screen. */
const GANG360_DETAILS = [
  { title: 'Where are you based?', fields: [{ key: 'city', label: 'City', type: 'input' }, { key: 'locality', label: 'Locality / area', type: 'input' }] },
  { title: 'Where can people find you online?', fields: [{ key: 'linkedin', label: 'LinkedIn', type: 'input' }, { key: 'instagram', label: 'Instagram', type: 'input' }, { key: 'website', label: 'Website', type: 'input' }, { key: 'social', label: 'Other social profiles', type: 'input' }] },
  { title: 'More details about', fields: [{ key: 'work', label: 'Your work', type: 'textarea' }, { key: 'creative', label: 'Creative projects', type: 'textarea' }, { key: 'writing', label: 'Writing, videos, podcasts', type: 'textarea' }, { key: 'portfolio', label: 'Personal website or portfolio', type: 'textarea' }] }
];
