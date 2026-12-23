import type { Course } from './courses-types';

export const COURSES_PART_1: Course[] = [
  {
    slug: 'spoken-english-beginner-to-advanced',
    title: 'Spoken English – Beginner to Advanced',
    certificateTitle: 'Certificate of Completion in Spoken English Fluency',
    certificateSubtitle: 'Awarded through the SheCodesHerWays Communication track',
    credentialTier: 'Certificate of Completion',
    shortDescription:
      'Build natural fluency, clear pronunciation, everyday conversational confidence, and workplace speaking skills step by step.',
    fullDescription:
      'Designed specifically for learners who understand English in reading or writing yet hesitate while speaking aloud. You will transition from mental translation into thinking directly in English, master natural sentence rhythm, handle daily social and client conversations smoothly, and speak with composure in meetings and interviews.',
    category: 'Communication',
    tags: ['Spoken English', 'Fluency', 'Pronunciation', 'Interview Skills'],
    difficulty: 'Beginner',
    rating: 4.9,
    reviewCount: 284,
    studentCount: 1420,
    estimatedHours: 12,
    priceLabel: 'Free',
    featured: true,
    publishedAt: '2026-03-10',
    thumbnail: '/assets/courses/spoken-english.jpg',
    instructor: {
      name: 'SheCodesHerWays Teams',
      role: 'Founder & Lead Communication Mentor, SheCodesHerWays Academy',
      bio: 'Mentors women returning to careers and emerging founders on clear, authentic communication across global teams.',
    },
    whatYouWillLearn: [
      'Stop translating word-for-word in your head and form natural English sentences directly',
      'Use high-frequency everyday sentence frames for introductions, requests, and polite disagreement',
      'Improve word stress, pacing, and clear pronunciation without losing your natural accent',
      'Speak clearly in phone calls, video meetings, and group discussions without freezing',
      'Structure confident 60-second self-introductions and interview answers',
      'Build a sustainable 15-minute daily speaking habit you can practice solo at home',
    ],
    modules: [
      {
        id: 'mod-se-1',
        title: 'Module 1: Foundations of Natural Fluency',
        description: 'Break the hesitation barrier and train your mind to speak in complete chunks.',
        lessons: [
          {
            slug: 'thinking-in-english-chunks',
            title: '1.1 Stop Translating: Thinking in English Chunks',
            durationMinutes: 18,
            type: 'lesson',
            summary:
              'Learn why word-by-word mental translation slows speech down and how phrase chunking unlocks immediate fluency.',
            contentMarkdown: `## Why Mental Translation Slows You Down

Most learners do not struggle with vocabulary—they struggle with **speed of retrieval**. When you form a sentence in your first language and translate word-by-word, your brain solves grammar puzzles while trying to keep eye contact.

### The 3-Step Chunking Method

Instead of memorizing isolated words, practice **reusable phrase chunks** that native and fluent speakers rely on daily:

- **Starter Chunks**: *"What I noticed is..."*, *"From my perspective..."*, *"One thing that helped me..."*
- **Bridge Chunks**: *"Speaking of that..."*, *"To be honest..."*, *"What I mean by that is..."*
- **Closing Chunks**: *"Does that make sense?"*, *"I'd love to hear your thoughts."*, *"Let's follow up on that."*

> Notice that none of these chunks require complex grammar. When the opening three words flow automatically, your mind gains two extra seconds to organize the rest of your thought.

### Daily 5-Minute Object Narration Exercise

1. Look around your room and name five objects aloud.
2. Describe what each object is doing or why it is there in **one simple present sentence**.
3. Connect two objects using *"because"*, *"so"*, or *"even though"*.`,
            expandableTopics: [
              {
                title: 'Starter Frames for Everyday Conversations',
                summary: 'Ready-to-use opening phrases for starting a chat with zero awkward pauses.',
                details: [
                  'Opening politely: "Hi! It is lovely to finally connect with you."',
                  'Buying thinking time naturally: "That is a great question—let me share how I look at it."',
                  'Clarifying without apologizing: "Just to make sure we are aligned, are you asking about X or Y?"',
                ],
              },
              {
                title: 'Common Grammar Myths That Cause Fear',
                summary: 'Why perfectionism blocks fluency and what listeners actually care about.',
                details: [
                  'Clarity beats textbook perfection: Short, clear sentences are far easier to follow than long, tangled clauses.',
                  'Pause instead of saying "um" endlessly: A one-second silent breath sounds confident and thoughtful.',
                ],
              },
            ],
          },
          {
            slug: 'sentence-rhythm-and-core-tenses',
            title: '1.2 Everyday Sentence Rhythm & Core Tenses',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Master the four high-utility tenses that cover 85% of daily and workplace English conversations.',
            contentMarkdown: `## Focus on the Core Four Tenses

You do not need all twelve English grammar tenses to speak fluently. In real conversations, four structures do almost all the heavy lifting:

1. **Simple Present** for routines and truths: *"I review client feedback every morning."*
2. **Simple Past** for completed stories: *"Last month, I redesigned our onboarding guide."*
3. **Present Continuous** for current priorities: *"I am currently learning data storytelling."*
4. **Future ("Going to" / "Will")** for next steps: *"I am going to share the draft by Friday."*

### Speak in 12-Word Headlines

When answering a question, lead with a **headline sentence under 12 words**, then add one supporting example:

- **Headline**: *"I enjoy solving design problems for small businesses."*
- **Support**: *"For example, last week I created a social template kit for a local bakery."*`,
            expandableTopics: [
              {
                title: 'Audio Shadowing Drill (10 Minutes)',
                summary: 'How to train mouth muscles using short podcast or video clips.',
                details: [
                  'Pick a 45-second clip of a clear speaker you admire.',
                  'Play one sentence, pause, and repeat it matching their pace and rise-and-fall melody.',
                  'Record yourself once a week on your phone to hear real progress.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-se-2',
        title: 'Module 2: Pronunciation, Clarity & Active Conversations',
        description: 'Refine pronunciation patterns, vocal pace, and natural active listening.',
        lessons: [
          {
            slug: 'clear-pronunciation-and-word-stress',
            title: '2.1 Word Stress, Pacing & Clear Pronunciation',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Discover why syllable stress—not accent—makes your spoken English effortless to understand.',
            contentMarkdown: `## Clarity Over Accent

Every global English speaker has an accent. What determines whether listeners understand you effortlessly is **pacing** and **word stress**.

### Two Rules That Transform Clarity Immediately

- **Slow Down by 15%**: Nervousness speeds speech up, clipping word endings (*"worked"*, *"months"*, *"asked"*). Deliberately pronouncing final consonants increases clarity instantly.
- **Stress the Content Words**: Nouns, main verbs, and adjectives carry meaning; helper words (*to, of, and, the*) stay light and quick.

### Practice Pairs

Read these aloud slowly, emphasizing the capitalized syllable:

- **de-VEL-op** vs. **de-VEL-op-ment**
- **com-MU-ni-cate** vs. **com-mu-ni-CA-tion**
- **RE-cord** (noun) vs. **re-CORD** (verb)`,
            expandableTopics: [
              {
                title: 'Vowel & Ending Sounds Checklist',
                summary: 'High-impact sound adjustments for crisp everyday speaking.',
                details: [
                  'Finish -ed and -s endings clearly when telling past stories or naming plural items.',
                  'Distinguish "v" (gentle top teeth on bottom lip) and "w" (rounded lips) in pairs like vest/west and vine/wine.',
                ],
              },
            ],
          },
          {
            slug: 'handling-questions-and-small-talk',
            title: '2.2 Handling Spontaneous Questions & Active Listening',
            durationMinutes: 19,
            type: 'lesson',
            summary:
              'Use the PREP framework to answer unexpected questions smoothly in conversations and group calls.',
            contentMarkdown: `## The PREP Framework for Instant Answers

Whenever someone puts you on the spot—in a networking room, team standup, or panel Q&A—use **PREP**:

- **P — Point**: State your direct answer in one clear sentence.
- **R — Reason**: Give one reason why you believe or chose that.
- **E — Example**: Share a brief concrete example or story.
- **P — Point**: Wrap up cleanly back to your main idea.

### Example in Action

*"I prefer asynchronous updates for daily status checks (Point) because they let everyone protect deep focus time (Reason). In my last project, a shared morning note cut our call time in half (Example). That way, live meetings stay focused on real problem-solving (Point)."*`,
            expandableTopics: [
              {
                title: 'Polite Phrases for Agreeing & Disagreeing',
                summary: 'Sound collaborative and respectful while standing your ground.',
                details: [
                  'Adding onto an idea: "Building on what Priya shared, we could also test..."',
                  'Respectful alternative view: "I see the benefit of that approach; another angle to consider is..."',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-se-3',
        title: 'Module 3: Workplace Mastery & Final Assessment',
        description: 'Deliver compelling introductions, lead meetings, and earn your certificate.',
        lessons: [
          {
            slug: 'workplace-meetings-and-interviews',
            title: '3.1 Confident Introductions, Meetings & Interviews',
            durationMinutes: 25,
            type: 'lesson',
            summary:
              'Craft a memorable Present-Past-Future introduction and communicate impact in interviews.',
            contentMarkdown: `## The Present–Past–Future Introduction Formula

When asked *"Tell me about yourself"*, avoid reciting your entire resume chronologically. Use this crisp 45-second arc:

1. **Present**: Who you are and what you focus on right now.
2. **Past**: One or two relevant experiences or strengths you built earlier.
3. **Future**: Why this opportunity, team, or collaboration excites you next.

### Speaking Up Early in Virtual Meetings

If you wait 20 minutes to speak in a group meeting, anxiety builds. Aim to contribute one **micro-comment within the first 5 minutes**—a greeting, confirming audio clarity, or thanking the presenter for sharing their screen.`,
            expandableTopics: [
              {
                title: '60-Second Self-Introduction Template',
                summary: 'Fill in these three lines and practice aloud three times.',
                details: [
                  'Present: "I am [Name], and I currently focus on [skill/area], where I enjoy [key strength]."',
                  'Past: "Previously, I worked on [project/experience], which taught me how to [outcome]."',
                  'Future: "Now I am excited to bring that experience to [goal/role] and keep growing alongside a collaborative team."',
                ],
              },
            ],
          },
          {
            slug: 'spoken-english-final-quiz',
            title: '3.2 Final Assessment: Spoken English Mastery Quiz',
            durationMinutes: 15,
            type: 'quiz',
            summary:
              'Complete this 5-question assessment with at least 70% to unlock your SheCodesHerWays Academy certificate.',
            contentMarkdown: `## Final Course Quiz

Test your mastery of phrase chunking, clarity, the PREP framework, and workplace introductions. You need **70% or higher** to pass and unlock your Certificate of Completion.`,
            quizQuestions: [
              {
                id: 'se-q1',
                question: 'Why does practicing phrase chunks improve speaking fluency faster than memorizing single words?',
                options: [
                  'It removes the need to learn any pronunciation.',
                  'It lets you speak opening phrases automatically while your brain organizes the next idea.',
                  'It forces you to translate every grammar rule from your native language.',
                  'It replaces listening practice completely.',
                ],
                correctIndex: 1,
                explanation:
                  'Reusable chunks flow automatically without word-by-word mental translation, freeing cognitive space to form your next thought.',
              },
              {
                id: 'se-q2',
                question: 'Which two elements matter most for making spoken English easy to understand globally?',
                options: [
                  'Speaking as fast as possible and using rare idioms.',
                  'Erasing your regional accent completely.',
                  'Clear word stress and steady pacing with distinct word endings.',
                  'Using all twelve grammar tenses in every conversation.',
                ],
                correctIndex: 2,
                explanation:
                  'Listeners understand speakers easily when word stress, steady pacing, and clear word endings are prioritized over accent imitation.',
              },
              {
                id: 'se-q3',
                question: 'In the PREP framework for spontaneous answers, what does the "E" stand for?',
                options: ['Emphasis', 'Example', 'Evaluation', 'Emotion'],
                correctIndex: 1,
                explanation:
                  'PREP stands for Point, Reason, Example, Point—anchoring your opinion with a concrete example.',
              },
              {
                id: 'se-q4',
                question: 'What is the recommended sequence for a crisp 45-second "Tell me about yourself" introduction?',
                options: [
                  'Childhood → Hobbies → Salary expectations',
                  'Past → Distant Past → Hobbies',
                  'Present → Past → Future',
                  'Weaknesses → Strengths → Questions',
                ],
                correctIndex: 2,
                explanation:
                  'The Present–Past–Future arc quickly anchors where you are today, highlights proof from your past, and connects to your next goal.',
              },
              {
                id: 'se-q5',
                question: 'What is the best alternative to filling silences with repeated "um" or "uh" while thinking?',
                options: [
                  'Take a calm one-second silent breath or use a natural bridge phrase.',
                  'Apologize repeatedly for your English.',
                  'Speed up your speech so nobody notices.',
                  'Switch off your microphone immediately.',
                ],
                correctIndex: 0,
                explanation:
                  'A brief pause or natural bridge phrase like "That is a great question—let me share my perspective" projects poise and confidence.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'confidence-building-personality-development',
    title: 'Confidence Building & Personality Development',
    certificateTitle: 'Certificate of Completion in Leadership & Confidence',
    certificateSubtitle: 'Awarded through the Personal & Soft Skills Growth track',
    credentialTier: 'Certificate of Completion',
    shortDescription:
      'Cultivate self-assurance, poised body language, assertive boundaries, and authentic executive presence in every room.',
    fullDescription:
      'True confidence is not about being the loudest voice in the room—it is about knowing your worth, staying grounded under pressure, and expressing your ideas clearly. This course guides you through mindset reframing, voice and posture presence, assertive communication, and personal brand habits for sustainable growth.',
    category: 'Personal Growth',
    tags: ['Confidence', 'Personality', 'Leadership', 'Self-Growth'],
    difficulty: 'Beginner',
    rating: 4.9,
    reviewCount: 239,
    studentCount: 1280,
    estimatedHours: 10,
    priceLabel: 'Free',
    featured: true,
    publishedAt: '2026-03-18',
    thumbnail: '/assets/courses/confidence-personality.jpg',
    instructor: {
      name: 'SheCodesHerWays Teams',
      role: 'Founder & Empowerment Mentor, SheCodesHerWays Academy',
      bio: 'Guides women across career transitions and leadership milestones to rebuild self-belief and step forward with clarity.',
    },
    whatYouWillLearn: [
      'Recognize and reframe self-doubt and imposter thoughts into actionable evidence',
      'Project calm authority through open posture, steady eye contact, and grounded vocal tone',
      'Set respectful boundaries and say "no" without guilt in work and life',
      'Deliver opinions clearly in meetings without over-apologizing or shrinking your message',
      'Build emotional resilience after setbacks, career gaps, or tough feedback',
      'Design a 30-day confidence ritual that compounds small daily wins',
    ],
    modules: [
      {
        id: 'mod-cb-1',
        title: 'Module 1: Inner Confidence & Mindset Reframing',
        description: 'Replace harsh self-criticism with evidence-based self-trust.',
        lessons: [
          {
            slug: 'rewiring-imposter-thoughts',
            title: '1.1 Understanding & Reframing Imposter Thoughts',
            durationMinutes: 18,
            type: 'lesson',
            summary:
              'Learn why capable people experience self-doubt when stretching into new roles and how to build an Evidence Journal.',
            contentMarkdown: `## Confidence Follows Action, Not the Other Way Around

Many women wait to *feel* 100% fearless before applying for a role, launching a project, or speaking up. In reality, courage comes first—and confidence grows from collecting real evidence of keeping promises to yourself.

### The Evidence Journal Practice

Whenever imposter thoughts whisper *"I am not ready"* or *"Everyone else knows more than me"*, respond with documented proof:

1. **Three Solved Problems**: Write three challenges you figured out over the last year—even small ones.
2. **Skills You Taught Yourself**: List tools, habits, or responsibilities you learned from scratch.
3. **Positive Feedback Vault**: Save kind emails, appreciation notes, and client wins in one folder to revisit on low-energy days.`,
            expandableTopics: [
              {
                title: 'Replacing "I Should Know Everything" with "I Can Figure It Out"',
                summary: 'Shift from fixed performance pressure to calm learner curiosity.',
                details: [
                  'Ask: "What is the very next 15-minute step I can learn?" instead of trying to master the entire mountain in one afternoon.',
                  'Normalize saying "Let me double-check that and get back to you by 4 PM"—resourcefulness is leadership.',
                ],
              },
            ],
          },
          {
            slug: 'body-language-and-vocal-presence',
            title: '1.2 Grounded Posture, Eye Contact & Vocal Presence',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Use physical grounding, breath control, and upward-to-level vocal endings to sound decisive and calm.',
            contentMarkdown: `## Physical Presence Shapes How You Feel

Your nervous system reads your posture. When shoulders curve inward and breath stays shallow in the chest, your brain receives a stress signal.

### Three Instant Presence Resets

- **Open Shoulders, Both Feet Grounded**: Before speaking, uncross arms and take one slow exhale through your mouth.
- **Level Eye Contact**: On video calls, place a small sticky arrow next to your camera lens so your gaze connects directly with listeners.
- **Land Your Sentences Downward**: Avoid turning statements into hesitant questions with upward inflection at the end.`,
            expandableTopics: [
              {
                title: 'Pre-Meeting 60-Second Calm Ritual',
                summary: 'A discreet reset before interviews, pitches, or hard conversations.',
                details: [
                  'Inhale for 4 counts, hold 2 counts, exhale slowly for 6 counts.',
                  'Drop your shoulders away from your ears and soften your jaw.',
                  'Remind yourself of your single core intention: "I am here to contribute clearly."',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-cb-2',
        title: 'Module 2: Assertiveness, Boundaries & Social Grace',
        description: 'Communicate respectfully, firmly, and empathetically across every relationship.',
        lessons: [
          {
            slug: 'eliminating-weakening-phrases',
            title: '2.1 Dropping "Just" & Over-Apologizing',
            durationMinutes: 16,
            type: 'lesson',
            summary:
              'Spot subtle self-minimizing habits in emails and speech and swap them for warm, clear language.',
            contentMarkdown: `## Warm + Direct = True Executive Presence

Women are frequently conditioned to soften every request with *"Sorry to bother you"*, *"I just wanted to..."*, or *"This might be silly, but..."*. You can remain deeply kind while speaking directly.

### Simple Language Upgrades

- Instead of *"Sorry for the delay"*, try **"Thank you for your patience."**
- Instead of *"I just think maybe we could..."*, try **"I recommend we explore..."**
- Instead of *"Does that make sense? Sorry if I rambled"*, try **"I'd love your thoughts on this direction."**`,
            expandableTopics: [
              {
                title: 'Saying "No" With Grace',
                summary: 'Protect your focus without burning bridges.',
                details: [
                  'Template: "Thank you for thinking of me for this. My capacity is committed to [priority] this week, so I need to pass—I hope it goes wonderfully!"',
                  'Offer an alternative only when you genuinely have bandwidth.',
                ],
              },
            ],
          },
          {
            slug: 'handling-feedback-and-career-gaps',
            title: '2.2 Owning Career Gaps & Turning Feedback Into Fuel',
            durationMinutes: 21,
            type: 'lesson',
            summary:
              'Reframe career pauses honestly without defensiveness and separate constructive feedback from self-worth.',
            contentMarkdown: `## Career Pauses Do Not Erase Capability

Whether you stepped away for caregiving, health, study, or personal reflection, your earlier problem-solving skills did not disappear.

### The 2-Sentence Gap Reframe

State the pause neutrally, name what kept you sharp, and pivot straight to your readiness today:

> *"I took time away from full-time work to care for family, during which I stayed active through community mentoring and upskilling. I am now fully focused on bringing my project organization and communication skills back into a collaborative team."*`,
            expandableTopics: [
              {
                title: 'Listening to Feedback Without Shrinking',
                summary: 'A 3-step method for receiving critique calmly.',
                details: [
                  'Pause and listen fully without rushing to defend.',
                  'Ask one clarifying question: "Could you share an example of what strong would look like here?"',
                  'Separate the deliverable from your identity—editing a draft does not mean you failed.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-cb-3',
        title: 'Module 3: Personal Brand & Final Assessment',
        description: 'Sustain long-term personal growth habits and complete the assessment.',
        lessons: [
          {
            slug: 'daily-confidence-habits',
            title: '3.1 Building Your 30-Day Confidence & Growth Routine',
            durationMinutes: 17,
            type: 'lesson',
            summary:
              'Turn confidence from a mood into a repeatable weekly rhythm of preparation, visibility, and reflection.',
            contentMarkdown: `## Small Reps Build Unshakable Poise

Personality development is simply **consistent alignment between your values, voice, and daily actions**.

### Your Weekly 3-Part Rhythm

1. **Prepare One Step Ahead**: Review agendas 10 minutes early and jot down one question or insight.
2. **One Stretch Action Weekly**: Share one thoughtful comment in a group, publish one post, or reach out to one peer.
3. **Friday Reflection**: Write three moments you handled with grace or courage this week.`,
            expandableTopics: [
              {
                title: 'Creating an Uplifting Inner Circle',
                summary: 'Why community multiplies confidence.',
                details: [
                  'Surround yourself with peers who celebrate progress rather than perfection.',
                  'Practice introducing yourself and your work in safe community circles like SheCodesHerWays.',
                ],
              },
            ],
          },
          {
            slug: 'confidence-building-final-quiz',
            title: '3.2 Final Assessment: Confidence & Presence Quiz',
            durationMinutes: 15,
            type: 'quiz',
            summary:
              'Complete this 5-question check with at least 70% to earn your Certificate of Completion.',
            contentMarkdown: `## Final Course Assessment

Reflect on the mindset, presence, and assertive communication principles covered across all three modules. Score **70% or higher** to unlock your certificate.`,
            quizQuestions: [
              {
                id: 'cb-q1',
                question: 'What is the main purpose of keeping an Evidence Journal?',
                options: [
                  'To compare yourself against coworkers every day.',
                  'To ground self-belief in concrete proof of past problems solved and skills built.',
                  'To memorize interview scripts.',
                  'To avoid ever receiving constructive feedback.',
                ],
                correctIndex: 1,
                explanation:
                  'An Evidence Journal replaces vague self-doubt with factual proof of achievements, skills, and positive feedback.',
              },
              {
                id: 'cb-q2',
                question: 'Which email phrase replaces "Sorry for the delay" with warm confidence?',
                options: [
                  '"I am terrible at replying on time."',
                  '"You should have reminded me sooner."',
                  '"Thank you for your patience."',
                  '"I just forgot, sorry again!"',
                ],
                correctIndex: 2,
                explanation:
                  '"Thank you for your patience" expresses appreciation politely without diminishing your professionalism.',
              },
              {
                id: 'cb-q3',
                question: 'How does ending declarative sentences with an upward pitch affect perception?',
                options: [
                  'It makes statements sound like hesitant questions seeking permission.',
                  'It always makes listeners pay closer attention.',
                  'It improves audio quality automatically.',
                  'It shows deep technical expertise.',
                ],
                correctIndex: 0,
                explanation:
                  'Landing sentences with a steady, level or downward tone makes your recommendations sound clear and decisive.',
              },
              {
                id: 'cb-q4',
                question: 'When addressing a career gap in a conversation or interview, what is most effective?',
                options: [
                  'Apologize for three minutes and avoid mentioning current skills.',
                  'State the pause neutrally, mention how you stayed sharp, and pivot to your current value.',
                  'Refuse to discuss anything prior to the current year.',
                  'Change the topic immediately without answering.',
                ],
                correctIndex: 1,
                explanation:
                  'A neutral, concise 2-sentence reframe keeps the focus on your capabilities and current readiness.',
              },
              {
                id: 'cb-q5',
                question: 'Which habit best builds lasting workplace confidence over 30 days?',
                options: [
                  'Waiting until fear disappears completely before taking any step.',
                  'Taking one intentional stretch action weekly and reflecting on your progress.',
                  'Staying silent in every meeting until promoted.',
                  'Saying yes to every request regardless of bandwidth.',
                ],
                correctIndex: 1,
                explanation:
                  'Consistent small stretch actions paired with reflection turn courage into lasting confidence.',
              },
            ],
          },
        ],
      },
    ],
  },
];
