import type { Course } from './courses-types';

export const COURSES_PART_2: Course[] = [
  {
    slug: 'certificate-in-freelancing-remote-careers',
    title: 'Certificate in Freelancing & Remote Careers',
    certificateTitle: 'Certificate in Freelancing & Remote Careers',
    certificateSubtitle: 'Awarded through the SheCodesHerWays Career Readiness track',
    credentialTier: 'Certificate of Completion',
    shortDescription:
      'Launch a sustainable independent career: package your services, craft winning client proposals, price fairly, and thrive remotely.',
    fullDescription:
      'A practical blueprint for turning existing skills—writing, design, virtual assistance, social media, or web support—into flexible freelance income and remote career opportunities. Learn how to position your offer, build a proof-driven portfolio even before your first paid client, set fair rates, and deliver smooth client onboarding.',
    category: 'Career & Freelancing',
    tags: ['Freelancing', 'Remote Work', 'Client Pitching', 'Portfolio'],
    difficulty: 'Intermediate',
    rating: 4.8,
    reviewCount: 196,
    studentCount: 980,
    estimatedHours: 14,
    priceLabel: 'Free',
    featured: true,
    publishedAt: '2026-04-02',
    thumbnail: '/assets/courses/freelancing-remote.jpg',
    instructor: {
      name: 'SheCodesHerWays Teams',
      role: 'Founder & Remote Career Strategist, SheCodesHerWays Academy',
      bio: 'Helps women build location-independent careers and sustainable digital service businesses.',
    },
    whatYouWillLearn: [
      'Identify profitable freelance micro-services from the skills you already have',
      'Create 3 portfolio proof samples in a weekend even with zero prior clients',
      'Write personalized client outreach and proposals that convert without sounding pushy',
      'Calculate project-based and retainer pricing using clear scope boundaries',
      'Run professional discovery calls, contracts, milestones, and handoffs',
      'Manage asynchronous communication and deep focus in remote global teams',
    ],
    modules: [
      {
        id: 'mod-fr-1',
        title: 'Module 1: Service Positioning & Starter Portfolio',
        description: 'Define who you help, what problem you solve, and show proof right away.',
        lessons: [
          {
            slug: 'packaging-your-freelance-offer',
            title: '1.1 Turning Skills Into a Clear Freelance Offer',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Move beyond vague "I do everything" bios to a crisp problem-outcome service offer clients understand instantly.',
            contentMarkdown: `## Clarity Sells Faster Than Being a Generalist

Clients rarely search for *"a freelancer who knows many tools"*. They look for someone who can take one specific headache off their plate reliably.

### The One-Line Offer Formula

Use this simple positioning statement on your LinkedIn, portfolio, and outreach messages:

> **"I help [type of client] achieve [specific outcome] through [your core service]—without [common frustration]."**

- *Example*: *"I help women-led small brands turn weekly ideas into cohesive Instagram carousels and reels using Canva—without spending 10 hours a week designing from scratch."*`,
            expandableTopics: [
              {
                title: 'Starter Micro-Services in High Demand',
                summary: 'Accessible entry offers you can deliver within 3–5 days.',
                details: [
                  'Social media template kits & monthly carousel packs in Canva.',
                  'Podcast/video show-notes, blog formatting, and newsletter editing.',
                  'Inbox & calendar triage, Notion workspace organization, and client onboarding docs.',
                ],
              },
            ],
          },
          {
            slug: 'building-a-zero-client-portfolio',
            title: '1.2 Building a Proof-Driven Portfolio With Zero Prior Clients',
            durationMinutes: 24,
            type: 'lesson',
            summary:
              'Create three realistic sample projects that demonstrate your thinking, process, and polish.',
            contentMarkdown: `## Show, Do Not Just Tell

You do not need permission from a paying client to prove you can do great work. Build **three self-initiated case studies** over one weekend:

1. **Pick 3 Real-World Scenarios**: e.g., a local cafe, an independent coach, or a community nonprofit.
2. **Deliver a Before & After**: Show the challenge, the clean solution you created, and a 2-sentence explanation of your choices.
3. **Host It Simply**: A clean Notion page, PDF portfolio deck, or single-page site beats an empty LinkedIn profile every time.`,
            expandableTopics: [
              {
                title: 'What Every Portfolio Case Study Needs',
                summary: 'Keep each sample focused and easy for busy clients to skim in 45 seconds.',
                details: [
                  'Project Title + Client Type (clearly labeled as a sample concept if self-initiated).',
                  'Goal: What problem did this solve?',
                  'Deliverable Preview: Crisp screenshots or live link.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-fr-2',
        title: 'Module 2: Client Proposals, Pricing & Discovery Calls',
        description: 'Pitch thoughtfully, price sustainably, and protect your time with clear agreements.',
        lessons: [
          {
            slug: 'proposals-and-pricing-fundamentals',
            title: '2.1 Writing Winning Proposals & Fair Pricing',
            durationMinutes: 25,
            type: 'lesson',
            summary:
              'Structure concise 1-page proposals and transition from hourly guessing to clear package pricing.',
            contentMarkdown: `## Why Package Pricing Beats Hourly Guesswork

When you charge purely by the hour, getting faster at your craft actually reduces your pay. **Value-anchored package pricing** gives clients budget certainty while rewarding your growing efficiency.

### 4-Part Concise Proposal Structure

1. **Their Goal (In Their Words)**: Show you actually listened during the inquiry.
2. **Recommended Scope**: Exactly what is included—and how many revision rounds (e.g., 2 rounds).
3. **Timeline & Milestones**: Exact delivery dates and feedback checkpoints.
4. **Investment & Payment Terms**: e.g., 50% deposit before kickoff, 50% on final delivery.`,
            expandableTopics: [
              {
                title: 'Scope Creep Protection Script',
                summary: 'Handle extra requests warmly while respecting your agreement.',
                details: [
                  '"I would be glad to add those extra three templates! Since they are outside our original 10-template scope, I can send over a quick add-on quote of [Amount] and deliver them by [Date]."',
                ],
              },
            ],
          },
          {
            slug: 'remote-workflows-and-async-communication',
            title: '2.2 Thriving in Remote & Asynchronous Teams',
            durationMinutes: 19,
            type: 'lesson',
            summary:
              'Master proactive status updates, Loom walkthroughs, and timezone-friendly boundaries.',
            contentMarkdown: `## Over-Communicate Outcomes, Not Noise

Great remote professionals earn fierce client trust because nobody ever has to wonder *"Where is that task?"*

### The Friday 3-Line Update Habit

Every Friday (or project milestone), send a crisp note:

- **Completed**: What is finished and linked cleanly.
- **In Progress**: What you are tackling next.
- **Needs From You**: Any single approval or asset needed so work stays unblocked.`,
            expandableTopics: [
              {
                title: 'Using Short Screen Recordings to Cut Meetings',
                summary: 'A 3-minute walkthrough video builds instant trust across timezones.',
                details: [
                  'Record a quick walkthrough explaining your design or document choices before asking for feedback.',
                  'Highlight exactly where you want client input so they can reply in two minutes.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-fr-3',
        title: 'Module 3: Scaling & Final Assessment',
        description: 'Turn one-off projects into repeat referrals and earn your certificate.',
        lessons: [
          {
            slug: 'turning-clients-into-retainers',
            title: '3.1 Smooth Offboarding, Testimonials & Retainers',
            durationMinutes: 18,
            type: 'lesson',
            summary:
              'Close projects memorably, ask for specific testimonials, and offer ongoing monthly support.',
            contentMarkdown: `## The Final 5% Leaves the Strongest Impression

Most freelancers vanish the moment the final file is sent. Instead, deliver a tidy **Handover Folder** with organized links, a brief thank-you note, and two thoughtful next steps:

- **Ask Two Specific Testimonial Questions**: *"What was the biggest relief after working together?"* and *"Who else would you recommend this service to?"*
- **Suggest a Gentle Retainer**: Offer a recurring monthly check-in or content pack for clients who love consistency.`,
            expandableTopics: [
              {
                title: 'Simple Client Handover Checklist',
                summary: 'Deliver every project like a seasoned studio.',
                details: [
                  'Organized cloud folder with clearly named final deliverables.',
                  'Quick usage guide or editable source links.',
                  'Final invoice + polite testimonial request.',
                ],
              },
            ],
          },
          {
            slug: 'freelancing-final-quiz',
            title: '3.2 Final Assessment: Freelancing & Remote Careers Quiz',
            durationMinutes: 15,
            type: 'quiz',
            summary:
              'Score 70% or higher on this 5-question assessment to earn your Freelancing & Remote Careers Certificate.',
            contentMarkdown: `## Final Assessment

Verify your mastery of service positioning, starter portfolios, package pricing, scope protection, and remote communication.`,
            quizQuestions: [
              {
                id: 'fr-q1',
                question: 'Why is a specific one-line offer more effective for new freelancers than listing ten unrelated skills?',
                options: [
                  'Clients prefer hiring people with narrow hobbies.',
                  'Clients immediately recognize the problem you solve and trust your focus.',
                  'Generalists are not allowed on LinkedIn.',
                  'It forces you to charge less.',
                ],
                correctIndex: 1,
                explanation:
                  'A clear problem-outcome offer helps prospective clients instantly see how you solve their specific need.',
              },
              {
                id: 'fr-q2',
                question: 'How can a beginner build credible portfolio proof before landing their first paid client?',
                options: [
                  'Wait six months before talking to any clients.',
                  'Copy another designer’s client screenshots without permission.',
                  'Create 3 realistic self-initiated sample projects with clear goals and deliverables.',
                  'Leave the portfolio blank until hired.',
                ],
                correctIndex: 2,
                explanation:
                  'Self-initiated concept projects (transparently presented as sample case studies) prove your real skill and process.',
              },
              {
                id: 'fr-q3',
                question: 'What is a key benefit of package pricing with defined revision rounds over open-ended hourly billing?',
                options: [
                  'Clients get budget clarity and you are not penalized as you become faster and more skilled.',
                  'You never have to talk to the client again.',
                  'It guarantees unlimited free changes forever.',
                  'It eliminates the need for a written scope.',
                ],
                correctIndex: 0,
                explanation:
                  'Package pricing aligns payment with clear deliverables and milestones while rewarding efficiency.',
              },
              {
                id: 'fr-q4',
                question: 'How should you respond when a client asks for extra deliverables outside the agreed scope?',
                options: [
                  'Ignore the email for a week.',
                  'Do all extra work silently for free every time.',
                  'Respond warmly, confirm it is an add-on outside the original scope, and share a quick quote and timeline.',
                  'Cancel the entire project immediately.',
                ],
                correctIndex: 2,
                explanation:
                  'Polite, clear scope boundaries preserve goodwill while keeping your project profitable.',
              },
              {
                id: 'fr-q5',
                question: 'Which habit most strengthens trust in remote, asynchronous client work?',
                options: [
                  'Waiting until the client asks for updates.',
                  'Sending concise weekly updates covering completed items, next steps, and needed approvals.',
                  'Scheduling two-hour daily meetings with no agenda.',
                  'Keeping all drafts offline until the final day.',
                ],
                correctIndex: 1,
                explanation:
                  'Proactive async updates eliminate uncertainty and give remote clients complete confidence in your progress.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'canva-basics',
    title: 'Canva Basics',
    certificateTitle: 'Certificate of Completion in Canva Visual Design',
    certificateSubtitle: 'Awarded through the Design & Creative Tools track',
    credentialTier: 'Certificate of Completion',
    shortDescription:
      'Design clean social graphics, presentations, brand kits, and printable layouts in Canva—even with zero prior design background.',
    fullDescription:
      'Learn how to create crisp, cohesive visual designs without feeling overwhelmed by complicated software. We cover Canva workspace setup, visual hierarchy, font and color pairing, building a reusable Brand Kit, designing Instagram carousels and event flyers, and exporting print- and web-ready files.',
    category: 'Design & Creative Tools',
    tags: ['Canva', 'Graphic Design', 'Brand Kit', 'Visual Design'],
    difficulty: 'Beginner',
    rating: 4.8,
    reviewCount: 215,
    studentCount: 1150,
    estimatedHours: 8,
    priceLabel: 'Free',
    featured: false,
    publishedAt: '2026-04-08',
    thumbnail: '/assets/courses/canva-basics.jpg',
    instructor: {
      name: 'SheCodesHerWays Teams',
      role: 'Design & Brand Educator, SheCodesHerWays Academy',
      bio: 'Teaches practical, accessible visual communication to founders, educators, and emerging creators.',
    },
    whatYouWillLearn: [
      'Navigate Canva’s editor, grids, frames, alignment guides, and keyboard shortcuts effortlessly',
      'Apply the 4-part layout rule (contrast, alignment, whitespace, hierarchy) so designs never look cluttered',
      'Pair two complementary fonts and build a balanced 3-color brand palette',
      'Customize templates into original brand visuals instead of generic look-alikes',
      'Design multi-slide Instagram carousels, resumes, and clean presentation decks',
      'Export crisp PNG, SVG, transparent graphics, and print-ready PDFs with bleed',
    ],
    modules: [
      {
        id: 'mod-cv-1',
        title: 'Module 1: Canva Workspace & Visual Design Principles',
        description: 'Set up clean canvases and learn the core principles behind polished layouts.',
        lessons: [
          {
            slug: 'canva-editor-and-grids',
            title: '1.1 Mastering the Canva Canvas, Grids & Alignment',
            durationMinutes: 18,
            type: 'lesson',
            summary:
              'Explore essential canvas tools, margins, rulers, and photo frames that keep every layout crisp.',
            contentMarkdown: `## Great Design Starts With Invisible Structure

The difference between an amateur graphic and an editorial design is rarely fancy decoration—it is **alignment and breathing room**.

### Must-Use Canva Shortcuts & Helpers

- **Enable Rulers & Guides** (\`Shift + R\`): Pull margins inward so text never touches the edges.
- **Show Margins**: Keep headlines and logos safely inside the inner rectangle.
- **Group Elements** (\`Ctrl/Cmd + G\`): Lock headline + subheading together before centering.
- **Use Frames**: Drop photos cleanly into consistent aspect-ratio containers rather than stretching images manually.`,
            expandableTopics: [
              {
                title: 'Choosing the Right Canvas Dimensions',
                summary: 'Quick dimension cheat-sheet for daily digital and print graphics.',
                details: [
                  'Instagram Portrait Post / Carousel: 1080 × 1350 px (fills more mobile feed space than 1080 × 1080).',
                  'Presentation Slide / YouTube Thumbnail: 1920 × 1080 px (16:9).',
                  'Print Flyer / Certificate: A4 Landscape or Letter with Print Marks & Bleed.',
                ],
              },
            ],
          },
          {
            slug: 'typography-and-color-harmony',
            title: '1.2 Font Pairing, Contrast & Color Palettes',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Use the 2-font rule and 60-30-10 color balance to make every graphic readable at a glance.',
            contentMarkdown: `## Less Noise, Stronger Message

Beginners often use five fonts and six bright colors on a single slide. Instead, adopt two proven studio rules:

### The 2-Font Rule

1. **One Display/Heading Font** (e.g., *Playfair Display* or *DM Sans Bold*) for titles.
2. **One Clean Body Font** (e.g., *PT Sans* or *Plus Jakarta Sans*) for supporting details.

### The 60–30–10 Color Budget

- **60% Neutral Canvas** (white, warm ivory, or soft sand).
- **30% Supporting Surface** (pale cream, muted sage, soft charcoal).
- **10% Focal Accent** (forest green or warm terracotta strictly on CTAs and highlights).`,
            expandableTopics: [
              {
                title: 'Checking Text Readability Over Photos',
                summary: 'Never place thin light text directly on busy photos.',
                details: [
                  'Add a subtle gradient scrim or translucent card behind text.',
                  'Check contrast at 50% zoom—if you squint and cannot read the headline in 1 second, darken the backdrop or simplify.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-cv-2',
        title: 'Module 2: Templates, Brand Kits & Exporting',
        description: 'Customize templates authentically and export crisp files for web and print.',
        lessons: [
          {
            slug: 'customizing-templates-and-brand-kits',
            title: '2.1 Building a Reusable Brand Kit & Template Workflow',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Transform any Canva template into your signature aesthetic in under five minutes.',
            contentMarkdown: `## Make Templates Look Unmistakably Yours

Templates are starting blueprints, not final identities. Whenever you open a template, run this 4-step transformation:

1. **Swap Colors First**: Apply your Brand Palette in one click using Styles.
2. **Swap Fonts**: Replace default template fonts with your 2 signature fonts.
3. **Simplify Clutter**: Delete at least 20% of extra stickers or decorative shapes to open whitespace.
4. **Add Real Photography**: Replace stock cliches with authentic photos matching your palette.`,
            expandableTopics: [
              {
                title: 'Designing a 5-Slide Educational Carousel',
                summary: 'A clean story flow that encourages saves and shares.',
                details: [
                  'Slide 1 (Hook): Bold problem or promise in 6–8 words.',
                  'Slides 2–4 (Value): One clear takeaway per slide with generous whitespace.',
                  'Slide 5 (CTA): Clear invitation to save, comment, or visit your link.',
                ],
              },
            ],
          },
          {
            slug: 'exporting-for-web-and-print',
            title: '2.2 Smart Exporting: PNG, PDF Print & Transparent Logos',
            durationMinutes: 16,
            type: 'lesson',
            summary:
              'Choose the right file format so social graphics stay sharp and printables never get cropped awkwardly.',
            contentMarkdown: `## Pick the Exact Export Format for the Job

- **PNG**: Best for crisp social posts, certificates, and illustrations with text.
- **JPG**: Best for lightweight photo-heavy web banners where file size matters.
- **PDF Standard**: Ideal for digital ebooks, resumes, and shareable lead magnets.
- **PDF Print (with Crop Marks & Bleed)**: Essential whenever sending flyers, posters, or cards to a print shop.`,
            expandableTopics: [
              {
                title: 'Pre-Export Quality Checklist',
                summary: 'Three fast checks before clicking Download.',
                details: [
                  'Zoom to 100% and proofread every name, date, and URL.',
                  'Verify consistent margins across all multi-page slides.',
                  'Confirm no watermarked Pro elements remain accidentally selected.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-cv-3',
        title: 'Module 3: Final Assessment',
        description: 'Complete the Canva Basics mastery quiz to unlock your certificate.',
        lessons: [
          {
            slug: 'canva-basics-final-quiz',
            title: '3.1 Final Assessment: Canva Basics Quiz',
            durationMinutes: 12,
            type: 'quiz',
            summary:
              'Answer at least 70% of questions correctly to earn your Canva Basics Certificate.',
            contentMarkdown: `## Final Assessment

Review your knowledge of grids, font pairing, the 60-30-10 color rule, carousel structure, and export formats.`,
            quizQuestions: [
              {
                id: 'cv-q1',
                question: 'Why should you keep headlines and text inside Canva’s inner margin guides?',
                options: [
                  'It forces text to shrink automatically.',
                  'It prevents important text from looking cramped or getting clipped at edges.',
                  'It locks the document permanently.',
                  'It adds extra colors to the palette.',
                ],
                correctIndex: 1,
                explanation:
                  'Margins give designs clean visual breathing room and protect text from edge clipping across screens and prints.',
              },
              {
                id: 'cv-q2',
                question: 'What does the 2-Font Rule recommend for clean, readable graphics?',
                options: [
                  'Use five decorative script fonts on every page.',
                  'Use one expressive heading font paired with one clean readable body font.',
                  'Avoid headings altogether.',
                  'Change fonts on every slide of a carousel.',
                ],
                correctIndex: 1,
                explanation:
                  'Limiting layouts to two complementary fonts creates instant visual harmony and clear hierarchy.',
              },
              {
                id: 'cv-q3',
                question: 'In the 60–30–10 color principle, what should the 10% accent color be reserved for?',
                options: [
                  'Every background rectangle on the page.',
                  'Primary focal points such as calls to action, key highlights, or badges.',
                  'Long paragraphs of body copy.',
                  'Random decorative dots everywhere.',
                ],
                correctIndex: 1,
                explanation:
                  'Keeping high-impact accent colors at roughly 10% draws attention straight to what matters most.',
              },
              {
                id: 'cv-q4',
                question: 'Which export format is best when sending a poster or flyer to a physical print shop?',
                options: [
                  'Low-resolution JPG',
                  'GIF animation',
                  'PDF Print with crop marks and bleed',
                  'MP4 video',
                ],
                correctIndex: 2,
                explanation:
                  'PDF Print preserves vector crispness and includes bleed and crop marks so edges trim cleanly.',
              },
              {
                id: 'cv-q5',
                question: 'What is the fastest way to make a Canva template look authentic to your brand?',
                options: [
                  'Keep all default colors and add ten extra stickers.',
                  'Apply your Brand Kit colors and fonts, remove unnecessary clutter, and swap in cohesive imagery.',
                  'Stretch photos manually out of proportion.',
                  'Center-align five paragraphs of tiny text.',
                ],
                correctIndex: 1,
                explanation:
                  'Swapping colors, typography, and imagery while opening whitespace transforms templates into cohesive original assets.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'content-creation',
    title: 'Content Creation',
    certificateTitle: 'Certificate of Completion in Digital Content Creation',
    certificateSubtitle: 'Awarded through the Creative & Content Entrepreneurs track',
    credentialTier: 'Certificate of Completion',
    shortDescription:
      'Master storytelling hooks, short-form video scripting, LinkedIn and Instagram content pillars, and a sustainable creator calendar.',
    fullDescription:
      'Build an authentic online voice that educates, inspires, and attracts real opportunities—without burning out chasing every trend. Learn how to define 3 core content pillars, craft compelling hooks in the first 3 seconds, repurpose one deep idea across five platforms, and measure meaningful engagement.',
    category: 'Digital Media & Content',
    tags: ['Content Strategy', 'Storytelling', 'Short-Form Video', 'Social Media'],
    difficulty: 'Intermediate',
    rating: 4.9,
    reviewCount: 248,
    studentCount: 1060,
    estimatedHours: 11,
    priceLabel: 'Free',
    featured: false,
    publishedAt: '2026-04-12',
    thumbnail: '/assets/courses/content-creation.jpg',
    instructor: {
      name: 'SheCodesHerWays Teams',
      role: 'Founder & Digital Storytelling Mentor, SheCodesHerWays Academy',
      bio: 'Empowers women creators, freelancers, and founders to share ideas with clarity, warmth, and consistency.',
    },
    whatYouWillLearn: [
      'Define 3 focused content pillars tailored to your expertise and audience',
      'Write irresistible 3-second opening hooks for reels, carousels, and LinkedIn posts',
      'Structure story-driven posts using the Hook → Tension → Insight → Takeaway arc',
      'Film clear smartphone videos using natural window light and crisp audio',
      'Turn 1 weekly core topic into 5 multi-format posts via content repurposing',
      'Plan a stress-free monthly content calendar you can sustain in 3 hours a week',
    ],
    modules: [
      {
        id: 'mod-cc-1',
        title: 'Module 1: Strategy, Pillars & Storytelling Hooks',
        description: 'Stop staring at a blank screen by building a repeatable idea engine.',
        lessons: [
          {
            slug: 'content-pillars-and-audience-clarity',
            title: '1.1 Designing Your 3 Core Content Pillars',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Anchor your content around Education, Behind-the-Scenes Process, and Personal Story so ideas flow effortlessly.',
            contentMarkdown: `## Consistency Comes From Structure, Not Luck

Creators burn out when every post requires inventing a topic from zero. Defining **three clear content pillars** gives your audience a clear reason to follow you:

1. **Teach / How-To (40%)**: Actionable frameworks, tutorials, and quick checklists.
2. **Story / Perspective (30%)**: Lessons learned from real challenges, pivots, and wins.
3. **Proof / Process (30%)**: Behind-the-scenes workflows, case studies, and community spotlights.`,
            expandableTopics: [
              {
                title: 'The Endless Idea Bank Prompt',
                summary: 'Capture questions people already ask you.',
                details: [
                  'Write down 10 questions beginners ask you in DMs, emails, or interviews—each question is a full post.',
                  'Document what you learned this week while working or studying ("Learn in Public").',
                ],
              },
            ],
          },
          {
            slug: 'writing-hooks-and-story-arcs',
            title: '1.2 Writing Strong Hooks & Story-Driven Posts',
            durationMinutes: 23,
            type: 'lesson',
            summary:
              'Earn attention ethically in the first two lines without clickbait, then keep readers hooked till the final line.',
            contentMarkdown: `## The First Two Lines Carry 80% of the Weight

Online readers decide within **2–3 seconds** whether to tap *"See more"* or scroll past. Lead with curiosity, contrast, or a clear outcome:

- **Contrast Hook**: *"I stopped posting daily for 30 days—and my engagement actually doubled. Here is why."*
- **Specific Lesson Hook**: *"Three Canva mistakes that instantly make your portfolio look rushed (and 2-minute fixes)."*
- **Story Hook**: *"Two years ago, I froze during a 3-minute introduction. Yesterday, I hosted a 50-person workshop."*`,
            expandableTopics: [
              {
                title: 'The 4-Beat Storytelling Structure',
                summary: 'Use this rhythm for written posts and 45-second videos alike.',
                details: [
                  '1. Hook: The relatable moment or bold takeaway.',
                  '2. Context / Tension: What challenge or turning point happened.',
                  '3. Shift / Framework: What changed your approach.',
                  '4. Actionable Takeaway: One clear thing the reader can apply today.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-cc-2',
        title: 'Module 2: Video Production & Repurposing Workflow',
        description: 'Produce crisp mobile videos and multiply every hour of creative work.',
        lessons: [
          {
            slug: 'smartphone-video-lighting-and-audio',
            title: '2.1 Filming Clean Smartphone Videos With Zero Expensive Gear',
            durationMinutes: 21,
            type: 'lesson',
            summary:
              'Master window lighting, eye-level framing, and crisp sound using just your phone and a quiet corner.',
            contentMarkdown: `## Audio & Lighting Beat Fancy Cameras

Viewers forgive a smartphone lens in seconds—they leave immediately if audio echoes or your face sits in shadow.

### 4-Step Studio Setup at Home

1. **Face a Window**: Natural diffused daylight in front of you creates soft, flattering light.
2. **Clean Your Rear or Front Lens**: A 2-second microfiber wipe removes hazy blur instantly.
3. **Elevate the Lens to Eye Level**: Stack two books or use a simple desk tripod.
4. **Record in a Soft Room**: Curtains, rugs, or bookshelves absorb echo naturally.`,
            expandableTopics: [
              {
                title: 'Adding Readable Captions & Pacing Cuts',
                summary: 'Make short-form videos accessible even on mute.',
                details: [
                  'Over 60% of social viewers start watching on mute—always add clean, accurate captions positioned above bottom UI controls.',
                  'Trim dead pauses at the very start and end so the first word lands immediately.',
                ],
              },
            ],
          },
          {
            slug: 'one-to-five-repurposing-system',
            title: '2.2 The 1-to-5 Content Repurposing System',
            durationMinutes: 19,
            type: 'lesson',
            summary:
              'Write one thoughtful core piece each week and transform it into five native formats.',
            contentMarkdown: `## Create Once, Adapt Thoughtfully Everywhere

Instead of inventing five disconnected topics every week, start with **one deep pillar idea** and reshape it natively:

1. **Core Blog / Newsletter Essay** (deep explanation).
2. **5-Slide Canva Carousel** (visual checklist of the key steps).
3. **45-Second Talking Video** (one vivid story from the essay).
4. **LinkedIn Text Post** (concise reflection + discussion question).
5. **Community Prompt / Story** (inviting peers to share their experience).`,
            expandableTopics: [
              {
                title: 'Batching 3 Hours a Week',
                summary: 'Separate researching, drafting, and designing to stay calm and focused.',
                details: [
                  'Hour 1: Outline 2 core ideas from your Idea Bank.',
                  'Hour 2: Draft posts and record 2 short clips in one session.',
                  'Hour 3: Format carousels in Canva and schedule cleanly.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-cc-3',
        title: 'Module 3: Metrics & Final Assessment',
        description: 'Focus on meaningful metrics that drive community trust and complete your assessment.',
        lessons: [
          {
            slug: 'content-creation-final-quiz',
            title: '3.1 Final Assessment: Content Creation Quiz',
            durationMinutes: 15,
            type: 'quiz',
            summary:
              'Pass with 70% or above to unlock your official Content Creation Certificate.',
            contentMarkdown: `## Final Assessment

Test your understanding of content pillars, storytelling hooks, smartphone video setup, and sustainable content repurposing.`,
            quizQuestions: [
              {
                id: 'cc-q1',
                question: 'Why do successful creators organize posts around 3 clear content pillars?',
                options: [
                  'To restrict creativity to only one word.',
                  'To keep ideas flowing consistently and give audiences a clear reason to follow.',
                  'Because social algorithms ban fourth topics.',
                  'To avoid ever sharing personal stories.',
                ],
                correctIndex: 1,
                explanation:
                  'Content pillars (Teach, Story, Proof) remove blank-page friction and clarify what your brand stands for.',
              },
              {
                id: 'cc-q2',
                question: 'What is the primary job of the opening 1–2 lines (the hook) of a post or video?',
                options: [
                  'Explain your full biography in detail.',
                  'Spark genuine curiosity or highlight a clear takeaway so viewers pause and engage.',
                  'List twenty hashtags immediately.',
                  'Hide the topic completely until the end.',
                ],
                correctIndex: 1,
                explanation:
                  'A clear, honest hook earns the next 30 seconds of attention by signaling immediate relevance.',
              },
              {
                id: 'cc-q3',
                question: 'When filming smartphone videos at home without studio lights, where should you position yourself?',
                options: [
                  'With a bright window directly behind your back.',
                  'Facing a soft, natural window light in front of you.',
                  'In a completely dark hallway.',
                  'With the phone placed low on your lap looking upward.',
                ],
                correctIndex: 1,
                explanation:
                  'Facing a window gives natural, flattering illumination while preventing dark silhouettes.',
              },
              {
                id: 'cc-q4',
                question: 'What does the 1-to-5 Repurposing System help you achieve?',
                options: [
                  'Posting identical unedited screenshots everywhere.',
                  'Turning one strong core idea into five native formats (carousel, reel, LinkedIn post, essay, prompt).',
                  'Deleting old content every Monday.',
                  'Working 40 hours a week just on hashtags.',
                ],
                correctIndex: 1,
                explanation:
                  'Repurposing adapts one thoughtful idea to fit each platform natively, saving time while deepening message retention.',
              },
              {
                id: 'cc-q5',
                question: 'Which video detail dramatically improves watch completion when viewers scroll on mute?',
                options: [
                  'Removing all audio tracks permanently.',
                  'Adding clean, accurate on-screen captions positioned safely above bottom UI buttons.',
                  'Using unreadable neon cursive fonts.',
                  'Leaving 8 seconds of silence at the start.',
                ],
                correctIndex: 1,
                explanation:
                  'Clear captions make videos accessible and immediately engaging even before a viewer turns sound on.',
              },
            ],
          },
        ],
      },
    ],
  },
];
