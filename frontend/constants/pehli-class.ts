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
  chips: [
    "₹4,800 for three months",
    "₹9,600 for six",
    "₹19,000 for a full year",
  ] as const,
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
    src: "/images/causes/pehli-class/pehli-addon-problem.jpg" as string | null,
    alt: "A barefoot boy sitting on the roadside beside a tea vendor's bag instead of being in school",
    caption: "The problem",
  },
  right: {
    src: "/images/causes/pehli-class/pehli-addon-solution.jpg" as string | null,
    alt: "A girl in a green JWP Mera Sahara uniform at the centre, on her way into school",
    caption: "The solution",
  },
} as const;

export const PEHLI_CLASS_ABOUT = {
  eyebrow: "",
  title: "Why Should You Sponsor A Child?",
  body: "Empowering underprivileged children starts with removing these four things, one child at a time. Teaching only works once a child is through the door.",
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
  titleLine1: "How PehliClass Helps Children Get Into School",
  titleLine2: "",
  body: "Through PehliClass, Joint Women's Programme (JWP) works with out-of-school and underprivileged children, helping them bridge learning gaps, prepare for school admission and enter formal education. The programme focuses on giving educational support to those who missed their early years of schooling, providing a supported path back to the classroom.",
  steps: [
    {
      label: "01",
      title: "Find Children Who Are Out of School",
      body: "JWP identifies children who have never attended school or have dropped out due to financial difficulties, family circumstances or lack of admission support.",
      outcome: false,
    },
    {
      label: "02",
      title: "Bridge Classes",
      body: "Children join bridge classes where they learn according to their current level. They get time to work on basic reading, writing and maths so they can follow regular school lessons when they join.",
      outcome: false,
    },
    {
      label: "03",
      title: "School Admission and Missing Documents",
      body: "JWP helps parents arrange the documents needed for school admission and understand the admission process. The team also helps them find a suitable government or private school for their child.",
      outcome: false,
    },
    {
      label: "04",
      title: "Their PehliClass, On Time",
      body: "Once children are ready, JWP supports them with admission to a regular school. This gives them a chance to continue their studies, attend classes with other children and move ahead with their education.",
      outcome: false,
    },
  ] as const,
  footer: "",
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
  eyebrow: "",
  title: "Success Stories: The Impact of India's Leading Educational NGO",
  body: "When you sponsor a child's education, you are not just paying for one school year. You are paying for what comes after. Some of the people who grew up at Mera Sahara now teach there",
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
  heading: "Make an 80G Donation for Child Education in India",
  intro:
    "As one of the most trusted NGOs working for poor children's education in India, Pehli Class is committed to providing help to stay in school. Every time you sponsor a child's education, you give children a chance at a brighter future. Donate Money for Child Education today.",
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
  donateLabel: "Donate for education",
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
  notes: [
    {
      title: "How does the 80G donation work?",
      body: "JWP is registered under Section 80G. Your donation to this NGO qualifies for a 50% tax deduction. This is subject to limits under the Income Tax Act. It applies only if you file under the old tax regime. Enter your PAN when you donate, and JWP issues the 80G receipt for that financial year.",
    },
    {
      title: "Where the money goes",
      body: "Directly to JWP, through its own payment gateway and into its own bank account. The Giving Circle never receives or holds it.",
    },
  ] as const,
  footer: "",
} as const;

export const PEHLI_CLASS_PARTNER_ABOUT = {
  title: "About Joint Women's Programme: Best NGO for Education",
  eyebrow: "",
  paragraphs: [
    "JWP has worked for women's and children's welfare in India since 1977. It was founded by Jyotsna Chatterji, a former professor at Calcutta University. Its aim is to build a society where every woman and child can thrive. This is true regardless of class, caste, religion, or gender.",
  ] as const,
  imageSrc: "/images/volunteer/jyotsna-chatterji-jwp.jpg" as string | null,
  imageAlt: "Jyotsna Chatterji, Founder Director of Joint Women's Programme",
  imageCaption: "Jyotsna Chatterji · Founder & Director, JWP",
  imageSide: "left" as const,
  quote:
    "Our journey began with a clear objective: to create a society where every woman and child can thrive, regardless of class, caste, customs, religion, and gender.",
  name: "Jyotsna Chatterji",
  role: "Founder and Director, Joint Women's Programme · Former Professor, Calcutta University",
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
} as const;

export const PEHLI_CLASS_VETTING = {
  eyebrow: "Verified Partner",
  title:
    "What makes JWP stand out as the best NGO for education & child welfare?",
  body: "JWP's team supports families facing challenges such as lack of documents, family difficulties and seasonal migration, helping children continue their education\nand build a better future.",
  lastReviewed: "",
  layout: "icons",
  checksHeading: "What we verified.",
  checks: [
    {
      icon: "file" as const,
      title: "Registration and tax documents",
      body: "Checked against the originals",
    },
    {
      icon: "pin" as const,
      title: "The JWP office",
      body: "Visited by our team (D-45, Press Enclave, Saket, New Delhi)",
    },
    {
      icon: "users" as const,
      title: "The leadership",
      body: "Interviewed in person",
    },
    {
      icon: "sprout" as const,
      title: "Field work",
      body: "Seen on the ground where possible",
    },
    {
      icon: "megaphone" as const,
      title: "A written commitment",
      body: "To post admissions and classroom photos on this page",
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
  goodToKnowTitle: "Why is JWP the Top NGO for Education?",
  goodToKnow:
    "The Joint Women's Programme (JWP) has been working to protect the rights of women and children for nearly five decades. JWP believes that every child deserves education and every woman deserves equal opportunities and support.",
  certificatesHref: "https://jwpindia.org/certificates/",
  certificatesLabel: "View All Certificates",
} as const;

export const PEHLI_CLASS_MOMENTS = {
  eyebrow: "",
  title: "Turn Special Moments Into Lasting Change",
  subtitle:
    "Celebrate a milestone, honour a memory, or mark a special day by making a difference that lasts.",
} as const;

export const PEHLI_CLASS_IMPACT = {
  eyebrow: "",
  title: "How Did JWP Ngo Impact Children's Education In India?",
  body: "Behind every number is a parent holding an admission letter.",
  stats: [
    { value: "147", label: "school admissions in 2025-26", confirm: false },
    {
      value: "15+",
      label: "into private schools under RTE in\n2026-27",
      confirm: false,
    },
    { value: "228", label: "children enrolled at the centre", confirm: false },
    { value: "58", label: "supporters here", confirm: false },
  ] as const,
  afterStats: [
    "A donation for a poor child's education often feels abstract. A line item. Here the result is countable: a name on an admission list, a parent holding an admission letter, a child in a school uniform on the first morning.",
    "The Lohar children are one example. Thirty of them lived in roadside shelters and had never been inside a classroom. PehliClass is built for exactly that situation.",
    "We post admission-day photos and classroom pictures on this page, and on Instagram at @pehliclass.",
  ] as const,
  gallery: {
    layout: "equal" as const,
    featured: {
      label: "Circle time · Mera Sahara Centre",
      date: "12 March 2025",
      body: "Teacher and children in a circle on the floor at Mera Sahara Centre.",
      src: "/images/causes/pehli-class/pehli-impact-circle-time.png" as string | null,
      alt: "Teacher and children in a circle on the floor at Mera Sahara Centre",
      featured: true,
    },
    items: [
      {
        label: "“Be literate, stay strong”",
        date: "4 June 2025",
        body: "A child in a green school uniform, from behind.",
        src: "/images/causes/pehli-class/pehli-impact-uniform.jpg" as string | null,
        alt: "A child in a green school uniform, from behind",
      },
      {
        label: "Admission day",
        date: "21 August 2025",
        body: "Parents holding an admission letter at the Mera Sahara Project.",
        src: "/images/causes/pehli-class/pehli-impact-admission.png" as string | null,
        alt: "Parents holding an admission letter at the Mera Sahara Project",
      },
      {
        label: "Speaking up",
        date: "9 October 2025",
        body: "Children holding handwritten signs during a values session.",
        src: "/images/causes/pehli-class/pehli-impact-speaking-up.png" as string | null,
        alt: "Children holding handwritten signs during a values session",
      },
      {
        label: "Pre-primary class",
        date: "17 January 2026",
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
      question: "What do we mean by out-of-school children?",
      answer:
        "Out-of-school children are those who do not enroll in school or who drop out before they complete their education. Financial struggles, family duties, limited access to schools, and social barriers are common reasons children miss education.",
    },
    {
      question: "Is the Joint Women's Programme a genuine, registered NGO?",
      answer:
        "Yes. Joint Women's Programme has worked on women's and children's welfare in India since 1977. It is registered on NGO Darpan and holds valid 12A, 80G, FCRA and CSR-1 registrations. PehliClass is its campaign to bring out-of-school children into formal education.",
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
  title: "Other social causes you would like to support to drive positive change",
  body: "",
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
  title: "Somewhere in Noida, a child is still waiting for\nher first day.",
  body: "Be the reason it comes. Raise Funds for a child's education from ₹1,600 a month: papers, catch-up classes and a school seat. 80G receipt included.",
  layout: "stack" as const,
  primary: {
    label: "Make Bright Future of Poor Children",
    href: "https://give.jwpindia.org/donate/supporting-children-s-5o6mxnd7?source=TGC",
  },
} as const;
