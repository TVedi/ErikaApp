/**
 * Marketing and UI copy — centralized for future i18n (Hungarian, etc.)
 * Phase 1: English only. Do not scatter visible strings across components.
 */

export const brand = {
  name: "Medveczky Performance",
  tagline: "Olympian & 8× World Champion",
  taglineLine2: "Sprint Kayak Coach",
};

export const cta = {
  /** Primary coral CTA (header, hero, section CTAs). */
  startCoaching: "Apply Now",
  /** Technique Review card (Coaching Options + /pricing ProgramCard). */
  getStarted: "Get Started",
  requestEvaluation: "Request an Evaluation",
};

export const hero = {
  /** Desktop hero eyebrow (shown uppercase by .eyebrow-label). */
  eyebrow: "Olympian & 8× World Champion",
  title: "World-class experience. Coaching built around you.",
  titleAccentWord: "experience",
  titleSweepPhrase: "Coaching built around you",
  /** Desktop hero line under the headline. */
  lead: "Personalized sprint kayak coaching",
  /** Desktop hero button label; the header keeps cta.startCoaching. */
  ctaLabel: "Apply",
  subtitle:
    "Medveczky Performance helps motivated kayakers improve technique, training structure, and race preparation through Erika Medveczky’s world-class paddling experience.",
  locationLabel: "Gainesville, Georgia",
  /** Mobile opening screen slogan. */
  mobileOpeningSlogan: "Your choice, your chance.",
  mobileOpeningImageAlt: "Erika Medveczky",
  mobileOpeningScrollLabel: "Scroll to explore",
  /** Small button between the slogan and the arrow on the mobile opening screen. */
  mobileOpeningProgramsLabel: "View Programs",
};

/**
 * Olympic diploma lightbox assets — swap `imageSrc` when the real diploma arrives.
 * badgeSrc: transparent OLY medallion (derived from public/OLY ikon.png).
 */
export const olympicDiploma = {
  badgeSrc: "/OLY-badge-512.webp",
  /** Temporary placeholder; replace with the official diploma path later. */
  imageSrc: "/Medveczky100.webp",
  imageAlt: "Olympic diploma",
  openLabel: "View Olympic diploma",
  closeLabel: "Close diploma",
} as const;

export const launch = {
  whoItsFor: {
    title: "Where Experience Comes From",
    featuredAchievement: "Olympic 4th place (Tokyo 2020)",
    titleAchievements: [
      "8× World Champion",
      "6× European Champion",
      "21× Hungarian Champion",
    ],
    experienceAchievements: [
      "Nearly 3 decades in the sport",
      "20 years on the international stage",
      "6+ years in sport leadership",
    ],
  },
  howItWorks: {
    eyebrow: "WHO IT SERVES",
    title: "Who This Is For",
    intro:
      "Built for sprint kayakers who are serious about performance and want individualized direction.",
    audiences: [
      "National & international-level athletes",
      "Senior and U23 athletes preparing for higher-level competition",
      "Competitive Masters paddlers",
      "Athletes without consistent access to an experienced sprint kayak coach",
      "Athletes preparing for major races, championships or selection events",
      "Athletes ready to take an active role in their development",
    ],
    ctaLabel: "Apply for Coaching",
  },
  programs: {
    eyebrow: "BUILT ON WORLD-CLASS EXPERIENCE",
    title: "Coaching Options",
    intro:
      "Personalized coaching built around the athlete, not a formula. Choose the level of support and access that matches your goals.",
    proofStrip: {
      lead: "Experience earned at the highest level of the sport.",
      items: [
        "8× World Champion",
        "6× European Champion",
        "21× Hungarian Champion",
        "Nearly 3 Decades in the Sport",
      ],
    },
    starter: {
      number: "01",
      name: "Technique Review",
      description:
        "A focused technical assessment designed to identify the changes that can make the greatest difference to your paddling.",
      features: [
        "Personal video technique analysis",
        "Clear technical priorities & corrections",
        "Individual drill recommendations",
      ],
      accentFeature: "One-time service · No monthly commitment",
      cta: "start" as const,
      ctaLabel: "Book a Technique Review",
      priceNote: "$225 / ONE-TIME",
    },
    technique: {
      number: "02",
      name: "Performance Coaching",
      description:
        "Fully individualized coaching for athletes who want structure, technical development and an experienced coach actively guiding their progress.",
      features: [
        "Personalized training plan & regular adjustments",
        "Weekly feedback + monthly technique review",
        "Direct messaging + monthly coaching call",
      ],
      accentFeature: "Limited to 8 athletes · Application only · 3-month coaching commitment",
      cta: "apply" as const,
      ctaLabel: "Apply for Performance Coaching",
      priceNote: "$425 / MONTH",
      badge: "LIMITED TO 8",
    },
    elite: {
      number: "03",
      name: "High Performance Coaching",
      description:
        "My highest level of coaching access for competitive athletes who want close support throughout training, racing and season development.",
      features: [
        "Full training & season planning with ongoing adjustments",
        "Priority feedback, technique analysis & biweekly calls",
        "Race preparation, tapering & competition support",
      ],
      accentFeature: "Limited to 4 athletes · Application only · 3-month coaching commitment",
      cta: "apply" as const,
      ctaLabel: "Apply for High Performance",
      priceNote: "$695 / MONTH",
      badge: "LIMITED TO 4",
    },
  },
  videoSection: {
    eyebrow: "VIDEO ANALYSIS",
    title: "Expert Technique Analysis",
    lead: "Every video is personally reviewed by Erika.",
    body: "Your technique is assessed as a complete movement to identify what is limiting your performance, what should change first, and where your attention will make the greatest difference.",
    points: [
      "Catch and posture",
      "Rotation and leg drive",
      "Power transfer and timing",
      "Rhythm and boat movement",
      "Priority corrections and drills",
    ],
    ctaLabel: "Book a Technique Review",
  },
  campsPreview: {
    eyebrow: "FUTURE IN-PERSON TRAINING",
    title: "Training Camps in Gainesville",
    titleLine1: "Training Camps",
    titleLine2: "in Gainesville",
    body: "Small-group sprint kayak camps focused on technical development, high-quality on-water training, and individualized coaching.",
    body2:
      "Camps will be based in Gainesville, Georgia, with limited capacity to allow for personal feedback and focused work.",
    cta: "Join the Camp Interest List",
    ctaHref: "/?interest=camp#waitlist",
  },
  aboutPreview: {
    eyebrow: "MEET YOUR COACH",
    title: "Experience earned. Knowledge shared.",
    titleLine1: "Experience earned.",
    titleLine2: "Knowledge shared.",
    body:
      "Erika Medveczky is an Olympian, 8× World Champion and sprint kayak coach whose approach has been shaped by nearly three decades in the sport and 20 years of international racing at the highest level.",
    body2:
      "Today, she brings that experience to athletes who want more than a generic plan — combining technical insight, individualized training and the perspective that comes from years spent competing and learning alongside some of the world’s most successful athletes and coaches.",
    proofChips: [
      { line1: "Olympic 4th Place", line2: "Tokyo 2020" },
      { line1: "8× World", line2: "Champion" },
      { line1: "21× Hungarian", line2: "Champion" },
      { line1: "20 Years", line2: "International Racing" },
    ],
    cta: "Learn More About Erika",
    credentialNote:
      "Credentials below are loaded from the database and editable without code changes.",
  },
  testimonials: {
    // Hidden on the home page until there are real athlete stories to show.
    // Set to true to bring the section back; nothing else needs to change.
    visible: false as boolean,
    title: "Athlete stories",
  },
  videoCourseLoading: "Video Course loading ...",
  videoCourse: {
    eyebrow: "VIDEO COURSE",
    title: "Learn the principles behind better paddling.",
    headingLine1: "Learn the principles",
    headingLine2: "behind better paddling.",
    body: "A focused video course is being developed around sprint kayak technique, training principles, and race preparation.",
    secondary:
      "Built from Erika’s experience in the sport, it will turn high-level concepts into practical ideas athletes can understand and apply.",
    cta: "Join the Course Waitlist",
    ctaHref: "/?interest=video_course#waitlist",
  },
  finalCta: {
    title: "Ready to improve your paddling with world-class eyes on your technique?",
  },
  checkoutNote: "Secure checkout link coming soon",
};

export const valueProposition = {
  title: "Human expertise at the heart of your training",
  body:
    "Every program is built around Erika's direct coaching knowledge — not automated algorithms. You receive structured guidance for technique, race preparation, and long-term athlete development.",
};

export const howItWorks = {
  title: "How it works",
  steps: [
    {
      title: "Choose your coaching path",
      description:
        "Select a subscription tier that matches your goals — from structured training plans to elite video review.",
    },
    {
      title: "Train with a clear plan",
      description:
        "Follow assigned sessions focused on catch, rotation, leg drive, rhythm, and boat stability.",
    },
    {
      title: "Submit video for expert review",
      description:
        "Record your paddling and receive detailed, timecoded feedback from an Olympic-level coach.",
    },
    {
      title: "Track progress over time",
      description:
        "Log sessions, monitor metrics, and refine your approach with ongoing coach guidance.",
    },
  ],
};

export const plansOverview = {
  title: "Coaching plans",
  subtitle: "Choose the level of support that fits your training goals.",
  tiers: [
    {
      name: "Technique Review",
      description:
        "A focused technical analysis to identify what is holding you back and what to work on next.",
      features: [
        "Personal video technique analysis",
        "Clear technical priorities & corrections",
        "Individual drill recommendations",
        "One-time service · No monthly commitment",
      ],
    },
    {
      name: "Performance Coaching",
      description:
        "Fully individualized coaching for athletes who want structure, technical development and ongoing feedback.",
      features: [
        "Personalized training plan & regular adjustments",
        "Weekly feedback + monthly technique review",
        "Direct messaging + monthly coaching call",
        "Limited to 8 athletes · 3-month minimum",
      ],
    },
    {
      name: "High Performance Coaching",
      description:
        "High-touch coaching for competitive athletes who want closer support throughout training, racing and season development.",
      features: [
        "Full training & season planning with ongoing adjustments",
        "Priority feedback, technique analysis & biweekly calls",
        "Race preparation, tapering & competition support",
        "Limited to 4 athletes · 3-month minimum",
      ],
    },
  ],
};

export const videoAnalysis = {
  title: "Expert video analysis",
  body:
    "Submit paddling footage and receive structured feedback on technique, corrections, priority drills, and next training focus. Every review is written by Erika — not generated automatically.",
};

export const trainingPlans = {
  title: "Structured training plans",
  body:
    "Progressive weekly plans built around sprint kayak fundamentals: technique sessions, distance work, race preparation, and long-term development blocks tailored to your level.",
};

export const trainingCamps = {
  title: "Training camps — Gainesville, Georgia",
  body:
    "Future in-person kayak training camps featuring technical sessions on the water, coach consultation, and limited-capacity group training. Registration and payments coming in a later phase.",
};

export const faq = {
  title: "Frequently asked questions",
  items: [
    {
      question: "Who is this coaching for?",
      answer: [
        "This coaching is designed for serious sprint kayak athletes, from competitive club and Masters paddlers to national and international-level racers.",
        "You do not need to be at the highest level yet, but you do need to be committed to your development.",
      ],
    },
    {
      question: "Is coaching automated or AI-generated?",
      answer: [
        "No. Every training plan, technical review and coaching decision is personally created or reviewed by Erika.",
        "Technology may support the process, but it never replaces the coach-athlete relationship.",
      ],
    },
    {
      question: "Can minors apply?",
      answer: [
        "Yes. Athletes aged 13–17 may apply with parent or guardian consent.",
        "A parent or guardian name and email address are required during the registration process.",
        "Athletes under 13 are not eligible to register.",
      ],
    },
    {
      question: "How does the application process work?",
      answer: [
        "Submit the coaching application with information about your training, goals and current level.",
        "Erika reviews each application personally to make sure the coaching relationship is the right fit.",
        "Performance Coaching and High Performance Coaching have limited availability.",
      ],
    },
    {
      question: "Where are training camps held?",
      answer: [
        "In-person training camps are based in Gainesville, Georgia.",
        "Upcoming dates, availability and camp details are published on the Camps page.",
      ],
    },
  ],
};

export const waitlist = {
  eyebrow: "STAY CONNECTED",
  title: "Be first to know what’s next.",
  subtitle:
    "Get updates on coaching availability, Gainesville training camps, technical resources and upcoming courses.",
  ageLabel: "Athlete's age",
  ageHint: [
    "Your age determines the correct registration and parental consent process.",
    "Athletes under 13 are not eligible to register.",
    "Athletes aged 13–17 will be asked to provide parent or guardian information before continuing.",
  ],
  continue: "Continue",
  editAge: "Edit",
  interestsLabel: "What would you like to hear about?",
  interests: [
    { value: "coaching", label: "Coaching places" },
    { value: "video_course", label: "Video course" },
    { value: "camp", label: "Training camps" },
  ] as const,
  interestClosed: "currently closed",
  /** Beside "Coaching places" while people can simply apply. */
  interestApply: "open now",
  interestRequired: "Please choose at least one list.",
  coachingApplyHint: "Coaching applications are open right now:",
  fullName: "Full name",
  email: "Email address",
  guardianName: "Parent / guardian name",
  guardianEmail: "Parent / guardian email",
  minorNote:
    "Athletes under 18 join together with a parent or guardian. We will send them a short note, and nothing begins without their involvement.",
  guardianEmailMustDiffer:
    "The parent or guardian email must be different from the athlete's.",
  consent:
    "I agree to be contacted by email about the lists I selected, and I have read the Privacy Policy.",
  /** Under 18 the parent or guardian agrees. */
  consentGuardian:
    "I am the athlete's parent or legal guardian. I agree that the athlete and I may be contacted by email about the lists selected here, and I have read the Privacy Policy.",
  button: "Join Waitlist",
  submitting: "Joining…",
  successTitle: "You're on the list",
  successBody: "A confirmation is on its way to your inbox.",
  error: "Something went wrong. Please try again.",
  duplicate: "This email is already on the lists you selected.",
  closedError: "The waitlist is currently closed.",
  underThirteen: {
    heading: "Athletes under 13",
    body: "Athletes under 13 cannot join the waitlist. A parent or legal guardian is welcome to contact us directly, from their own email address.",
    email: "erika@medveczkyperformance.com",
  },
  closed: {
    badge: "Currently closed",
    applicationsOpen: "Coaching applications are open right now, so the waitlist is paused.",
    applyLink: "Apply now",
    allClosed: "The waitlist is paused at the moment. Please check back soon.",
    button: "Waitlist closed",
  },
};

export const aboutStory = {
  paragraphs: [
    "Today, I no longer define myself as a kayak racer, but as Erika Medveczky, someone who wants to use her own path, struggles and victories for the benefit of others. I believe I will never fully take off the competitive mentality, and I do not want to either, because it made me who I am today.",
    "When I was an eight-year-old little girl and saw a kayaking flyer on the school noticeboard, I could not have known that those few moments would define my entire life and lead me all the way to the Olympic Games. But that is exactly what happened. Today, 29 years later, I can say that I owe everything to those years: successes, failures, a lot of learning, travels, countless experiences, friends, mentors and important relationships.",
    "My sports career was not a linear progression. I would much rather compare it to a roller coaster. There were outstanding, loud successes, but just as many low points, and from each of them I was able to stand up again, always learning something and becoming a little stronger. At 18, for example, as a two-time junior European champion, I stopped kayaking for almost half a year. I had a conflict with my coach at the time, and I decided I would not continue. But I missed kayaking so much from my everyday life, the environment, the water, the whole world, that I went back.",
    "After that, there were two more very deep points when I was physically, mentally and, not least, financially exhausted, sitting at home with no idea where to go next. But somehow there was always a push, a hand, a spark that was still inside me and brought me back to the racecourse. During those times, I never looked at distant goals. I could not really even imagine distant goals. All I had in me was to get through the day in front of me. The small steps led me. And then, suddenly, I found myself back on the water and back on the racecourse.",
    "Two very important milestones stand out in my career, both coming after the low points I mentioned earlier. One of them was my first world championship title in 2013 in Duisburg. I finally arrived where I had always wanted to be, on the top of the world championship podium. It was a huge fight to get there, both on the racecourse and inside my own head.",
    "The other was in 2017, when I won the Hungarian selection race in K-1 500 m. That was a moment when the real question was whether I could continue racing or whether I would have to look for another profession. It was a difficult period from every point of view, and my husband and I both knew that it was a turning point. But I did not quit, even though many times it would have been easier. Eventually, I found myself in an environment where I received the support and inspiration I needed in order to surpass myself. Many times throughout my career, my instincts, life itself, and the few but important forms of support I received eventually took me where I needed to be.",
    "In numbers, during my senior career I became an Olympic 4th-place finisher, won 8 world championship gold medals and 3 world championship bronze medals, 6 European championship gold medals, 4 silver medals and 1 bronze medal, and I became a 21-time Hungarian champion. In addition to these, I collected countless finalist placements.",
    "But these are only the numbers and the medals, the tip of the iceberg. The 1 minute 30 seconds, or maximum 4 minutes. That is what everyone sees. But behind all of this is the real essence: how I got there. These results shaped me because I had already fought with myself on the road leading to them. If I had wanted to start there, it would not have worked. Behind all of this are the dark winter Monday mornings when you have to jump into the cold pool to swim, or go out to run, and row 30 kilometers in March with blistered hands.",
    "It is obvious that sport also shaped me as a person. I had always been a fighter, but in elite sport I became truly strong and defined in my character. There was a lot of struggle in this, many tears, weakness and disappointment, but throughout it all I was able to keep my sensitivity. And the long years, the work and the results helped me find my own voice. After a certain point, that voice no longer spoke only for me, but could also speak for others.",
    "That is how, while I was still an active athlete, I became a member of the board of the Hungarian Canoe Federation, the chair of the Athletes' Committee, and also the president of my home club, Kis-Duna SE. These positions gave me a completely different perspective on sport and on other areas of life as well. But everything I had fought through in sport, in everyday life, also became useful to me there. It gave a platform to my ability to stand up for causes or people whose voices did not reach the decision-making tables as strongly.",
    "Being the president of my home club was an especially defining experience. As a child, I had already watched the work of the president at the time, and even then I had the thought that one day I would like to give back in the same way. When I was asked in 2020 to become the president of the club, I threw myself into the work with full energy and enthusiasm.",
    "I learned a great deal, whether it was financial accounting, writing applications and grants, or employer responsibility. These were all things I had not dealt with before, but they also added a lot to my ability to transition more successfully from being an athlete into the more everyday world. I became even more grown-up, and I experienced what it is like to support the professional work of others and achieve success together. I was able to help athletes who were only just beginning to spread their wings, while we were also able to keep the personal, family-like environment that had always characterized the club.",
    "Since I have not been actively competing, and my own performance is no longer at the center of my everyday life, a certain kind of attention and energy has been freed up in me, the same kind that used to drive me forward every day. Now the time has come for me to pass on to others the knowledge, experience and life material that I have gathered over 29 years in the world of kayaking and elite sport.",
    "It has always been important to me to give back to the environment I received so much from. The sports community, the coaches, the leaders and the people around me shaped my entire life. Now I would like to become a similar mentor for those who need it.",
    "Today I live and work in Gainesville, in the state of Georgia in the United States, as a head coach with athletes between the ages of 13 and 17. My goal is to give them not only technical knowledge, but also mental foundations. I want them to become more conscious and to learn that there is no fast success. What is truly valuable has to be worked for over the long term. These are the foundations I also received from my first coach, and they are the ones I still build on today, as a person too. Alongside successful athletes, I also want to raise good people.",
    "I enjoy working with beginners because there is so much that can be taught to them. But I also see the challenge in working with professionals, with people who feel unsure about what the next step should be, in finding what is blocking them and what could help move them forward. I am also happy to help coaches, because I know the world of sport from several different sides, and I know what qualities make someone a truly good coach, the kind of coach I am also trying to become. Although I deeply believe that everyone has to find what is perfect for themselves.",
    "For me, this platform is not self-expression, but an opportunity. I believe that the experiences that shaped me can also give others something to hold on to. Yes, I do have fear around being visible, but I have always been more drawn to a challenge than held back by fear. Sometimes I like jumping into the deep end.",
    "This is one of those jumps.",
  ],
  pullQuoteLead: "And if I had to summarize what I believe in one sentence:",
  pullQuote: '"Your choice, your chance."',
  pullQuoteFollow:
    "This has followed me throughout my life. Our decisions shape us. And there is always a new chance, if we are ready to take the step.",
};

export const about = {
  title: "About Erika Medveczky",
  intro:
    "TODO: Owners will write final About prose. Olympic sprint kayaker, elite coach, and sports leader — Erika Medveczky coaches from Gainesville, Georgia.",
  storyTitle: "Erika’s story",
  story:
    "TODO: Final biography and career narrative will be added here. Verified competition credentials are listed below from the coach_credentials table.",
  philosophyTitle: "Coaching philosophy",
  philosophy:
    "TODO: Final coaching philosophy will be added here. Technique focus areas include catch, rotation, leg drive, rhythm, and boat stability.",
  videoTitle: "Why video feedback works",
  videoBody:
    "Video allows precise observation of catch timing, posture, rotation, and boat stability. Erika reviews footage manually and provides structured feedback — not automated AI scoring.",
  gainesvilleTitle: "Gainesville, Georgia",
  gainesvilleBody:
    "Erika coaches from Gainesville, Georgia — a training base for on-water sessions, camps, and in-person technical work on the lake.",
  biographyPlaceholder:
    "TODO: Extended biography placeholder — owners will write final About prose.",
  focusAreasTitle: "What Erika looks for in technique",
  focusAreas: [
    "catch",
    "posture",
    "rotation",
    "leg drive",
    "rhythm",
    "boat stability",
    "race preparation",
  ],
  credentialNote:
    "Credentials are loaded from the database and editable without code changes.",
};

export const pricing = {
  title: "Programs",
  subtitle:
    "Personalized coaching built around the athlete, not a formula. Choose the level of support and access that matches your goals.",
  stripeNote:
    "Technique Review payments may be handled through secure Stripe checkout links during launch. Performance Coaching and High Performance Coaching are reviewed manually before onboarding.",
  manualReviewNote: "Pricing and availability confirmed after application review.",
  campsNote: {
    title: "Training camps",
    items: [
      "Small-group kayak camps in Gainesville, Georgia",
      "Technical water sessions and coach consultation",
      "Video review and race preparation",
      "Limited capacity — dates announced soon",
    ],
  },
};

export const camps = {
  metaTitle: "Training Camps",
  metaDescription:
    "Small-group sprint kayak camps in Gainesville, Georgia, with Olympian and 8× World Champion Erika Medveczky.",
  eyebrow: "Future in-person training",
  headline: "Training Camps in Gainesville",
  subheadline:
    "Small-group sprint kayak camps focused on technical development, high-quality on-water training, and individualized coaching.",
  supportingCopy:
    "Camps will be based in Gainesville, Georgia, with limited capacity to allow for personal feedback and focused work.",
  cta: "Join the Camp Interest List",
  ctaHref: "/?interest=camp#waitlist",
  imageAlt: "Kayaker paddling into the sunset on calm water",
};

export const auth = {
  loginTitle: "Sign in",
  signupTitle: "Create your athlete account",
  email: "Email",
  password: "Password",
  fullName: "Full name",
  dateOfBirth: "Date of birth",
  guardianEmail: "Guardian email",
  guardianEmailHint: "Required for athletes under 18.",
  parentalConsent: "I confirm that a parent or guardian has given consent for this athlete to use the platform.",
  loginButton: "Sign in",
  signupButton: "Create account",
  noAccount: "Don't have an account?",
  hasAccount: "Already have an account?",
  signupLink: "Sign up",
  loginLink: "Sign in",
  safetyDisclaimer:
    "This platform is for sport coaching and performance education. It does not provide medical advice, injury diagnosis, physical therapy, or emergency care.",
};

export const dashboard = {
  welcome: "Welcome back",
  currentTier: "Current plan",
  profileStatus: "Profile status",
  minorConsentRequired: "Guardian consent required",
  minorConsentBody:
    "Athletes under 18 need verified parental consent before accessing coaching features. A guardian email was required at signup — please ensure consent has been recorded.",
  cards: {
    trainingPlan: {
      title: "Your Training Plan",
      description: "Assigned sessions and weekly focus — coming soon.",
    },
    submitVideo: {
      title: "Submit a Video",
      description: "Upload paddling footage for coach review — coming soon.",
    },
    latestFeedback: {
      title: "Latest Feedback",
      description: "Timecoded coach comments on your submissions — coming soon.",
    },
    progressTracking: {
      title: "Progress Tracking",
      description: "Log sessions and track metrics over time — coming soon.",
    },
    trainingCamps: {
      title: "Training Camps",
      description: "View upcoming in-person camps in Gainesville, Georgia.",
    },
  },
  comingSoon: "Coming soon",
  active: "Active",
  minor: "Minor athlete",
  adult: "Adult athlete",
  consentGiven: "Parental consent verified",
  consentMissing: "Parental consent pending",
};

export const legal = {
  terms: {
    title: "Terms of Service",
    body:
      "DRAFT placeholder — Terms of Service will be provided and reviewed by qualified counsel before accepting live payments. Real legal copy must be supplied/reviewed by a human before taking live payments.",
  },
  privacy: {
    title: "Privacy Policy",
    body:
      "DRAFT placeholder — Privacy Policy will be provided and reviewed before launch. Coaching inquiries and application data are processed to respond to your request. Real legal copy must be supplied/reviewed by a human before taking live payments.",
  },
  refund: {
    title: "Refund Policy",
    lastUpdated: "Last updated: December 23, 2026",
    intro: [
      "This policy applies to services offered by Medveczky Performance LLC through medveczkyperformance.com.",
    ],
    sections: [
      {
        heading: "Technique Review (one-time service)",
        paragraphs: [
          "You may request a full refund if you have not yet submitted your video and we receive your request within 14 days of payment.",
          "Once you have submitted your video and Erika has begun the analysis, the fee is non-refundable, because work on the service has already started.",
          "If we are unable to deliver the service for reasons on our side (for example, if we cannot take it on, or if the submitted video cannot be assessed and cannot be replaced), we will refund the full fee.",
        ],
      },
      {
        heading: "Performance Coaching and High Performance Coaching",
        paragraphs: [
          "After we accept your application, we send you a payment link. Your first payment starts the program, and the monthly fee is then charged automatically on the same date each month. These programs require a minimum initial commitment of three (3) months, as described in Section 25 of our Terms of Service. Payments already made are not refunded, including for partial months. You can cancel at any time through the Stripe Customer Portal or by emailing erika@medveczkyperformance.com; cancellation stops future payments and takes effect at the end of the month already paid. If you cancel during the first three months, the payments for the rest of that period remain due, except where applicable law requires otherwise.",
          "If we end the coaching relationship for reasons on our side, we will refund any payment made for a coaching period that has not yet started. This also applies during the initial three-month period, and in that case no further payments are due.",
        ],
      },
      {
        heading: "Training Camps",
        paragraphs: [
          "Payment and cancellation terms for training camps will be provided at the time of registration.",
        ],
      },
      {
        heading: "European Union Consumers",
        paragraphs: [
          "If you are a consumer living in the European Union, you can withdraw from your contract within 14 days after it is concluded, without giving a reason. A coaching contract is concluded when we have accepted your application in writing and received your first payment. A Technique Review contract is concluded when we receive your payment. Monthly renewals do not start a new withdrawal period.",
          "To withdraw, use the Withdraw from Contract page or email erika@medveczkyperformance.com. We refund every payment made under the contract within 14 days of receiving your withdrawal, to the original payment method and free of charge. Future charges stop.",
          "If this section conflicts with the rest of this policy or with our Terms of Service, this section applies. After the 14 days, the rest of this policy applies, including the three-month minimum commitment.",
        ],
      },
      {
        heading: "How to Request a Refund",
        paragraphs: [
          "Email erika@medveczkyperformance.com from the email address you used for your purchase, and include your name, the service, and the date of payment. We will respond within 5 business days.",
          "Approved refunds are issued to the original payment method. When the funds appear in your account depends on your bank or card issuer.",
        ],
      },
      {
        heading: "Your Legal Rights",
        paragraphs: [
          "This policy does not limit any rights you have that cannot be excluded or limited under applicable law.",
        ],
      },
    ],
  },
  medical: {
    title: "Medical Disclaimer",
    body:
      "This coaching platform does not provide medical advice, injury diagnosis, physical therapy, or emergency care. Athletes should consult a qualified healthcare professional for pain, injury, or medical concerns. Coaching inquiries are not medical consultations.",
  },
};

export const apply = {
  title: "Request an Evaluation",
  subtitle:
    "Tell us about your goals, level, and interests. Erika reviews every application personally.",
  minorNote:
    "For athletes under 18, a parent or guardian must be involved before coaching begins. Please fill in this form together: the parent or guardian agrees to the terms at the end.",
  fields: {
    fullName: "Full name",
    email: "Email",
    location: "Country / location",
    athleteAge: "Athlete age",
    guardianEmail: "Guardian email (if under 18)",
    athleteLevel: "Athlete level",
    mainGoal: "Main goal",
    eventFocus: "Primary event or distance",
    hasVideo: "Do you already have paddling video available?",
    interests: "Interests",
    message: "Short message",
  },
  athleteLevels: [
    { value: "beginner", label: "Beginner" },
    { value: "club", label: "Club athlete" },
    { value: "competitive_junior", label: "Competitive junior" },
    { value: "national_level", label: "National-level" },
    { value: "masters", label: "Masters" },
    { value: "coach", label: "Coach" },
    { value: "parent", label: "Parent" },
  ],
  mainGoals: [
    { value: "technique_improvement", label: "Technique improvement" },
    { value: "race_preparation", label: "Race preparation" },
    { value: "training_plan", label: "Training plan" },
    { value: "video_review", label: "Video review" },
    { value: "gainesville_camp", label: "Gainesville camp" },
    { value: "other", label: "Other" },
  ],
  eventFocuses: [
    { value: "200m", label: "200m" },
    { value: "500m", label: "500m" },
    { value: "1000m", label: "1000m" },
    { value: "marathon", label: "Marathon" },
    { value: "recreational", label: "Recreational" },
    { value: "other", label: "Other" },
  ],
  hasVideoOptions: { yes: "Yes", no: "No" },
  interestOptions: [
    { value: "online_coaching", label: "Online coaching" },
    { value: "video_analysis", label: "Video analysis" },
    { value: "training_plan", label: "Training plan" },
    { value: "gainesville_camp", label: "Gainesville camp" },
    { value: "not_sure", label: "Not sure yet" },
  ],
  checkboxes: {
    medical:
      "I understand this is a coaching inquiry and not medical, injury, physical therapy, or emergency advice.",
    privacyPrefix: "I consent to Medveczky Performance processing my information to respond to this inquiry. See our",
  },
  submit: "Submit application",
  submitting: "Submitting…",
  /** In place of the form while the monthly programs are closed. */
  closed: {
    heading: "Every coaching place is taken right now",
    thanks: "Hi! Thank you for wanting to work with me.",
    body: "I work with only a few athletes at a time, so that each of them gets my full attention. Right now every place is taken, and I am sorry that I cannot offer you one.",
    waitlistBody:
      "Join the waitlist here. I will write to you as soon as a place opens, in the order people joined.",
    waitlistCta: "Join the waitlist",
    reviewBefore: "In the meantime, you can ",
    reviewLink: "book a Technique Review",
    reviewAfter: " if you like.",
    emailBefore: "You can also write to me: ",
    email: "erika@medveczkyperformance.com",
    signOff: "I hope to meet you soon!",
  },
  closedError: "Applications are currently closed.",
  /** Personal links from Erika's emails that no longer work. */
  links: {
    email: "erika@medveczkyperformance.com",
    startExpired: {
      title: "This link has expired",
      body: "I could only keep your place until the date in my email. If you would still like to start, write to me, and I will see what I can do.",
    },
    paid: {
      title: "Your place is confirmed",
      body: "Your payment has already arrived, and I have sent you an email. If you cannot find it, write to me.",
    },
    inactive: {
      title: "This link is no longer active",
      body: "If you have a question about your place, write to me.",
    },
    inviteExpired: {
      title: "This invitation has expired",
      body: "If you would still like to apply, write to me, and I will tell you whether a place is open.",
    },
    inviteUsed: {
      title: "Your application has arrived",
      body: "You have already applied with this link. I will write to you soon. If you would like to add anything, write to me.",
    },
  },
};

export const thankYou = {
  title: "Thank you for your application",
  body: "We’ll review your goals and follow up personally.",
  /** After a speaking inquiry, in Erika's own voice like the form itself. */
  speaking: {
    title: "Thank you for your invitation",
    body: "I will read the details of your event and write to you personally.",
  },
};

export const welcome = {
  title: "Thank you — next steps",
  body: "If your checkout completed successfully, Erika will personally follow up within 48 hours to begin onboarding.",
};

export const footer = {
  terms: "Terms",
  privacy: "Privacy",
  refund: "Refund Policy",
  medical: "Medical Disclaimer",
  /** EU law asks for a clearly labelled, easy to find link with these words. */
  withdraw: "Withdraw from contract (EU)",
};

/** /withdraw: the withdrawal form EU law requires for online purchases. */
export const withdrawal = {
  title: "Withdraw from Contract",
  intro:
    "For consumers living in the European Union, within 14 days after the contract is concluded. The details are in our Refund Policy.",
  acknowledgement:
    "After you confirm, we will email you an acknowledgement with your withdrawal statement and the date and time it was submitted.",
  fields: {
    fullName: "Full name",
    email: "Email used for the purchase",
    service: "Service",
    paymentDate: "Payment date (optional)",
    paymentReference: "Payment or receipt reference (optional)",
  },
  referenceHint: "Please do not enter card details.",
  serviceOptions: [
    { value: "technique_review", label: "Technique Review" },
    { value: "performance_coaching", label: "Performance Coaching" },
    { value: "high_performance_coaching", label: "High Performance Coaching" },
  ],
  next: "Continue",
  review: {
    title: "Check your details",
    statement: "I withdraw from my contract for the following service:",
    confirm: "Confirm withdrawal",
    confirming: "Sending…",
    back: "Back",
  },
  done: {
    title: "Withdrawal notice received",
    body: "Received on {time}. We have sent a confirmation to {email}.",
  },
  error:
    "Your notice could not be sent. Please email it to erika@medveczkyperformance.com.",
  /** The model form from Annex I(B) of Directive 2011/83/EU. */
  modelForm: {
    title: "Model withdrawal form",
    note: "You can also copy this form and send it by email.",
    lines: [
      "To Medveczky Performance LLC, 8735 Dunwoody Place STE R, Atlanta, GA 30350, USA, erika@medveczkyperformance.com:",
      "I hereby give notice that I withdraw from my contract for the provision of the following service:",
      "Ordered on:",
      "Name of consumer:",
      "Address of consumer:",
      "Date:",
    ],
  },
};

export const nav = {
  home: "Home",
  about: "About Erika",
  programs: "Programs",
  videoCourse: "Video Course",
  camps: "Camps",
  apply: "Apply",
  speaking: "Speaking",
  login: "Sign in",
  dashboard: "Dashboard",
};

export const speaking = {
  metaTitle: "Corporate Speaking",
  metaDescription:
    "World-class performance speaking for companies, leadership teams and events, from Olympian and 8× World Champion Erika Medveczky.",
  eyebrow: "For companies, leadership teams, and events",
  headline: "World-Class Performance Speaking",
  /** First paragraph is the lead line; the rest are the supporting copy. */
  paragraphs: [
    "The most valuable lessons from elite sport are not really about sport.",
    "They are about performing when the pressure is real, making decisions when the outcome matters, responding to setbacks, and continuing to move forward when the original plan no longer works.",
    "Erika brings these lessons to life through personal stories, honest perspective, and practical ideas that audiences can connect to their own work, leadership, and challenges.",
    "The goal is to create talks that are relevant, memorable, and grounded in real experience — not just stories from sport, but ideas people can take back into their own lives and work.",
  ],
  themesTitle: "Talks can be tailored around themes such as:",
  themes: [
    {
      title: "Performance Under Pressure",
      body: "How preparation, decision-making, and focus shape performance when the stakes are high.",
    },
    {
      title: "Your Choice. Your Chance.",
      body: "The role of courage, responsibility, and everyday decisions in creating meaningful change.",
    },
    {
      title: "Beyond the Finish Line",
      body: "Identity, resilience, and rebuilding when success, failure, or major transitions change the path ahead.",
    },
    {
      title: "Leadership Through Experience",
      body: "What elite sport and sports leadership teach us about standards, accountability, trust, and team culture.",
    },
  ],
  invite: {
    title: "Invite Erika to Speak",
    body: "Bring a world-class performance perspective to your next company event, leadership session, conference, or team experience.",
    cta: "Invite Erika to Speak",
    href: "/speaking/invite",
  },
  imageAlt: "Erika Medveczky in a premium portrait for corporate speaking",
};

export const speakingInvite = {
  metaTitle: "Invite Erika to Speak",
  metaDescription:
    "Tell Erika Medveczky about your event: company events, leadership sessions, conferences and team experiences.",
  eyebrow: "Speaking",
  title: "Invite Erika to Speak",
  /** The title in two halves: phones show them on two lines, desktop on one. */
  titleLine1: "Invite Erika",
  titleLine2: "to Speak",
  intro: "Tell me a little about your event and what you are looking for.",
  requiredNote: "Fields marked with an asterisk (*) are required.",
  fields: {
    fullName: "Full Name",
    organization: "Company / Organization",
    email: "Email Address",
    eventName: "Event Name",
    eventDate: "Event Date",
    location: "Location",
    audienceSize: "Estimated Audience Size",
    format: "In-Person / Virtual",
    lookingFor: "What are you looking for from the event?",
    details: "Additional Details",
  },
  formatOptions: [
    { value: "in_person", label: "In Person" },
    { value: "virtual", label: "Virtual" },
    { value: "not_confirmed", label: "Not Yet Confirmed" },
  ],
  /** Small grey line under the Company / Organization field. */
  organizationHint: "Company, school, club or association — or ‘Private’ for a personal event.",
  submit: "Submit Inquiry",
  submitting: "Submitting…",
  notice:
    "Submitting an inquiry does not confirm a booking. Availability, format, travel requirements and speaking fee will be discussed before the engagement is finalized.",
  imageAlt: "Erika Medveczky, Olympian and speaker",
};

/**
 * Rebuilt application form, to Erika's specification.
 * Eleven sections; five fields appear conditionally. Not yet read by any
 * component - the live form still uses the `apply` block above.
 */
export const applyV2 = {
  requiredNote: "Fields marked with an asterisk (*) are required.",

  /** Under the page intro: the age box is the only field until it is filled in. */
  ageFirstHint: "Enter your age to open the rest of the form.",

  /** The short Technique Review form, shown while its payment link is set. */
  booking: {
    title: "Book a Technique Review",
    subtitle:
      "Tell me where you are now. I'll show you what to change first.",
    submit: "Continue to payment",
    submitting: "Opening payment…",
  },

  underThirteenNotice: {
    heading: "Athletes under 13",
    body: "Athletes under 13 cannot apply through this form. A parent or legal guardian must contact us directly, from their own email address, and we will take it from there.",
    email: "erika@medveczkyperformance.com",
  },

  guardianEmailMustDiffer:
    "The parent or guardian email must be different from the athlete's, so we can reach a parent directly.",

  contact: {
    title: "Contact information",
    fields: {
      fullName: "Full name",
      email: "Email address",
      country: "Country",
      age: "Age",
      guardianName: "Parent / guardian name",
      guardianEmail: "Parent / guardian email",
    },
  },

  athleteLevel: {
    title: "Athlete level",
    question: "Which best describes your current level?",
    options: [
      { value: "elite_international", label: "Elite / International Level" },
      { value: "national", label: "National Level" },
      { value: "senior", label: "Senior Athlete" },
      { value: "u23", label: "U23 Athlete" },
      { value: "junior", label: "Junior Athlete" },
      { value: "masters", label: "Masters Athlete" },
      { value: "club", label: "Club-Level Athlete" },
    ],
  },

  coachingInterest: {
    title: "Coaching interest",
    question: "Which service are you interested in?",
    options: [
      { value: "technique_review", label: "Technique Review" },
      { value: "performance_coaching", label: "Performance Coaching" },
      { value: "high_performance_coaching", label: "High Performance Coaching" },
      { value: "gainesville_camp", label: "Gainesville Camp" },
    ],
  },

  eventDistance: {
    title: "Primary event / distance",
    question: "What is your primary event or distance?",
    options: [
      { value: "200m", label: "200 m" },
      { value: "500m", label: "500 m" },
      { value: "1000m", label: "1000 m" },
      { value: "multiple_sprint", label: "Multiple Sprint Distances" },
      { value: "long_distance", label: "Long Distance" },
      { value: "marathon", label: "Marathon" },
      { value: "recreational", label: "Recreational" },
      { value: "other", label: "Other" },
    ],
  },

  performance: {
    title: "Performance snapshot",
    fields: {
      best500m: "Best 500 m time",
      best2000m: "Best 2000 m time",
      timesContext: "When and where were these times achieved?",
      recentResult: "Current or most recent race result / competitive level",
    },
  },

  trainingBackground: {
    title: "Training background",
    fields: {
      yearsPaddling: "How many years have you been paddling?",
      sessionsPerWeek:
        "How many training sessions do you currently complete per week?",
      hoursPerWeek: "Approximately how many hours do you train per week?",
      structuredPlan: "Do you currently follow a structured training plan?",
      hasCoach: "Do you currently work with a coach?",
      additionalSupport:
        "What type of support are you looking for in addition to your current coaching?",
    },
  },

  trainingEnvironment: {
    title: "Training environment",
    fields: {
      waterAccess: "Do you have regular access to water for training?",
      gymAccess: "Do you have access to a gym?",
      usesDevice:
        "Do you use a GPS watch, heart-rate monitor or other training device to record your workouts?",
      devicePlatform: "Which device or platform do you currently use?",
      sharesData:
        "Are you able and willing to share your training data with me for coaching and progress tracking?",
      trainingCompany: "Do you train mostly:",
      hasVideo: "Do you currently have paddling video available?",
    },
    waterAccessOptions: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
      { value: "seasonal", label: "Seasonal" },
    ],
    deviceOptions: [
      { value: "garmin", label: "Garmin" },
      { value: "polar", label: "Polar" },
      { value: "coros", label: "COROS" },
      { value: "suunto", label: "Suunto" },
      { value: "apple_watch", label: "Apple Watch" },
      { value: "wahoo", label: "Wahoo" },
      { value: "trainingpeaks", label: "TrainingPeaks" },
      { value: "strava", label: "Strava" },
      { value: "other", label: "Other" },
    ],
    companyOptions: [
      { value: "alone", label: "Alone" },
      { value: "group", label: "With a group" },
      { value: "both", label: "Both" },
    ],
  },

  goals: {
    title: "Your goals",
    fields: {
      improvementGoal:
        "What would you most like to improve over the next 6-12 months?",
      hasTargetRace:
        "Do you have a specific race or competition you are preparing for?",
      targetRace: "Event name and date",
    },
  },

  challenge: {
    title: "Your current challenge",
    fields: {
      currentChallenge:
        "What do you feel is currently holding your performance back the most, if anything?",
    },
  },

  commitment: {
    title: "Commitment & communication",
    fields: {
      committedSessions:
        "How many training sessions per week can you realistically commit to?",
      willingFeedback:
        "Are you willing to provide regular and honest training feedback so your program can be adjusted?",
    },
  },

  finalQuestions: {
    title: "Final questions",
    fields: {
      whyInterested: "Why are you interested in working with me?",
      anythingElse:
        "Is there anything else you think I should know about you or your training?",
    },
  },

  consents: {
    terms:
      "I have read and agree to the Terms of Service, the Refund Policy, including the EU right of withdrawal, and the Medical Disclaimer.",
    termsPrompt:
      "Please confirm you agree to the Terms of Service, the Refund Policy and the Medical Disclaimer.",
    privacy:
      "I consent to Medveczky Performance processing my information to respond to this inquiry. See our Privacy Policy.",
    /** A Technique Review is an order, not only an inquiry. */
    privacyBooking:
      "I consent to Medveczky Performance processing my information to provide the Technique Review. See our Privacy Policy.",
    privacyPrompt: "Please consent to us processing your information.",
    /** Under 18 the parent or guardian agrees (Terms of Service, section 25). */
    guardian: {
      terms:
        "I am the athlete's parent or legal guardian. On the athlete's behalf, I have read and agree to the Terms of Service, the Refund Policy, including the EU right of withdrawal, and the Medical Disclaimer.",
      termsPrompt:
        "The parent or guardian needs to agree to the Terms of Service, the Refund Policy and the Medical Disclaimer.",
      privacy:
        "I consent to Medveczky Performance processing the athlete's information and mine to respond to this inquiry. See our Privacy Policy.",
      privacyBooking:
        "I consent to Medveczky Performance processing the athlete's information and mine to provide the Technique Review. See our Privacy Policy.",
      privacyPrompt: "The parent or guardian needs to consent to us processing this information.",
    },
  },

  noGuaranteeNotice:
    "Submitting an application does not guarantee a coaching place. Applications are reviewed individually to make sure the coaching relationship is the right fit for both athlete and coach.",

  yesNo: [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
  ],

  /**
   * Field names that must be filled. The form renders the asterisk from this
   * list and sets the required attribute from it, so the two cannot disagree.
   * The five conditional names are required only while their condition holds:
   * guardian_name and guardian_email under 18, additional_support when the
   * athlete has a coach, device_platform when a device is used, and
   * target_race when a race is named.
   */
  requiredFields: [
    "full_name",
    "email",
    "location",
    "athlete_age",
    "guardian_name",
    "guardian_email",
    "athlete_level",
    "service_interest",
    "event_focus",
    "best_500m",
    "best_2000m",
    "times_context",
    "recent_result",
    "years_paddling",
    "sessions_per_week",
    "hours_per_week",
    "structured_plan",
    "has_coach",
    "additional_support",
    "water_access",
    "gym_access",
    "uses_device",
    "device_platform",
    "shares_data",
    "improvement_goal",
    "has_target_race",
    "target_race",
    "current_challenge",
    "committed_sessions",
    "willing_feedback",
    "why_interested",
    "medical_disclaimer_accepted",
    "privacy_consent",
  ] as const,

  conditionalFields: {
    guardian_name: "athlete_age_under_18",
    guardian_email: "athlete_age_under_18",
    additional_support: "has_coach_yes",
    device_platform: "uses_device_yes",
    target_race: "has_target_race_yes",
  },

  optionalFields: [
    "training_company",
    "has_video",
    "message",
  ] as const,
} as const;

/**
 * Transactional email copy. Placeholders in braces are filled by
 * src/lib/email/notify.ts.
 */
export const emails = {
  /** Under every message to the public. */
  signature: {
    name: "Erika Medveczky OLY",
    title: "Olympian and World Champion",
    location: "Georgia, USA (Eastern Time)",
  },
  applicant: {
    subject: "Your application has arrived",
    greeting: "Hi {name},",
    body: [
      "Thank you for applying to work with me. I read every application myself.",
      "I will write to you soon to tell you whether I can offer you a place, and what the next step is.",
      "If you would like to add anything, just reply to this email.",
    ],
  },
  coach: {
    subjectPrefix: "New application",
    intro: "A new coaching application has arrived.",
    replyHint:
      "Reply to this email to reach the applicant, or the parent if the athlete is under 18.",
    accept: "Elfogadom",
    decline: "Elutasítom",
    decisionHint:
      "Mindkét gomb először a levelet nyitja meg. Átírhatod, és csak akkor megy el, ha megnyomod az Elküldöm gombot.",
  },
  /** Erika's notification for a Technique Review booking, sent before payment. */
  bookingCoach: {
    subjectPrefix: "Technique Review booking, payment not confirmed yet",
    intro:
      "A new Technique Review booking has arrived. The payment is not confirmed yet: Stripe sends a separate email as soon as it goes through.",
    replyHint:
      "Reply to this email to reach the athlete, or the parent if the athlete is under 18.",
  },
  /** Receipt for a withdrawal notice from /withdraw. It confirms arrival only. */
  withdrawal: {
    subject: "Your withdrawal notice has been received",
    greeting: "Hi {name},",
    received: "We received the following withdrawal notice on {time}.",
    outro: "This message confirms receipt. We will review the notice and reply by email.",
  },
  /** Erika's notification for a withdrawal notice. */
  withdrawalCoach: {
    subjectPrefix: "Withdrawal notice (EU)",
    intro:
      "A withdrawal notice has arrived. It is valid if the customer is a consumer living in the EU and the contract was concluded within the last 14 days. A coaching contract starts with your written acceptance and the first payment, a Technique Review with the payment. For a valid notice, refund every payment in Stripe within 14 days of today and cancel the subscription.",
    receivedLabel: "Received",
    replyHint: "Reply to this email to reach the customer directly.",
  },
  /** Erika's notification for an "Invite Erika to Speak" inquiry. */
  speakingCoach: {
    subjectPrefix: "New speaking inquiry",
    intro: "A new speaking inquiry has arrived.",
    replyHint: "Reply to this email to reach the organizer directly.",
  },
  /** The confirmation of a sender's speaking inquiry. {event} is the event name. */
  speakingSender: {
    subject: "Thank you for your invitation",
    greeting: "Hi {name},",
    body: [
      "Thank you for thinking of me for {event}. I would be glad to hear more about it.",
      "I will write to you personally to talk about the date, the audience and what you would like people to take away from the talk.",
      "I look forward to talking with you.",
    ],
  },
  /** "Stay connected" sign-up. Only the lines for the lists the person joined are sent. */
  waitlist: {
    subject: "You're on the list",
    greeting: "Hi {name},",
    intro: "Thank you for signing up. You're on the list for:",
    lists: {
      coaching:
        "• Coaching places: I offer them in the order people joined, and I will write to you as soon as one opens.",
      video_course:
        "• Video course: you'll be among the first to hear when the course launches.",
      camp: "• Training camps: you'll hear first when dates and details for the Gainesville camps are announced.",
    },
    outro: "If you'd like to be removed from a list, simply reply to this message.",
  },
  /** {lists} is the joined list names, e.g. "Coaching places, Training camps". */
  waitlistGuardian: {
    subject: "{athlete} has signed up for updates from Erika Medveczky",
    greeting: "Hi {name},",
    signedUp: "{athlete} has signed up for: {lists}.",
    guardianNote: "Because the athlete is under 18, you are named as the parent or guardian.",
    coachingNote:
      "When a coaching place opens, I will write to you as well, and nothing begins without your involvement.",
    outro:
      "If this was not expected, or you would like the details removed, simply reply to this message.",
  },
  /** Erika's notification of every "Stay connected" sign-up. */
  waitlistCoach: {
    subjectPrefix: "New sign-up",
    intro: "A new sign-up has arrived.",
    listsLabel: "Lists",
    alreadyOnLabel: "Already on",
    pageLabel: "The coaching waitlist",
    replyHint: "Reply to this email to reach the person directly.",
  },
  guardian: {
    subject: "An application has been submitted for {athlete}",
    greeting: "Hi {name},",
    body: [
      "{athlete} has applied for coaching with me.",
      "Because the athlete is under 18, you are named as the parent or guardian. I will write to you to discuss whether the program is the right fit, and nothing begins without your involvement.",
      "If this was not expected, simply reply to this message and let me know.",
    ],
  },
  /** The parent's message when a Technique Review is booked for ages 13 to 17. */
  bookingGuardian: {
    subject: "A Technique Review has been requested for {athlete}",
    greeting: "Hi {name},",
    body: [
      "I have received a request for a Technique Review for {athlete}.",
      "Because the athlete is under 18, you are named as the parent or guardian. The agreement to our terms and the payment must come from you, and nothing begins without your involvement.",
      "If this was not expected, simply reply to this message and let me know.",
    ],
  },

  /** What each monthly program includes, for the offer. */
  programs: {
    performance_coaching: {
      name: "Performance Coaching",
      price: "$425",
      includes:
        "a personalized training plan with regular adjustments, weekly feedback, a monthly technique review, direct messaging and a monthly coaching call",
    },
    high_performance_coaching: {
      name: "High Performance Coaching",
      price: "$695",
      includes:
        "full training and season planning with ongoing adjustments, priority feedback, technique analysis, a call every two weeks, race preparation, tapering and competition support",
    },
  },
  attached: "I have attached our Terms of Service and Refund Policy for your records.",

  /** The offer Erika sends with the accept button. */
  accepted: {
    subject: "You have a place in {program}",
    greeting: "Hi {name},",
    intro:
      "I have read your application, and I would like to work with you. I am offering you a place in {program}.",
    includes: "Your program includes: {includes}.",
    price:
      "The price is {price} per month, with a minimum of three months. The first payment is due when you subscribe. After that, the same amount is charged automatically on the same date each month until you cancel.",
    agreement:
      "I will send you our coaching agreement in a separate email. Once you have signed it, take your place here:",
    button: "Subscribe",
    deadline:
      "I will keep your place until {deadline}, Eastern Time. If you have a question before you decide, just reply to this email.",
  },
  acceptedGuardian: {
    subject: "{athlete} has a place in {program}",
    intro:
      "I have read {athlete}'s application, and I would like to work with {athlete}. I am offering {athlete} a place in {program}.",
    includes: "The program includes: {includes}.",
    agreement:
      "I will send you our coaching agreement in a separate email. The agreement and the payment must come from you as the parent or guardian. Once you have signed it, take the place here:",
    deadline:
      "I will keep the place until {deadline}, Eastern Time. If you have a question before you decide, just reply to this email.",
  },

  /** The answer Erika sends with the decline button. She can edit it first. */
  declined: {
    subject: "About your coaching application",
    greeting: "Hi {name},",
    body: [
      "Thank you for applying, and for the time you put into your application. I read it carefully.",
      "I do not think this program is the right step for you at the moment, and I would rather tell you that now than let you pay for something that would not help you enough.",
      "I wish you every success.",
    ],
  },
  declinedGuardian: {
    subject: "About {athlete}'s coaching application",
    body: [
      "Thank you for {athlete}'s application, and for the time you put into it. I read it carefully.",
      "I do not think this program is the right step for {athlete} at the moment, and I would rather tell you that now than let you pay for something that would not help enough.",
      "I wish {athlete} every success.",
    ],
  },

  /** After a paid Technique Review. */
  reviewPaid: {
    subject: "Your Technique Review is booked",
    greeting: "Hi {name},",
    intro: "Thank you for booking a Technique Review with me. Your payment has arrived.",
    next: "I will write to you personally within 48 hours to tell you how to send me your video.",
    question: "If you have a question before then, just reply to this email.",
    outro: "I look forward to seeing you paddle.",
  },
  reviewPaidGuardian: {
    subject: "{athlete}'s Technique Review is booked",
    intro: "Thank you for booking a Technique Review for {athlete}. Your payment has arrived.",
    next: "I will write to you personally within 48 hours to tell you how to send me the video.",
    outro: "I look forward to seeing {athlete} paddle.",
  },

  /** After the first monthly payment. */
  welcome: {
    subject: "Welcome to {program}",
    greeting: "Dear {name},",
    intro:
      "Your first payment has arrived, your place is confirmed, and I am happy that we are starting to work together!",
    call: "I will write to you within 48 hours to arrange our first session. If you like, you can already reply with three times that suit you, and tell me your time zone. I am in Georgia, USA, on Eastern Time.",
    paymentsTitle: "A few words about payments:",
    payments: [
      "{price} is charged on the same date each month. The minimum commitment is three months. If you cancel earlier, the payments for those three months remain due. After that, you can cancel at any time.",
      "Your receipts come from Stripe, the company that handles our payments. If your card expires or a payment fails, Stripe will email you with a button to update your card.",
      "You can change your card, see your invoices or cancel here: {portal} Enter your email address, and Stripe will send you a sign-in link.",
      "I will never ask for your card details. If a message about a payment looks strange, write to me first.",
    ],
    outro: "I look forward to our work together, and to getting to know you.",
  },
  welcomeGuardian: {
    intro:
      "Your first payment has arrived, {athlete}'s place is confirmed, and I am happy that we are starting to work together!",
    outro: "I look forward to our work together, and to getting to know {athlete}.",
  },

  /** When a monthly subscription is canceled. */
  canceled: {
    subject: "Your cancellation is confirmed",
    greeting: "Hi {name},",
    intro:
      "I am sorry to see you go. Your {program} subscription has been canceled, and no further automatic payments will be taken.",
    until:
      "Your coaching continues until {date}, the end of the month you have already paid for.",
    thanks:
      "Thank you for the work we did together. If you would like to come back one day, write to me. I would be glad to work with you again.",
    mistake:
      "If you canceled by mistake, or something was not right, reply to this email. I read every answer myself.",
  },
  canceledGuardian: {
    intro:
      "I am sorry to see {athlete} go. The {program} subscription has been canceled, and no further automatic payments will be taken.",
    until:
      "{athlete}'s coaching continues until {date}, the end of the month you have already paid for.",
  },

  /** Erika's invitation to the next person on the coaching waitlist. */
  invited: {
    subject: "A coaching place has opened",
    greeting: "Hi {name},",
    intro:
      "You are on my waitlist, and a coaching place has opened. I would like to invite you to apply for it.",
    how: "Your application comes straight to me. I will read it and write to you soon to tell you whether I can offer you the place.",
    button: "Apply now",
    deadline:
      "This link is only for you, and it works until {deadline}, Eastern Time. If I do not hear from you by then, I will write to the next person on the list.",
    outro:
      "If this is not the right time for you, just reply to this email and tell me whether you would like to stay on the list.",
  },
  invitedGuardian: {
    subject: "A coaching place has opened for {athlete}",
    intro:
      "{athlete} is on my waitlist, and a coaching place has opened. I would like to invite {athlete} to apply for it.",
    how: "Because {athlete} is under 18, please fill in the application together. It comes straight to me. I will read it and write to you soon to tell you whether I can offer {athlete} the place.",
    outro:
      "If this is not the right time, just reply to this email and tell me whether {athlete} would like to stay on the list.",
  },

  /** Erika's sign-in link for the waitlist page. */
  coachLogin: {
    subject: "Belépés a várólistához",
    intro: "Ezzel a gombbal nyílik meg a várólista. A link 30 percig működik.",
    button: "Várólista megnyitása",
    outro: "Ha nem te kérted, nincs teendőd.",
  },

  /** A payment that belongs to no application on the website. */
  unmatchedPayment: {
    subjectPrefix: "Payment without an application",
    body: "{name} has paid, but the payment is not matched to an application on the website, so no letter was sent. Please write to them yourself. You can see the payment here: {customer}",
    replyHint: "Reply to this email to reach the customer directly.",
  },

  /** Erika's notices about monthly subscriptions. */
  subscriptionCoach: {
    canceled: {
      subjectPrefix: "Subscription canceled",
      body: "{name} has canceled. Coaching continues until {date}, then the subscription ends by itself. The athlete has already received a confirmation.",
    },
    resumed: {
      subjectPrefix: "Cancellation withdrawn",
      body: "{name} has changed their mind. The subscription continues as before.",
    },
    ended: {
      subjectPrefix: "Subscription ended",
      body: "The subscription of {name} has ended in Stripe right away, for example after failed payments or because it was canceled there by hand. The athlete has not received an email about this from the website.",
    },
    failed: {
      subjectPrefix: "Monthly payment failed",
      body: "The payment of {amount} did not go through. Stripe has emailed the athlete a link to update the card, and it will try again. You do not need to do anything now.",
    },
    unknown:
      "This customer is not matched to an application on the website, so the website has not sent them an email. You can see who it is in Stripe: {customer}",
    replyHint: "Reply to this email to reach the customer directly.",
  },
} as const;
