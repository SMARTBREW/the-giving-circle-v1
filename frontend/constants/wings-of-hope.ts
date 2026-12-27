/** Wings of Hope campaign detail - redesign copy. */

/** Shared section chrome — one scale across cause detail pages. */
export const CAUSE_SECTION = {
  pad: "flex w-full flex-col items-stretch !pt-4 sm:!pt-6 md:!pt-8 lg:!pt-8 min-[90rem]:!pt-10",
  padTightY:
    "flex w-full flex-col items-stretch !pt-4 sm:!pt-6 md:!pt-8 lg:!pt-8 min-[90rem]:!pt-10 !pb-4 sm:!pb-6 md:!pb-8 lg:!pb-8 min-[90rem]:!pb-10",
  eyebrow:
    "text-[0.6875rem] font-bold leading-4 tracking-[0.08em] uppercase text-giving-red sm:text-[0.75rem] sm:leading-5",
  eyebrowOnDark:
    "text-[0.6875rem] font-bold leading-4 tracking-[0.08em] uppercase text-white sm:text-[0.75rem] sm:leading-5",
  title:
    "mt-2.5 w-full max-w-[36rem] font-georgia text-[1.625rem] font-bold leading-8 tracking-normal text-heading sm:mt-3 sm:text-[1.875rem] sm:leading-9 md:text-[2.125rem] md:leading-[2.5rem] lg:text-[2.25rem] lg:leading-[2.75rem] min-[90rem]:text-[2.5rem] min-[90rem]:leading-[3rem]",
  titleOnDark:
    "mt-2.5 w-full max-w-[42rem] font-georgia text-[1.625rem] font-bold leading-8 tracking-normal text-white sm:mt-3 sm:text-[1.875rem] sm:leading-9 md:text-[2.125rem] md:leading-[2.5rem] lg:text-[2.25rem] lg:leading-[2.75rem] min-[90rem]:text-[2.5rem] min-[90rem]:leading-[3rem]",
  body: "mt-2.5 max-w-[36rem] text-[0.875rem] font-normal leading-6 tracking-normal text-subhead sm:mt-3 sm:text-[0.9375rem] sm:leading-6 md:text-[1rem] md:leading-7",
  bodyOnDark:
    "mt-2.5 max-w-[42rem] text-[0.875rem] font-normal leading-6 tracking-normal text-white/85 sm:mt-3 sm:text-[0.9375rem] sm:leading-6 md:text-[1rem] md:leading-7",
} as const;

/** @deprecated Use CAUSE_SECTION */
export const WINGS_SECTION = CAUSE_SECTION;

export const WINGS_OF_HOPE_HERO = {
  category: "Girl menstrual hygiene & health education",
  title: "Help Girls Manage Their Periods Through Wings\u00A0of\u00A0Hope",
  orgLine: "A campaign by",
  orgName: "Joint Women's Programme",
  tagline: "Sanitary pads and period education that keep girls in school",
  /** Same pitch as homepage / cause card. */
  pitch:
    "Every girl deserves to go to school without worrying about her period. Become a Cause Champion with Wings of Hope. Bring friends and family together to fund menstrual health education. Help provide sanitary pads to those who need them. Your sanitary pad donation of ₹1,500 helps one girl manage her period with confidence and dignity.",
  vetting: null,
  chips: [] as const,
  primaryCta: {
    label: "Raise for Wings Of Hope",
    href: "#support",
  },
  secondaryCta: {
    label: "Be a Cause Champion",
    href: "/become-a-cause-champion/",
  },
  instagram: {
    handle: "@wingsofhope.india",
    href: "https://www.instagram.com/wingsofhope.india/",
    label: "Follow the campaign",
  },
  campaignLogo: {
    src: "/images/causes/wings-of-hope/woh-logo-roundel.jpg",
  },
  media: {
    src: "/images/causes/wings-of-hope/woh-hero-original.jpg",
    alt: "A schoolgirl holding a Wings of Hope hygiene kit pouch",
    caption: "From a Wings of Hope drive",
  },
  stickyDonate: {
    label: "Raise for Wings Of Hope",
    href: "#support",
  },
  trustStrip: [
    { icon: "verified", title: "Verified NGO Partner", href: "#vetting" },
    { icon: "tax", title: "80G Tax Benefits", href: "/docs/jwp/jwp-80g.pdf" },
    { icon: "supporters", title: "3,000+ Supporters" },
    { icon: "secure", title: "Secure payment" },
    {
      icon: "urn",
      title: "80G Certified",
      href: "/docs/jwp/jwp-80g.pdf",
    },
  ] as const,
} as const;

export const WINGS_OF_HOPE_ABOUT = {
  eyebrow: "What Challenges are faced by girls",
  title: "Why Menstrual Hygiene and Health Education Matter to Girls ",
  body: "Underprivileged girls are unable to afford sanitary pads and the lack of open discussion about periods causes many girls to miss school every month. Without proper supplies, menstrual awareness or support, they are forced to stay home. Regular pad donations and basic menstrual health lessons help solve this problem.  Wings of Hope give girls clean reusable pads, simple facts, and confidence to stay in school every day. ",
  cards: [
    {
      imageSrc: "/images/causes/wings-of-hope/woh-about-pads.webp",
      imageAlt: "A woman handing a cloth pad to schoolgirls in a classroom",
      imageCaption: "When Pads Are Difficult to Afford",
      title: "01. Limited Access to Sanitary Pads",
      body: "For some low-income families, buying sanitary pads each month is difficult. Girls may struggle to manage their periods with comfort and confidence.",
    },
    {
      imageSrc: "/images/causes/wings-of-hope/woh-about-awareness.webp",
      imageAlt: "Girls seated together during a menstrual health session",
      imageCaption: "Growing Up Without the Right Information",
      title: "02. Lack of Menstrual Health Awareness",
      body: "Many girls get their first period without knowing what to expect. Without proper guidance, they may feel confused, scared or unsure about how to manage their periods.",
    },
    {
      imageSrc: "/images/causes/wings-of-hope/woh-about-facilities.webp",
      imageAlt: "A school toilet with worn walls and a water drum",
      imageCaption: "A Private Space to Manage Periods",
      title: "03. Unsafe and Unclean Facilities",
      body: "Managing a period at school is hard without clean, private toilets. You also need water and proper disposal facilities. Without these basic facilities, girls may struggle to manage their periods at school. This can affect their comfort, confidence, and regular attendance.",
    },
    {
      imageSrc: "/images/causes/wings-of-hope/woh-about-confidence.webp",
      imageAlt: "Schoolgirls holding pad kits in front of a Wings of Hope banner",
      imageCaption: "Making It Easier to Talk About Periods",
      title: "04. Building Confidence Without Period Shame",
      body: "Many girls still feel shame about discussing periods. They may stay quiet about the pain or discomfort they experience because they don't want others to judge them. Creating an awareness where they can speak openly and ask questions without fear, girls gain confidence and feel proud of who they are.",
    },
  ] as const,
} as const;

export const WINGS_OF_HOPE_THEORY = {
  eyebrow: "",
  layout: "beats",
  titleLine1: "How Does Wings of Hope Support Girls' Menstrual Health Education?",
  titleLine2: "",
  body: "A sanitary pad donation works best when girls also receive clear, respectful menstrual hygiene guidance. That is why every pad kit comes with an awareness session to answer questions and clear doubts. With free reusable pads, menstrual health education, and counseling, girls get the support they need. They can manage their periods with confidence and stay in school.",
  steps: [
    {
      label: "01",
      title: "Providing Free Reusable Sanitary Pads to Girls",
      body: "Girls receive reusable sanitary pads and napkins. They also get simple guidance on how to use, wash, and care for them. These drives make menstrual products more accessible, especially for girls whose families cannot afford to buy them regularly.",
      outcome: false,
    },
    {
      label: "02",
      title: "Menstrual Hygiene Awareness Workshops in School",
      body: "Our menstrual hygiene workshops teach girls about periods, healthy hygiene habits, and how to care for their bodies. These practical sessions offer a safe space. Girls can speak openly and ask questions they once felt shy to share. They can also feel more confident managing their periods.",
      outcome: false,
    },
    {
      label: "03",
      title: "Supporting Girls Through Counselling and Community Awareness",
      body: "A girl should never feel shy or alone during her period. Through local health camps and awareness programs, Wings of Hope helps mothers, parents, and neighbours talk about menstrual health.",
      outcome: false,
    },
  ] as const,
  footer:
    "It helps them speak openly about it. Girls can also meet privately with counsellors to ask questions and get caring support. They can replace old myths with simple facts, so every girl feels safe and confident.",
} as const;

export const WINGS_OF_HOPE_HOW = {
  muted: true,
  eyebrow: "How This Cause Works",
  title: "Educate. Equip. Empower.",
  body: "Three programmes that work together in every community Wings of Hope reaches.",
  cards: [
    {
      title: "Pad Drives",
      body: "Free reusable, biodegradable pads, shared through schools, local NGOs and government partners, with a demo on use and care.",
      src: "/images/causes/wings-of-hope/woh-how-pad-distribute.jpg",
      alt: "Schoolgirls holding reusable pad kits at a Wings of Hope distribution drive",
    },
    {
      title: "Awareness Workshops",
      body: "Friendly, age-appropriate sessions on menstrual health and hygiene, in schools and communities.",
      src: "/images/causes/wings-of-hope/woh-how-classroom.jpg",
      alt: "Classroom menstrual health workshop with girls raising their hands",
    },
    {
      title: "Community & Counselling",
      body: "Health camps and parent sessions that replace myths with facts, plus one-to-one counselling for girls.",
      src: "/images/causes/wings-of-hope/woh-how-mothers.jpg",
      alt: "Mothers and community members at a Wings of Hope session",
    },
  ] as const,
} as const;

export const WINGS_OF_HOPE_VOICES = {
  eyebrow: "In Their Own Words",
  title: "Voices From This Cause",
  body: "Girls, parents, teachers and counsellors describing the change they have seen.",
  footer: "3 voices · more added after every drive",
  items: [
    {
      role: "Student",
      roleTone: "student",
      variant: "quote",
      quote:
        "I used to miss school every month. Now I go confidently - even on my period.",
      name: "Anshika",
      detail: "13 · Student and Wings of Hope beneficiary",
      photoSrc: "/images/causes/wings-of-hope/woh-voice-anshika.png" as string | null,
      photoAlt: "Anshika holding a Wings of Hope hygiene kit pouch",
      videoHref: null as string | null,
    },
    {
      role: "Pad-maker",
      roleTone: "parent",
      variant: "quote",
      quote:
        "Each pad I stitch feels like a gift - it helps a child stay in school.",
      name: "Sehnaz",
      detail: "34 · Pad-maker and mother of two",
      photoSrc: "/images/causes/wings-of-hope/woh-voice-sehnaz.png" as string | null,
      photoAlt: "Sehnaz, Wings of Hope pad-maker and mother",
      videoHref: null as string | null,
    },
    {
      role: "Cause Champion",
      roleTone: "counsellor",
      variant: "quote",
      quote:
        "No girl should lose her education to something as ordinary as a period.",
      name: "Shivi",
      detail: "Cause Champion · Wings of Hope",
      photoSrc: "/images/champions/shivi.png" as string | null,
      photoAlt: "Shivi, Cause Champion for Wings of Hope",
      videoHref: null as string | null,
    },
  ] as const,
} as const;

export const WINGS_OF_HOPE_SUPPORT = {
  title: "Support Our Sanitary Pad Donation Campaign",
  eyebrow: "",
  impactSuffix: "helps one girl stay in class and keep chasing her dreams.",
  amounts: [
    { amount: 1500, label: "1 girl" },
    { amount: 4500, label: "3 girls" },
    { amount: 15000, label: "10 girls" },
  ] as const,
  donateHref:
    "https://give.jwpindia.org/donate/give-girls-wings-of-h-1ak3mg?source=TGC",
  benefits: [
    {
      icon: "pads" as const,
      title: "Reusable Cloth Pads",
      body: "Her own supply, and how to wash and dry them safely.",
    },
    {
      icon: "care" as const,
      title: "Counselling & Care",
      body: "Someone she can turn to with her questions.",
    },
    {
      icon: "workshops" as const,
      title: "Menstrual Health Workshops",
      body: "For her, her classmates and the adults around them.",
    },
  ] as const,
  footer:
    "Every contribution goes directly to Joint Women's Programme, through its own payment gateway and into its own bank account. JWP sends your 80G receipt.",
} as const;

export const WINGS_OF_HOPE_PARTNER_ABOUT = {
  title: "About Joint Women's Programme",
  eyebrow: "",
  paragraphs: [
    "Founded in 1977 by Dr. Jyotsna Chatterji, former Professor at Calcutta University and Founder and Director of Joint Women's Programme (JWP), this non-profit organisation is registered and dedicated to improving the lives of women and girls. JWP focuses on education, health awareness and community development to help girls build confidence, overcome challenges and access better opportunities.",
    "Through its Wings of Hope campaign, JWP promotes menstrual health education and awareness, ensuring girls can manage menstruation with dignity and continue their studies without barriers. JWP has committed to creating equal learning opportunities for low-income families. JWP works towards a future where every girl has the knowledge, confidence and support to reach her full potential.",
  ] as const,
  imageSrc: "/images/volunteer/jyotsna-chatterji-jwp.jpg" as string | null,
  imageAlt: "Dr. Jyotsna Chatterji, Founder and Director of Joint Women's Programme",
  imageCaption: "Dr. Jyotsna Chatterji · Founder & Director, JWP",
  imageSide: "left" as const,
} as const;

export const WINGS_OF_HOPE_VETTING = {
  eyebrow: "Verified Partner",
  title: "How Does The Giving Circle Verify Whether a JWP Is Genuine?",
  body: "",
  lastReviewed: "",
  layout: "icons",
  checks: [
    {
      icon: "file" as const,
      title: "Registration and tax documents checked",
      body: "Listed below. We keep copies on file.",
    },
    {
      icon: "users" as const,
      title: "Leadership interviewed",
      body: "The people who run the work, not only a public face.",
    },
    {
      icon: "pin" as const,
      title: "Office visited by our team",
      body: "Visited in person by The Giving Circle team.",
    },
    {
      icon: "sprout" as const,
      title: "Field work seen",
      body: "Programme activity seen on the ground so the work matches what is promised.",
    },
    {
      icon: "megaphone" as const,
      title: "Written commitment to share updates",
      body: "Drive photos and progress notes after every distribution, live video call and images.",
    },
  ] as const,
  documents: [
    {
      badge: "80G",
      title: "80G",
      number: "AAAAJ3629F25DL02",
      note: "Income Tax",
      checkLabel: "Income Tax",
      href: "/docs/jwp/jwp-80g.pdf",
    },
    {
      badge: "12AB",
      title: "12AB",
      number: "AAAAJ3629F25DL01",
      note: "Income Tax",
      checkLabel: "Income Tax",
      href: "/docs/jwp/jwp-12ab.pdf",
    },
    {
      badge: "NGO Darpan",
      title: "NGO Darpan",
      number: "DL/2017/0167769",
      note: "NGO Darpan",
      checkLabel: "NGO Darpan",
      href: "/docs/jwp/jwp-ngo-darpan.pdf",
    },
    {
      badge: "CSR-1",
      title: "CSR-1",
      number: "CSR00001519",
      note: "MCA (CSR-1 only)",
      checkLabel: "MCA (CSR-1 only)",
      href: "/docs/jwp/jwp-csr1.pdf",
    },
    {
      badge: "FCRA",
      title: "FCRA",
      number: "231661236",
      note: "FCRA",
      checkLabel: "FCRA",
      href: "/docs/jwp/jwp-fcra.pdf",
    },
    {
      badge: "Society",
      title: "Society registration",
      number: "S-49003 of 2004",
      note: "JWP certificates",
      checkLabel: "JWP certificates",
      href: "/docs/jwp/jwp-registration.pdf",
    },
  ] as const,
  goodToKnow:
    "This is not a financial audit. It is our confirmation that Joint Women's Programme is a real, registered organisation, that we have met the people behind it, and that the documents they share with donors check out.",
  certificatesHref: "https://jwpindia.org/certificates/",
  certificatesLabel: "View all JWP certificates",
} as const;

export const WINGS_OF_HOPE_MOMENTS = {
  eyebrow: "",
  title: "Turn Special Moments Into Lasting Change",
  subtitle:
    "Celebrate a milestone, honour a memory, or mark a special day by making a difference that lasts.",
} as const;

export const WINGS_OF_HOPE_IMPACT = {
  founder: {
    eyebrow: "Meet the Founder",
    initials: "JC",
    portraitLabel: "Portrait from JWP",
    quote:
      "For almost five decades, JWP has worked with women and girls who were told their lives were already decided. Wings of Hope exists to prove otherwise. We don't stop at the school gate. We stay with each girl through her education, her skills and her first steps into work, until independence is hers. To everyone who joins us: You are giving a girl her wings.",
    name: "Jyotsna Chatterji",
    role: "Founder and Director, Joint Women's Programme · Former Professor, Calcutta University",
    photoSrc: "/images/volunteer/jyotsna-chatterji-jwp.jpg" as string | null,
    photoAlt: "Jyotsna Chatterji, Founder Director of Joint Women's Programme",
    social: [
      {
        label: "X",
        handle: "@JWP_India",
        href: "https://x.com/jwp_india",
      },
      {
        label: "Instagram",
        handle: "@jwpindia",
        href: "https://www.instagram.com/jwpindia/",
      },
    ] as const,
  },
  eyebrow: "Our Impact So Far",
  title: "See the Impact of Your Donation Through Wings of Hope",
  body: "See how Wings of Hope reaches girls, raises awareness, and creates positive change through menstrual health education.",
  stats: [
    { value: "30,000+", label: "Girls reached", confirm: false },
    { value: "200+", label: "Awareness workshops conducted", confirm: false },
    { value: "3079", label: "Supporters", confirm: false },
    { value: "1977", label: "Since", confirm: false },
  ] as const,
  gallery: {
    layout: "equal" as const,
    featured: {
      label: "School Awareness Drive – Nithari",
      date: "14 August 2025",
      body: "Schoolgirls at B.S.M. Public School, Nithari, participating in a Wings of Hope awareness drive.",
      src: "/images/causes/wings-of-hope/woh-impact-school-drive.jpg",
      alt: "Schoolgirls at B.S.M. Public School Nithari after a Wings of Hope drive",
      featured: true,
    },
    items: [
      {
        label: "Community Training Workshop – Burmu",
        date: "7 March 2025",
        body: "Community members taking part in a training-of-trainers workshop to spread menstrual health awareness.",
        src: "/images/causes/wings-of-hope/woh-impact-workshop.jpg",
        alt: "Training-of-trainers workshop with community members in Burmu",
      },
      {
        label: "Supporting Mothers and Families",
        date: "19 November 2024",
        body: "Mothers attending an interactive session on menstrual health and how to support their daughters.",
        src: "/images/causes/wings-of-hope/woh-impact-mothers-session.jpg",
        alt: "Mothers seated for a community session led by Wings of Hope facilitators",
      },
      {
        label: "Learning About Reusable Cloth Pads",
        date: "11 January 2026",
        body: "A facilitator demonstrating how reusable cloth pads can be used and cared for.",
        src: "/images/causes/wings-of-hope/woh-impact-pad-demo.jpg",
        alt: "Facilitator demonstrating a reusable cloth pad at a session",
      },
      {
        label: "Reusable Pad Distribution Drive",
        date: "3 September 2025",
        body: "Schoolgirls receive reusable pad kits to help manage menstruation with confidence and dignity.",
        src: "/images/causes/wings-of-hope/woh-how-pad-distribute.jpg" as string | null,
        alt: "Schoolgirls holding reusable pad kits at a Wings of Hope distribution drive",
      },
    ] as const,
  },
  instagram: {
    handle: "@wingsofhope.india",
    href: "https://www.instagram.com/wingsofhope.india/",
    body: "Follow every drive as it happens, in photos and reels.",
    cta: "Follow on Instagram",
  },
} as const;

export const WINGS_OF_HOPE_LEARN = {
  eyebrow: "",
  title: "Practical Menstrual Health Videos",
  body: "Watch simple educational videos created to help girls, parents and communities understand menstrual health and hygiene. These resources can also be shared with students, family members and friends.",
  videos: [
    {
      title: "How to Use a Reusable Cloth Pad",
      body: "Learn about sanitary pad donation campaigns and how to fold, wear, change and care for reusable cloth pads safely.",
      src: "/images/causes/wings-of-hope/woh-learn-cloth-pad.mp4",
      poster: "/images/causes/wings-of-hope/woh-learn-cloth-pad-poster.jpg",
    },
    {
      title: "Inside a School Pad Distribution Drive",
      body: "See how Wings of Hope conducts school visits and distributes free reusable sanitary pad kits to girls.",
      src: "/images/causes/wings-of-hope/woh-learn-washing.mp4",
      poster: "/images/causes/wings-of-hope/woh-learn-washing-poster.jpg",
    },
    {
      title: "Creating Awareness Through Mothers' Sessions",
      body: "Understand how mothers can support their daughters through menstrual health education, open conversations and guidance.",
      src: "/images/causes/wings-of-hope/woh-learn-talking.mp4",
      poster: "/images/causes/wings-of-hope/woh-learn-talking-poster.jpg",
    },
  ] as const,
} as const;

export const WINGS_OF_HOPE_FAQS = {
  eyebrow: "Questions About This Cause",
  title: "Frequently Asked Questions",
  body: "Clarity on where your gift goes, how the programme works, and how your circle can champion it.",
  note: {
    title: "Support the Sanitary Pad Donation Drive",
    body: "Still Unsure? Call or WhatsApp +91 98103 53603, or email hello@thegivingcircle.in",
    links: [
      { label: "+91 98103 53603", href: "tel:+919810353603" },
      {
        label: "hello@thegivingcircle.in",
        href: "mailto:hello@thegivingcircle.in",
      },
    ],
  },
  items: [
    {
      question:
        "How much does it cost to support one girl's menstrual hygiene for a year?",
      answer:
        "₹1,500 supports one girl for a full year through Wings of Hope. It covers reusable sanitary pads, menstrual health education and counselling to help her stay in school during her periods. You can support one girl or several, directly on the Wings of Hope campaign page on The Giving Circle.",
    },
    {
      question: "How does menstrual hygiene affect girls' education in India?",
      answer:
        "When girls lack sanitary products, private toilets or basic menstrual health information, many miss school during their periods, and repeated absences can push them to drop out. Wings of Hope addresses this with reusable pads, awareness workshops and counselling.",
    },
    {
      question:
        "How does Wings of Hope help girls stay in school during their periods?",
      answer:
        "Each girl in the programme receives reusable sanitary pads, practical guidance on menstrual hygiene, and counselling to help her manage her period with confidence. The team also works with parents, teachers and communities to reduce stigma around menstruation, so girls feel supported to attend school every day of the month.",
    },
    {
      question:
        "Why does Wings of Hope give reusable pads instead of disposable ones?",
      answer:
        "Reusable cloth pads last between 1 and 2 years with proper washing and drying, so one kit supports a girl far longer than a monthly supply of disposables. That cuts the recurring cost for families who often cannot afford pads every month, or who live where supplies are hard to find, and reduces sanitary waste in communities with limited disposal options.",
    },
    {
      question: "Who makes the reusable pads?",
      answer:
        "JWP trains local women to stitch the reusable pads, giving them a livelihood of their own. Each pad supports two women: the girl who uses it and the woman who made it.",
    },
    {
      question: "Can companies support Wings of Hope through CSR?",
      answer:
        "Yes. JWP holds a CSR-1 registration, so companies can support Wings of Hope as part of their CSR. Companies looking at a larger contribution can contact JWP to discuss it.",
    },
    {
      question: "Is my donation to Wings of Hope eligible for 80G tax benefits?",
      answer:
        "Yes. The Joint Women's Programme is registered under Section 80G, so donations to Wings of Hope qualify for a 50% tax deduction, within the limits set by the Income Tax Act. The deduction is available only to people filing under the old tax regime. The NGO issues the 80G receipt for the financial year in which you donate. Please provide your PAN when donating so the receipt can be issued.",
    },
    {
      question: "Is the Joint Women's Programme a genuine, registered NGO?",
      answer:
        "Yes. Joint Women's Programme has worked on women's and girls' welfare in India since 1977, and its work has been recognised by former President of India Shri Ram Nath Kovind. It is registered on NGO Darpan and holds valid 12A, 80G, FCRA and CSR-1 registrations. You can view its certificates at jwpindia.org/certificates. Wings of Hope is its menstrual hygiene and girls' education campaign.",
    },
    {
      question: "Where does my donation go?",
      answer:
        "Donations go directly to the Joint Women's Programme through the NGO's own payment gateway and into the NGO's own bank account. The Giving Circle does not receive, hold or process donation funds at any stage. Donations are used for the Wings of Hope programme: reusable pads, menstrual health workshops and counselling for girls.",
    },
    {
      question: "Can I donate monthly?",
      answer:
        "Yes. You can set up a monthly donation on the Wings of Hope page and support a girl through the year.",
    },
    {
      question: "Can I donate to Wings of Hope from outside India?",
      answer:
        "Yes, if you are an Indian citizen donating from an Indian bank account. Foreign contributions, including donations from foreign nationals or from non-Indian bank accounts, cannot be accepted through this campaign.",
    },
    {
      question: "Can I raise funds for Wings of Hope?",
      answer:
        "Yes. You can become a Cause Champion, a volunteer fundraiser for Wings of Hope. You pledge a number of girls you would like to support, and The Giving Circle creates and manages a fundraising page in your name for you to share with friends and family. There is no financial liability on you if you don't reach your pledge.",
    },
  ] as const,
} as const;

export const WINGS_OF_HOPE_CTA = {
  title: "Help Girls Stay in Class and Step Into a Brighter Future",
  body: "₹1500 gives one girl a year of pads and an awareness session. Donate for menstrual hygiene today.",
  primary: {
    label: "Be a Cause Champion",
    href: "/become-a-cause-champion/",
  },
  secondary: {
    label: "Donate to Wings of Hope",
    href: "#support",
  },
  layout: "center" as const,
} as const;

export const WINGS_OF_HOPE_EXPLORE = {
  eyebrow: "More Live Causes",
  title: "Become a Champion for a Meaningful Cause and Make a Lasting Difference",
  body: "Other verified campaigns your circle can champion next.",
  causes: [
    {
      id: "pehli-class",
      title: "PehliClass",
      meta: "Education · By JWP",
      photoLabel: "PehliClass photo",
    },
    {
      id: "pawsitive-protectors",
      title: "Pawsitive Protectors",
      meta: "Animal Welfare · By Animal Care",
      photoLabel: "Pawsitive Protectors photo",
    },
    {
      id: "community-forest-governance",
      title: "Guardians of the Green",
      meta: "Forest Rights · By ICFG",
      photoLabel: "Guardians of the Green photo",
    },
  ] as const,
} as const;
