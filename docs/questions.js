const GANG360_QUESTIONS = [
  {
    "chapter": 0,
    "chapterName": "A little about you",
    "intro": "Let's start with the basics.",
    "question": "What would you like people to call you? Is there a nickname or another name your friends use?"
  },
  {
    "chapter": 0,
    "chapterName": "A little about you",
    "intro": "Let's start with the basics.",
    "question": "What do you currently spend most of your time doing? Tell us about your work, organisation or current pursuits."
  },
  {
    "chapter": 0,
    "chapterName": "A little about you",
    "intro": "Let's start with the basics.",
    "question": "Is there a quote, saying, book passage or thought that has stayed with you over the years? What does it mean to you?"
  },
  {
    "chapter": 0,
    "chapterName": "A little about you",
    "intro": "Let's start with the basics.",
    "question": "If you had to introduce yourself without mentioning your job or designation, what would you say?"
  },
  {
    "chapter": 1,
    "chapterName": "Your life journey",
    "intro": "Every journey has a beginning. Let's rewind a little.",
    "question": "Where were you born, and what was the place like? What is your earliest or fondest childhood memory?"
  },
  {
    "chapter": 1,
    "chapterName": "Your life journey",
    "intro": "Every journey has a beginning. Let's rewind a little.",
    "question": "What were you like as a child? Were you the curious one, the quiet observer, the mischief-maker, the dreamer or something else entirely?"
  },
  {
    "chapter": 1,
    "chapterName": "Your life journey",
    "intro": "Every journey has a beginning. Let's rewind a little.",
    "question": "What did you love doing when you were growing up? Was there something you were unusually passionate about?"
  },
  {
    "chapter": 1,
    "chapterName": "Your life journey",
    "intro": "Every journey has a beginning. Let's rewind a little.",
    "question": "What was school or college like? Any friends, teachers, adventures or incidents that you still remember with a smile?"
  },
  {
    "chapter": 1,
    "chapterName": "Your life journey",
    "intro": "Every journey has a beginning. Let's rewind a little.",
    "question": "Have you lived in different cities or countries? Which place has left the strongest impression on you, and why?"
  },
  {
    "chapter": 1,
    "chapterName": "Your life journey",
    "intro": "Every journey has a beginning. Let's rewind a little.",
    "question": "Looking back, is there a particular experience or turning point that changed the direction of your life?"
  },
  {
    "chapter": 2,
    "chapterName": "Work, adventures & contribution",
    "intro": "The twists, turns and adventures along the way.",
    "question": "How did your professional journey begin? What was your first job, venture or meaningful pursuit like?"
  },
  {
    "chapter": 2,
    "chapterName": "Work, adventures & contribution",
    "intro": "The twists, turns and adventures along the way.",
    "question": "What are some of the different roles, ventures or projects you've been involved in? Which one taught you the most?"
  },
  {
    "chapter": 2,
    "chapterName": "Work, adventures & contribution",
    "intro": "The twists, turns and adventures along the way.",
    "question": "What's something you've worked on that you're particularly proud of — perhaps something people wouldn't ordinarily know about?"
  },
  {
    "chapter": 2,
    "chapterName": "Work, adventures & contribution",
    "intro": "The twists, turns and adventures along the way.",
    "question": "What has been one of the more challenging experiences in your journey? What did it teach you?"
  },
  {
    "chapter": 2,
    "chapterName": "Work, adventures & contribution",
    "intro": "The twists, turns and adventures along the way.",
    "question": "If you could go back and give your younger self one piece of professional or life advice, what would it be?"
  },
  {
    "chapter": 3,
    "chapterName": "The person behind the journey",
    "intro": "Let's get a little more personal.",
    "question": "What are three things you deeply value in life?"
  },
  {
    "chapter": 3,
    "chapterName": "The person behind the journey",
    "intro": "Let's get a little more personal.",
    "question": "What is something you believe in strongly, perhaps even something you have changed your mind about over the years?"
  },
  {
    "chapter": 3,
    "chapterName": "The person behind the journey",
    "intro": "Let's get a little more personal.",
    "question": "What do your closest friends or family tease you about? What would they say is your most distinctive trait?"
  },
  {
    "chapter": 3,
    "chapterName": "The person behind the journey",
    "intro": "Let's get a little more personal.",
    "question": "What is one thing people often misunderstand about you?"
  },
  {
    "chapter": 3,
    "chapterName": "The person behind the journey",
    "intro": "Let's get a little more personal.",
    "question": "Is there a principle or philosophy you try to live by, especially when life gets complicated?"
  },
  {
    "chapter": 4,
    "chapterName": "People & relationships",
    "intro": "We are, in many ways, shaped by the people we encounter.",
    "question": "Who are some of the people who have had a profound influence on your life? What did they leave you with?"
  },
  {
    "chapter": 4,
    "chapterName": "People & relationships",
    "intro": "We are, in many ways, shaped by the people we encounter.",
    "question": "What qualities do you most appreciate in the people you choose to surround yourself with?"
  },
  {
    "chapter": 4,
    "chapterName": "People & relationships",
    "intro": "We are, in many ways, shaped by the people we encounter.",
    "question": "Is there a friendship, encounter or relationship that changed the way you look at life?"
  },
  {
    "chapter": 5,
    "chapterName": "Curiosities, passions & inner explorations",
    "intro": "Beyond work and everyday responsibilities, what makes you come alive?",
    "question": "What are you curious about these days? Is there something you could happily spend hours reading, discussing or exploring?"
  },
  {
    "chapter": 5,
    "chapterName": "Curiosities, passions & inner explorations",
    "intro": "Beyond work and everyday responsibilities, what makes you come alive?",
    "question": "What do you enjoy doing simply for the pleasure of doing it? Any hobbies, creative pursuits, interests or unusual passions?"
  },
  {
    "chapter": 5,
    "chapterName": "Curiosities, passions & inner explorations",
    "intro": "Beyond work and everyday responsibilities, what makes you come alive?",
    "question": "Is there something you've always wanted to learn or try but haven't got around to yet?"
  },
  {
    "chapter": 5,
    "chapterName": "Curiosities, passions & inner explorations",
    "intro": "Beyond work and everyday responsibilities, what makes you come alive?",
    "question": "Are there any practices, ideas or explorations that have been important to your inner journey or personal growth?"
  },
  {
    "chapter": 5,
    "chapterName": "Curiosities, passions & inner explorations",
    "intro": "Beyond work and everyday responsibilities, what makes you come alive?",
    "question": "What is something you've read, watched, heard or experienced recently that has stayed with you?"
  },
  {
    "chapter": 6,
    "chapterName": "Life today & tomorrow",
    "intro": "Where are you now, and where might life take you next?",
    "question": "Where are you based currently, and what does a typical day in your life look like?"
  },
  {
    "chapter": 6,
    "chapterName": "Life today & tomorrow",
    "intro": "Where are you now, and where might life take you next?",
    "question": "What brings you the most joy outside your work and responsibilities?"
  },
  {
    "chapter": 6,
    "chapterName": "Life today & tomorrow",
    "intro": "Where are you now, and where might life take you next?",
    "question": "If you suddenly had an extra day every week, how would you spend it?"
  },
  {
    "chapter": 6,
    "chapterName": "Life today & tomorrow",
    "intro": "Where are you now, and where might life take you next?",
    "question": "What is something you'd really like to experience, create or accomplish in the next few years?"
  },
  {
    "chapter": 6,
    "chapterName": "Life today & tomorrow",
    "intro": "Where are you now, and where might life take you next?",
    "question": "Is there a dream or aspiration you've quietly held on to for a long time?"
  },
  {
    "chapter": 7,
    "chapterName": "Your community & connections",
    "intro": "What might we discover, share and create together?",
    "question": "What brings you to this community? What would you like to find here?"
  },
  {
    "chapter": 7,
    "chapterName": "Your community & connections",
    "intro": "What might we discover, share and create together?",
    "question": "What kinds of people, conversations or collaborations would you love to encounter?"
  },
  {
    "chapter": 7,
    "chapterName": "Your community & connections",
    "intro": "What might we discover, share and create together?",
    "question": "What knowledge, experience, skills or interests would you enjoy sharing with others?"
  },
  {
    "chapter": 7,
    "chapterName": "Your community & connections",
    "intro": "What might we discover, share and create together?",
    "question": "Is there something you're currently working on or dreaming about where you would welcome collaborators, ideas or support?"
  },
  {
    "chapter": 7,
    "chapterName": "Your community & connections",
    "intro": "What might we discover, share and create together?",
    "question": "Finally, what's something about you that we haven't asked, but you'd love people to know?"
  }
];
