/** Pehli Class cause detail — hero on the shared template. */

export const PEHLI_CLASS_HERO = {
  category: "Education · Out-of-School Children",
  title: "Support a Child\nEducation in India\nWith PehliClass",
  orgLine: "A campaign by",
  orgName: "Joint Women's Programme (JWP)",
  tagline: "A first day of school is every child's right.",
  pitch:
    "PehliClass, an initiative by Joint Women's Programme, helps out-of-school children in Noida get admission into regular schools. A monthly donation of ₹1,600 covers bridge classes at the Mera Sahara centre, school documents and admission support. In 2025-26, the initiative enrolled 147 children in school. Your donation also comes with 80G tax benefits.",
  vetting: null,
  chips: [] as const,
  primaryCta: {
    label: "Put a child back in school.",
    href: "#support",
  },
  secondaryCta: {
    label: "Become a Cause Champion",
    href: "/become-a-cause-champion/",
  },
  instagram: {
    handle: "@pehliclass",
    href: "https://www.instagram.com/pehliclass/",
    label: "Follow the campaign",
  },
  campaignLogo: {
    src: "/images/causes/pehli-class/pehli-logo-roundel.png" as string | null,
  },
  media: {
    src: "/images/causes/pehli-class/pehli-hero.jpg" as string | null,
    alt: "Children at Mera Sahara Centre in Noida holding their Ganesha drawings",
    caption: "Photo: Mera Sahara Centre, Noida",
  },
  stickyDonate: {
    label: "Put a child back in school.",
    href: "#support",
  },
  trustStrip: [
    {
      icon: "tax",
      title: "80G approved",
      href: "/docs/jwp/jwp-80g.pdf",
    },
    {
      icon: "file",
      title: "12AB",
      href: "/docs/jwp/jwp-12ab.pdf",
    },
    {
      icon: "csr",
      title: "CSR-1",
      href: "/docs/jwp/jwp-csr1.pdf",
    },
    {
      icon: "fcra",
      title: "FCRA",
      href: "/docs/jwp/jwp-fcra.pdf",
    },
    {
      icon: "darpan",
      title: "NGO Darpan",
      href: "/docs/jwp/jwp-ngo-darpan.pdf",
    },
    { icon: "secure", title: "Secure payment" },
  ] as const,
} as const;

export const PEHLI_CLASS_ADDON = {
  title: "Why Many Children in Noida Are Still Out of School",
  body: "Every child deserves the chance to go to school, learn and grow in a safe environment. As a child education NGO in Noida, we work to make this possible for children who have limited access to education. Going to school also helps protect children from risks such as child labour, early marriage and abuse. However, for many children from low-income families in Noida, getting into a school is not always easy. Missing documents, financial problems and admission requirements can keep them away from the classroom.",
  left: {
    src: null as string | null,
    alt: "Children kept out of school by missing documents and admission barriers",
    caption: "The problem",
  },
  right: {
    src: null as string | null,
    alt: "Children supported into school through PehliClass bridge classes and admission help",
    caption: "The solution",
  },
} as const;

export const PEHLI_CLASS_ABOUT = {
  eyebrow: "",
  title: "Why Should You Sponsor A Child?",
  body: "Your contribution empowers underprivileged children to overcome these barriers. Through PehliClass by Joint Women's Programme (JWP), you can support school readiness, admission assistance and access to formal education.",
  cards: [
    {
      imageSrc: "/images/causes/pehli-class/pehli-how-papers.jpg",
      imageAlt: "A school admission letter handed over at the Mera Sahara centre",
      imageCaption: "No Documents, No Admission",
      title: "No Documents, No Admission.",
      body: "Many children want to go to school, but getting admission is not always easy. Missing birth certificates, transfer records, or other required documents can make school admission difficult. Families need guidance and practical support to navigate the admission process.",
    },
    {
      imageSrc: "/images/causes/pehli-class/pehli-how-bridge.jpg",
      imageAlt: "A teacher with children working in their notebooks on the floor of the Mera Sahara centre",
      imageCaption: "Left Behind in the Classroom",
      title: "Left Behind in the Classroom",
      body: "For children whose parents have never been to school, homework can be hard to manage at home. There may be nobody at home to explain a difficult sum, help with homework or practise reading. Without additional learning support, keeping up with classroom lessons can become difficult.",
    },
    {
      imageSrc: "/images/causes/pehli-class/pehli-impact-uniform.jpg",
      imageAlt: "A child in a green school uniform, from behind",
      imageCaption: "You're Too Old to Start",
      title: "You're Too Old to Start",
      body: "A child who is 12 years old and has never been to school may find it difficult to get admission at the right grade. But that doesn't mean it's too late to start learning. Bridge classes give children time to build basic skills and prepare for regular school at a pace they can manage.",
    },
    {
      imageSrc: "/images/causes/pehli-class/pehli-how-families.jpg",
      imageAlt: "Parents and children gathered at the Mera Sahara centre",
      imageCaption: "Girls Are Often the First to Drop Out",
      title: "Girls Are Often the First to Drop Out",
      body: "When household expenses rise, or a low family income pays for a younger brother's school fees, girls often must leave school. Access to education gives them a chance to continue learning instead of having their schooling cut short.",
    },
  ] as const,
} as const;

export const PEHLI_CLASS_THEORY = {
  eyebrow: "",
  layout: "beats",
  titleLine1: "Close the Gap.",
  titleLine2: "Open the Gate.",
  body: "A child who is behind, and has no papers, stays outside. Fix both within a year, and the gate opens.",
  steps: [
    {
      label: "When We Find",
      title: "Children the System Missed",
      body: "Never enrolled, dropped out, or turned away. Like 30 children from Lohar families in roadside shelters, who had never been to school.",
      outcome: false,
    },
    {
      label: "And Bridge",
      title: "The Learning Gap",
      body: "Up to one year of classes at the Mera Sahara centre, following the state curriculum.",
      outcome: false,
    },
    {
      label: "And Secure",
      title: "Every Missing Paper",
      body: "Birth certificate, Aadhaar, transfer certificate, PEN: whatever the school asks for.",
      outcome: false,
    },
    {
      label: "Then They Walk Into",
      title: "Their PehliClass, On Time",
      body: "A government or private school. For older girls, open schooling through NIOS and IGNOU.",
      outcome: true,
    },
  ] as const,
  footer:
    "How we know it's working: admissions we can count. 147 children in 2025-26, and more than 15 into private schools under RTE so far in 2026-27.",
} as const;

export const PEHLI_CLASS_HOW = {
  muted: true,
  eyebrow: "How This Cause Works",
  title: "Bridge. Prepare. Admit.",
  body: "Three things the Mera Sahara centre does for every child, in one year at most.",
  cards: [
    {
      title: "Bridge Classes",
      body: "Classes that follow the state curriculum, so a child who started late, or never started, is ready for a mainstream school.",
      src: "/images/causes/pehli-class/pehli-how-bridge.jpg" as string | null,
      alt: "A teacher with children working in their notebooks on the floor of the Mera Sahara centre",
    },
    {
      title: "Papers and Admission",
      body: "JWP's team helps families get the documents schools ask for, then sees each child through admission, including RTE seats in private schools.",
      src: "/images/causes/pehli-class/pehli-how-papers.jpg" as string | null,
      alt: "A school admission letter handed over at the Mera Sahara centre",
    },
    {
      title: "Families Beside Them",
      body: "Parent meetings and school-readiness work, so a child who gets into school stays in school.",
      src: "/images/causes/pehli-class/pehli-how-families.jpg" as string | null,
      alt: "Parents and children gathered at the Mera Sahara centre",
    },
  ] as const,
} as const;

export const PEHLI_CLASS_VOICES = {
  eyebrow: "In Their Own Words",
  title: "Voices From This Cause",
  body: "Students who grew up at the Mera Sahara centre, some of them now teaching there.",
  footer: "More voices added as children move into school",
  items: [
    {
      role: "Former Student",
      roleTone: "student" as const,
      variant: "quote" as const,
      quote:
        "Teachers here saw me through school, and now they're encouraging me to graduate.",
      name: "Pritima",
      detail: "Student turned teacher, Mera Sahara Centre",
      photoSrc: "/images/causes/pehli-class/pehli-voice-pritima.jpg" as string | null,
      photoAlt: "Pritima, former student at Mera Sahara Centre",
      videoHref: null as string | null,
    },
    {
      role: "Teacher",
      roleTone: "teacher" as const,
      variant: "quote" as const,
      quote:
        "I started as a student here. Seven years later, I teach at Mera Sahara in Nithari.",
      name: "Shivani",
      detail: "Crèche teacher, Mera Sahara Centre",
      photoSrc: "/images/causes/pehli-class/pehli-voice-shivani.jpg" as string | null,
      photoAlt: "Shivani, crèche teacher at Mera Sahara Centre",
      videoHref: null as string | null,
    },
    {
      role: "Former Student",
      roleTone: "student" as const,
      variant: "quote" as const,
      quote:
        "JWP is my second home — from class 1 to 5, then tailoring, and now computers.",
      name: "Moni",
      detail: "Former student, Mera Sahara Centre",
      photoSrc: "/images/causes/pehli-class/pehli-voice-moni.jpg" as string | null,
      photoAlt: "Moni, former student at Mera Sahara Centre",
      videoHref: null as string | null,
    },
  ],
} as const;

export const PEHLI_CLASS_SUPPORT = {
  title: "Sponsor a Child's Education with PehliClass",
  eyebrow: "",
  impactSuffix:
    "keeps one child in bridge classes for three months, on the way to their first real classroom.",
  /** Audit: ₹1,600 / month, ₹19,000 / year; chips at 3 / 6 / 12 months. */
  amounts: [
    { amount: 4800, label: "3 months" },
    { amount: 9600, label: "6 months" },
    { amount: 19000, label: "a full year" },
  ] as const,
  donateHref:
    "https://give.jwpindia.org/donate/supporting-children-s-5o6mxnd7?source=TGC",
  benefits: [
    {
      icon: "book" as const,
      title: "Bridge Classes",
      body: "Up to a year of catching up at the Mera Sahara centre, at the child's own pace.",
    },
    {
      icon: "file" as const,
      title: "Papers That Open the Gate",
      body: "Help getting a birth certificate, Aadhaar, transfer certificate or PEN.",
    },
    {
      icon: "workshops" as const,
      title: "A Seat in a Real School",
      body: "Admission to a government or private school, and support to stay there.",
    },
  ] as const,
  footer:
    "Every contribution goes directly to Joint Women's Programme, through its own payment gateway and into its own bank account. JWP sends your 80G receipt.",
} as const;

export const PEHLI_CLASS_PARTNER_ABOUT = {
  title: "About Joint Women's Programme",
  eyebrow: "",
  paragraphs: [
    "Founded in 1977 by Dr. Jyotsna Chatterji, former Professor at Calcutta University and Founder and Director of Joint Women's Programme (JWP). JWP works so every woman and child can thrive, regardless of class, caste, customs, religion, and gender.",
    "PehliClass is JWP's campaign to bring out-of-school children in Noida into a real classroom. At the Mera Sahara centre, children who never started school, or fell out of it, catch up, get their papers in order, and walk into school.",
  ] as const,
  imageSrc: "/images/volunteer/jyotsna-chatterji-jwp.jpg" as string | null,
  imageAlt: "Dr. Jyotsna Chatterji, Founder and Director of Joint Women's Programme",
  imageCaption: "Dr. Jyotsna Chatterji · Founder & Director, JWP",
} as const;

export const PEHLI_CLASS_VETTING = {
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
      body: "The people who run the programme, in person.",
    },
    {
      icon: "pin" as const,
      title: "Office visited by our team",
      body: "D-45, Press Enclave, Saket, New Delhi.",
    },
    {
      icon: "sprout" as const,
      title: "Field work seen",
      body: "We see the work on the ground wherever we can.",
    },
    {
      icon: "megaphone" as const,
      title: "Written commitment to share updates",
      body: "Admissions and classroom photos, posted on this page.",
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

export const PEHLI_CLASS_MOMENTS = {
  eyebrow: "",
  title: "Turn Special Moments Into Lasting Change",
  subtitle:
    "Celebrate a milestone, honour a memory, or mark a special day by making a difference that lasts.",
} as const;

export const PEHLI_CLASS_IMPACT = {
  founder: {
    eyebrow: "Meet the Founder",
    initials: "JC",
    portraitLabel: "Portrait from JWP",
    quote:
      "Our journey began with a clear objective: to create a society where every woman and child can thrive, regardless of class, caste, customs, religion, and gender.",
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
  eyebrow: "Impact So Far",
  title: "Real Classrooms. Real First Days.",
  body: "Updates from the Mera Sahara centre, shared with every circle.",
  stats: [
    { value: "147", label: "school admissions in 2025-26", confirm: false },
    {
      value: "15+",
      label: "into private schools under RTE in 2026-27",
      confirm: false,
    },
    { value: "228", label: "children enrolled at the centre", confirm: false },
    { value: "58", label: "supporters here", confirm: false },
  ] as const,
  gallery: {
    layout: "equal" as const,
    featured: {
      label: "Circle time · Mera Sahara Centre",
      body: "Teacher and children in a circle on the floor at Mera Sahara Centre.",
      src: "/images/causes/pehli-class/pehli-impact-circle-time.png" as string | null,
      alt: "Teacher and children in a circle on the floor at Mera Sahara Centre",
      featured: true,
    },
    items: [
      {
        label: "“Be literate, stay strong”",
        body: "A child in a green school uniform, from behind.",
        src: "/images/causes/pehli-class/pehli-impact-uniform.jpg" as string | null,
        alt: "A child in a green school uniform, from behind",
      },
      {
        label: "Admission day",
        body: "Parents holding an admission letter at the Mera Sahara Project.",
        src: "/images/causes/pehli-class/pehli-impact-admission.png" as string | null,
        alt: "Parents holding an admission letter at the Mera Sahara Project",
      },
      {
        label: "Speaking up",
        body: "Children holding handwritten signs during a values session.",
        src: "/images/causes/pehli-class/pehli-impact-speaking-up.png" as string | null,
        alt: "Children holding handwritten signs during a values session",
      },
      {
        label: "Pre-primary class",
        body: "Teacher and young children seated on a mat in pre-primary class.",
        src: "/images/causes/pehli-class/pehli-impact-pre-primary.png" as string | null,
        alt: "Teacher and young children seated on a mat in pre-primary class",
      },
    ] as const,
  },
  instagram: {
    handle: "@pehliclass",
    href: "https://www.instagram.com/pehliclass/",
    body: "Follow every first day of school, in photos and reels.",
    cta: "Follow on Instagram",
    logoSrc: "/images/causes/pehli-class/pehli-logo-roundel.png" as string | null,
  },
} as const;

export const PEHLI_CLASS_FAQS = {
  eyebrow: "Questions About This Cause",
  title: "Frequently Asked Questions",
  body: "Clarity on where your gift goes, how the programme works, and how your circle can champion it.",
  note: {
    title: "Sponsor a child's education",
    body: "Still unsure? Call or WhatsApp +91 98103 53603, or email hello@thegivingcircle.in",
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
      question: "How can I sponsor a child's education in India?",
      answer:
        "You can sponsor a child through PehliClass, an education campaign by Joint Women's Programme (JWP), listed on The Giving Circle. PehliClass brings out-of-school children in Noida into formal school: children who dropped out, and children who have never sat in a classroom. ₹1,600 a month, or ₹19,000 a year, supports one child.",
    },
    {
      question: "How much does it cost to sponsor a child's education for a year?",
      answer:
        "₹19,000 supports one child for a full year through PehliClass, or ₹1,600 a month. It covers the child's classes, learning materials and support with school enrolment. You can support one child or several, directly on the PehliClass campaign page on The Giving Circle.",
    },
    {
      question: "Can a child get school admission without a birth certificate?",
      answer:
        "Under the Right to Education Act, no child can be denied admission to school for lack of proof of age. In practice, many families are still turned away because they don't have a birth certificate, Aadhaar or a transfer certificate. PehliClass helps families through this paperwork so the child can enrol.",
    },
    {
      question: "What is the RTE Act and the 25% quota in private schools?",
      answer:
        "The Right of Children to Free and Compulsory Education Act, 2009 guarantees free education to every child aged 6 to 14. It also reserves 25% of seats in private schools for children from economically weaker sections. PehliClass helped 15+ children secure RTE seats for the 2026-27 school year.",
    },
    {
      question: "How many children has PehliClass helped?",
      answer:
        "In 2025-26, PehliClass helped 147 children get admission into formal school.",
    },
    {
      question: "Is my donation to PehliClass eligible for 80G tax benefits?",
      answer:
        "Yes. The Joint Women's Programme is registered under Section 80G, so donations to PehliClass qualify for a 50% tax deduction, within the limits set by the Income Tax Act. The deduction is available only to people filing under the old tax regime. The NGO issues the 80G receipt for the financial year in which you donate. Please provide your PAN when donating so the receipt can be issued.",
    },
    {
      question: "Is the Joint Women's Programme a genuine, registered NGO?",
      answer:
        "Yes. Joint Women's Programme has worked on women's and children's welfare in India since 1977. It is registered on NGO Darpan and holds valid 12A, 80G, FCRA and CSR-1 registrations. PehliClass is its campaign to bring out-of-school children into formal education.",
    },
    {
      question: "Where does my donation go?",
      answer:
        "Donations go directly to the Joint Women's Programme through the NGO's own payment gateway and into the NGO's own bank account. The Giving Circle does not receive, hold or process donation funds at any stage. Donations are used for the PehliClass programme.",
    },
    {
      question: "Can I donate to PehliClass from outside India?",
      answer:
        "Yes, if you are an Indian citizen donating from an Indian bank account. Foreign contributions, including donations from foreign nationals or from non-Indian bank accounts, cannot be accepted through this campaign.",
    },
    {
      question: "Can I raise funds for PehliClass?",
      answer:
        "Yes. You can become a Cause Champion, a volunteer fundraiser for PehliClass. You pledge a number of children you would like to support, and The Giving Circle creates and manages a fundraising page in your name for you to share with friends and family. There is no financial liability on you if you don't reach your pledge.",
    },
  ] as const,
} as const;

/** Hidden until real field videos are ready. */
export const PEHLI_CLASS_LEARN = {
  eyebrow: "Learn With Us",
  title: "Short Videos From The Field",
  body: "Free to watch, and to share with your circle.",
  videos: [] as const,
} as const;

export const PEHLI_CLASS_EXPLORE = {
  eyebrow: "More Live Causes",
  title: "Become a Champion for a Meaningful Cause and Make a Lasting Difference",
  body: "Other verified campaigns your circle can champion next.",
  causes: [
    {
      id: "wings-of-hope",
      title: "Wings of Hope",
      meta: "Girl menstrual hygiene & health education · By JWP",
      photoLabel: "Wings of Hope photo",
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

export const PEHLI_CLASS_CTA = {
  title: "Ready to Lead Your Circle?",
  body: "Become a Cause Champion for PehliClass, bring your circle together, and help one more child reach their first day of school.",
  primary: {
    label: "Be a Cause Champion",
    href: "/become-a-cause-champion/",
  },
  secondary: {
    label: "Donate Instead",
    href: "#support",
  },
} as const;
