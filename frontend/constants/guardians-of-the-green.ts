/** Guardians of the Green (community-forest-governance) cause detail copy. */

export const GUARDIANS_OF_THE_GREEN_HERO = {
  category: "Guardians of the Green · ICFG, Jharkhand",
  title: "Guardians of the Green: Tree Plantation NGO Campaign by ICFG",
  orgLine: "A campaign by",
  orgName: "Institute of Community Forest Governance (ICFG)",
  tagline: "Plant Native Trees with the Institute of Community Forest Governance",
  pitch:
    "Guardians of the Green is a tree-planting campaign by the Institute of Community Forest Governance (ICFG), supported by The Giving Circle. The drive brings together young Adivasi children in Jharkhand to plant native trees on community forest land and protect them for three years. With a ₹1,000 contribution, you can support planting and long-term care for one native tree.",
  vetting: null,
  chips: [] as const,
  primaryCta: {
    label: "Support the Tree Planting Drive",
    href: "#support",
  },
  secondaryCta: {
    label: "Become a Cause Champion",
    href: "/become-a-cause-champion/",
  },
  instagram: {
    handle: "@guardians.of.green",
    href: "https://www.instagram.com/guardians.of.green/",
    label: "Follow the campaign",
  },
  campaignLogo: {
    src: "/images/causes/guardians-of-the-green/gotg-logo-roundel.png" as string | null,
  },
  media: {
    src: "/images/causes/guardians-of-the-green/gotg-hero.jpg" as string | null,
    alt: "A young girl planting a native sapling on community forest land in Jharkhand",
    caption: "Photo: ICFG, Jharkhand",
  },
  stickyDonate: {
    label: "Support the Tree Planting Drive",
    href: "#support",
  },
  trustStrip: [
    {
      icon: "tax" as const,
      title: "80G tax benefit",
      href: "/docs/icfg/icfg-80g.pdf",
    },
    {
      icon: "csr" as const,
      title: "CSR-1",
      href: "/docs/icfg/icfg-csr1.pdf",
    },
    {
      icon: "fcra" as const,
      title: "FCRA",
      href: "/docs/icfg/icfg-fcra.pdf",
    },
    {
      icon: "verified" as const,
      title: "Verified by The Giving Circle",
      href: "#vetting",
    },
  ] as const,
} as const;

export const GUARDIANS_OF_THE_GREEN_ABOUT = {
  eyebrow: "How it works",
  title: "How does the Guardians of the Green programme work?",
  body: "Before a young tree becomes a healthy forest, it needs water, protection, and regular attention. Bal Akhra is an initiative of the ICFG that trains Adivasi children aged 14-17 through Guardians of the Green. Each village guardian plants 20 native saplings on the village's community forest land and cares for them for three years. Four important steps are involved in the program.",
  cards: [
    {
      imageSrc: "/images/causes/guardians-of-the-green/gotg-how-bal-akhra.jpg",
      imageAlt: "Young guardians holding certificates after Bal Akhra training in Jharkhand",
      title: "01. Educate young forest guardians",
      body: "Every year, young Adivasi participants attend three-day residential Bal Akhra training camps. They also learn about native trees, medicinal plants, forest mapping, nurseries, and forest management in communities.",
    },
    {
      imageSrc: "/images/causes/guardians-of-the-green/gotg-how-native-groves.jpg",
      imageAlt: "Community members planting native saplings on forest land",
      title: "02. Plant 20 native trees",
      body: "There are 20 native saplings planted by each guardian, suitable for the local environment. There are species such as Sal, Mahua, Jamun, Amla, and Kusum among these. In the community forest, those tree guards protect the young plants.",
    },
    {
      imageSrc: "/images/causes/guardians-of-the-green/gotg-how-three-years.jpg",
      imageAlt: "Young women tending saplings in a community forest grove",
      title: "03. Protect and Nurture the Saplings",
      body: "Young guardians and their village groups water, protect, and monitor the saplings, particularly during dry summers. If a sapling fails, it is replanted.",
    },
    {
      imageSrc: "/images/causes/guardians-of-the-green/gotg-impact-sal.jpg",
      imageAlt: "Young guardians measuring a sal tree in the forest",
      title: "04. Grow a community forest.",
      body: "A village forest is developed over three years by children gaining practical knowledge and becoming responsible for it. This programme aims to build native groves and prepare the next generation to be involved in the conservation of community forests.",
    },
  ] as const,
} as const;

export const GUARDIANS_OF_THE_GREEN_THEORY = {
  eyebrow: "The importance of forest protection",
  layout: "pillars" as const,
  titleLine1: "Why Does Jharkhand Need Community Forest Protection?",
  titleLine2: "",
  body: "For many Adivasi and forest-dwelling families in Jharkhand, the forest is part of everyday life. They depend on it for food, medicinal plants, and their livelihood. It is also closely tied to their traditions and way of life. But with forests shrinking and native plants disappearing, protecting these resources has become increasingly important. In community forest management, villagers can actively participate in caring for their forests. Community forest rights are also recognized by the Forest Rights Act, 2006, giving forest-dwelling communities the right to manage and protect their traditional forest resources. Forest rights are protected and understood with ICFG's help to these communities.",
  steps: [
    {
      label: "01",
      title: "Protecting native species",
      body: "Planting indigenous trees is one of the ways through which it is possible to restore local vegetation.",
      outcome: false,
    },
    {
      label: "02",
      title: "Traditional knowledge must be maintained",
      body: "Teaching children about medicinal plants, forest resources, and local wildlife helps them learn about nature and pass this knowledge on to future generations.",
      outcome: false,
    },
    {
      label: "03",
      title: "Cultivating a Sense of Local Responsibility",
      body: "Forests are protected by village groups and young guardians who depend on them for their livelihoods.",
      outcome: false,
    },
    {
      label: "04",
      title: "Supporting future livelihoods",
      body: "Healthy forests contribute to resources that forest-dependent communities use for their everyday needs.",
      outcome: false,
    },
  ] as const,
  footer:
    "Community forest conservation is not just about increasing the number of trees. It is about enabling the people who live alongside forests to protect and manage them.",
  proofTitle: "How we know it works",
  proofBody:
    "Geotagged sapling records and field checks are used by ICFG field coordinators to monitor the groves.",
} as const;

export const GUARDIANS_OF_THE_GREEN_APPROACH = {
  eyebrow: "Our Approach",
  layout: "beats" as const,
  titleLine1:
    "How do young guardians plant, care for, and protect the village forests?",
  titleLine2: "",
  body: "The most successful tree planting campaigns require people to understand why trees matter and how to care for them. Through ICFG's Bal Akhra initiative, children learn forest conservation skills alongside their communities' traditional knowledge.",
  steps: [
    {
      label: "01",
      title: "Mapping of forests",
      body: "Understanding the boundaries of the village forest, how the local vegetation grows, and how the community manages the land.",
      outcome: false,
    },
    {
      label: "02",
      title: "Knowledge of native plants",
      body: "Knowledge of indigenous tree species as well as medicinal plants and their uses in everyday life is essential.",
      outcome: false,
    },
    {
      label: "03",
      title: "Nursery and Seed Preparation",
      body: "You will learn about seed balls, nurseries, and the early stages of native plants.",
      outcome: false,
    },
    {
      label: "04",
      title: "Forest Rights Awareness",
      body: "A better understanding of how Gram Sabhas and community participation can protect forests.",
      outcome: false,
    },
    {
      label: "05",
      title: "Practical protection",
      body: "Monitoring the growth of young trees, planting saplings, using tree guards, and watering them.",
      outcome: false,
    },
  ] as const,
  footer:
    "As part of the agenda, environmental education is connected to real responsibility in the real world. A workshop is not simply something that children attend and then return home to do. After the trees are planted, they remain involved in maintaining and caring for them in the long term.",
} as const;

export const GUARDIANS_OF_THE_GREEN_HOW = {
  muted: true,
  eyebrow: "How This Cause Works",
  title: "Learn. Plant. Protect.",
  body: "Three things every Guardian of the Green does, with ICFG beside them.",
  cards: [
    {
      title: "Bal Akhra Training",
      body: "Three days at ICFG's residential centre in Budmu, every year for three years: forest mapping, nurseries, seed balls, medicinal plants and the Gram Sabha.",
      src: "/images/causes/guardians-of-the-green/gotg-how-bal-akhra.jpg" as string | null,
      alt: "Young guardians holding certificates after Bal Akhra training in Jharkhand",
    },
    {
      title: "Native Groves",
      body: "Each guardian plants 20 saplings of the trees that belong here, with tree guards, on their village's community forest land.",
      src: "/images/causes/guardians-of-the-green/gotg-how-native-groves.jpg" as string | null,
      alt: "Community members planting native saplings on forest land",
    },
    {
      title: "Three Years of Care",
      body: "The village Bal Akhra waters, fences and watches the grove, and any sapling that fails is replanted.",
      src: "/images/causes/guardians-of-the-green/gotg-how-three-years.jpg" as string | null,
      alt: "Young women tending saplings in a community forest grove",
    },
  ] as const,
} as const;

export const GUARDIANS_OF_THE_GREEN_VOICES = {
  eyebrow: "In Their Own Words",
  title: "Voices From This Cause",
  body: "Guardians, parents, elders and the ICFG team on the groves they are growing.",
  footer: "3 voices · more added as updates arrive",
  videoCtaLabel: "Watch the grove",
  items: [
    {
      role: "Guardian",
      roleTone: "student" as const,
      variant: "quote" as const,
      quote:
        "Today, on Environment Day, 5 June, I planted a lemon tree. Jai Johar, Jharkhand!",
      name: "Babli",
      detail: "Bal Akhra Secretary, Baniyadih, Chatra",
      photoSrc: "/images/causes/guardians-of-the-green/gotg-voice-babli.jpg" as string | null,
      photoAlt: "Babli planting a lemon sapling on Environment Day",
      videoHref: null as string | null,
    },
    {
      role: "Guardian",
      roleTone: "student" as const,
      variant: "quote" as const,
      quote:
        "Now I know every tree in my grove by name. My Jamun is taller than me!",
      name: "Aditya Birsa",
      detail: "Guardian",
      photoSrc: "/images/causes/guardians-of-the-green/gotg-voice-aditya.jpg" as string | null,
      photoAlt: "Aditya Birsa planting a jamun sapling",
      videoHref: null as string | null,
    },
    {
      role: "Guardian",
      roleTone: "student" as const,
      variant: "quote" as const,
      quote:
        "My grandmother planted Mahua for me. Now I am planting it for the children after me.",
      name: "Sunita Munda",
      detail: "Jharkhand",
      photoSrc: "/images/causes/guardians-of-the-green/gotg-voice-sunita.jpg" as string | null,
      photoAlt: "Sunita Munda planting a mahua sapling",
      videoHref: null as string | null,
    },
  ] as const,
} as const;

export const GUARDIANS_OF_THE_GREEN_SUPPORT = {
  heading: "Donate for Tree Plantation and Support Native Tree Planting",
  intro:
    "A tree planting donation can make a difference when it supports the entire process, from planting to long-term care.",
  eyebrow: "",
  impactSuffix:
    "plants one native tree in Jharkhand, and helps a young guardian care for it for three years.",
  amounts: [
    { amount: 1000, label: "1 tree" },
    { amount: 5000, label: "5 trees" },
    { amount: 20000, label: "1 guardian, 20 trees" },
  ] as const,
  donateHref:
    "https://give.icfgindia.org/donate/raise-guardians-of-th-ublrmceg?source=TGC",
  donateLabel: "Donate Now",
  benefits: [
    {
      icon: "sprout" as const,
      title: "A Native Sapling, Guarded",
      body: "Sal, mahua, jamun, amla or kusum, with fencing, on village forest land.",
    },
    {
      icon: "workshops" as const,
      title: "A Guardian's Training",
      body: "Its share of three yearly Bal Akhra residential camps and the learning centre.",
    },
    {
      icon: "shield" as const,
      title: "Three Years of Care",
      body: "Upkeep by the village Bal Akhra, replanting, and geotagged field checks.",
    },
  ] as const,
  notes: [
    {
      title: "The 80G benefit",
      body: "ICFG is registered under Section 80G, so your gift qualifies for a 50% deduction within Income Tax Act limits (old tax regime only). Enter your PAN so ICFG can issue the receipt.",
    },
    {
      title: "Where the money goes",
      body: "Goes straight to ICFG, through its own payment gateway and into its own bank account. The Giving Circle never holds it.",
    },
  ] as const,
  footer: "",
} as const;

export const GUARDIANS_OF_THE_GREEN_VETTING = {
  eyebrow: "Verified NGO",
  layout: "icons" as const,
  checksHeading: "What we verified.",
  title: "Verified By The Giving Circle",
  body: "The Giving Circle has independently vetted ICFG before listing Guardians of the Green. The verification includes checking registration and tax documents, visiting its office, meeting its leadership, and reviewing its fieldwork.",
  lastReviewed: "",
  checks: [
    {
      icon: "file" as const,
      title: "Registration and tax documents",
      body: "Checked, genuine and current, listed below with numbers you can verify",
    },
    {
      icon: "pin" as const,
      title: "Office visited by our team",
      body: "Simdega Bhawan, Kantatoli, Ranchi",
    },
    {
      icon: "users" as const,
      title: "Leadership interviewed",
      body: "The people who run the programme, in person",
    },
    {
      icon: "sprout" as const,
      title: "Field work seen",
      body: "We see the work on the ground wherever we can",
    },
    {
      icon: "megaphone" as const,
      title: "Written commitment to share updates",
      body: "Grove photos and progress, posted on this page",
    },
  ] as const,
  documents: [
    {
      badge: "80G",
      title: "80G approval",
      number: "AAATI5387A25PT02",
      note: "valid AY 2027-28 to 2031-32 · 50% tax deduction",
      href: "/docs/icfg/icfg-80g.pdf",
    },
    {
      badge: "12AB",
      title: "12AB registration",
      number: "AAATI5387A25PT01",
      note: "valid AY 2027-28 to 2036-37",
      href: "/docs/icfg/icfg-12ab.pdf",
    },
    {
      badge: "CSR-1",
      title: "CSR-1 registration",
      number: "CSR00031933",
      note: "can receive company CSR funds",
      href: "/docs/icfg/icfg-csr1.pdf",
    },
    {
      badge: "NGO Darpan",
      title: "NGO Darpan",
      number: "JH/2019/0229976",
      note: "NITI Aayog's national NGO registry",
      href: "/docs/icfg/icfg-ngo-darpan.pdf",
    },
    {
      badge: "FCRA",
      title: "FCRA registration",
      number: "337800243",
      note: "registered 12 Aug 2023, valid five years",
      href: "/docs/icfg/icfg-fcra.pdf",
    },
    {
      badge: "Reg.",
      title: "Trust registration",
      number: "1084/128/2008",
      note: "registered 21 Jan 2008, Ranchi, under the Indian Trusts Act",
      href: "/docs/icfg/icfg-trust-registration.pdf",
    },
    {
      badge: "PAN",
      title: "PAN",
      number: "AAATI5387A",
      note: "Income Tax Department",
      href: "/docs/icfg/icfg-pan.pdf",
    },
  ] as const,
  goodToKnow:
    "vetting is not a financial audit, and we don't examine the NGO's accounts. It confirms the organisation is real, legally compliant, and run by people we have met.",
} as const;

export const GUARDIANS_OF_THE_GREEN_PARTNER_ABOUT = {
  eyebrow: "Verified",
  title: "Verified Tree Plantation NGO: Meet ICFG",
  paragraphs: [
    "Established in 2006, the Institute of Community Forest Governance (ICFG) is a Jharkhand-based organization working with forest-dwelling communities on community forest rights, governance, conservation and sustainable livelihoods. ICFG works alongside village institutions, Gram Sabhas and community groups to strengthen local participation in forest protection.",
  ] as const,
  bulletsHeading: "The organization's work includes:",
  bullets: [
    "Educating and empowering communities about forest rights.",
    "Participating in community forest governance committees at the village level.",
    "Educating young people on the importance of protecting forest biodiversity and native species.",
    "Encouraging sustainable livelihoods through community initiatives.",
    "Promoting the participation of women and young people in forest conservation.",
  ] as const,
  imageSrc: "/images/causes/guardians-of-the-green/gotg-founder.jpg" as string | null,
  imageAlt:
    "Samar (Sanjay) Bosu Mullick, Founder of Institute of Community Forest Governance",
  imageSide: "right" as const,
  quoteBelowImage: true,
  quote: "Drink the milk of Mother Earth; don't suck her blood.",
  name: "Samar (Sanjay) Bosu Mullick",
  role: "Founder, Jharkhand Jangal Bachao Andolan and Institute of Community Forest Governance",
  social: [] as const,
  links: [
    {
      label: "Explore ICFG's Work",
      href: "https://icfgindia.org/",
    },
    {
      label: "View Verification Documents",
      href: "#vetting",
    },
  ] as const,
} as const;

export const GUARDIANS_OF_THE_GREEN_MOMENTS = {
  eyebrow: "",
  title: "Gift a Tree on a Birthday or Plant One in Memory of Someone",
  subtitle:
    "Looking for a meaningful alternative to a conventional birthday or anniversary gift? You can gift a tree on someone's birthday in India or plant a tree in memory of someone special through Guardians of the Green. Your contribution can be dedicated to a birthday, anniversary, or someone you would like to remember. This is a thoughtful way to honor someone while supporting communities working to protect their forests.",
} as const;

export const GUARDIANS_OF_THE_GREEN_IMPACT = {
  eyebrow: "Impact Stories",
  title: "Real impact: Forest Guardians Growing Native Groves",
  body: "The impact of a tree planting campaign should be measured beyond the number of saplings planted.",
  stats: [
    { value: "18,000+", label: "young people trained in Bal Akhras", confirm: false },
    { value: "2,000+", label: "village organisations", confirm: false },
    { value: "10,000+", label: "hectares", confirm: false },
    { value: "50,000+", label: "saplings planted", confirm: false },
  ] as const,
  afterStats: [
    "Guardians of the Green brings together tree planting, environmental education and community participation. Every young guardian learns to recognise native species and takes responsibility for caring for a grove in their village. ICFG's wider work also supports community forest governance and the participation of forest-dwelling communities in protecting their natural resources.",
    "Through this campaign, young people are encouraged to develop a lasting connection with their local forests. It is not just about planting trees, but also about helping communities to develop the knowledge and commitment they need to protect them.",
  ] as const,
  gallery: {
    layout: "equal" as const,
    featured: {
      label: "World Environment Day · Ranchi",
      date: "5 Jun 2026",
      src: "/images/causes/guardians-of-the-green/gotg-impact-wed.jpg" as string | null,
      alt: "Young people holding saplings at a World Environment Day planting in Ranchi",
      featured: true,
    },
    items: [
      {
        label: "With the sal",
        date: "18 Jul 2026",
        src: "/images/causes/guardians-of-the-green/gotg-impact-sal.jpg" as string | null,
        alt: "Young guardians measuring a sal tree in the forest",
      },
      {
        label: "Gram Sabha meeting",
        date: "12 Aug 2026",
        src: "/images/causes/guardians-of-the-green/gotg-impact-gram-sabha.jpg" as string | null,
        alt: "Women seated in a Gram Sabha meeting outdoors",
      },
      {
        label: "Celebration",
        date: "27 Sep 2026",
        src: "/images/causes/guardians-of-the-green/gotg-impact-celebration.jpg" as string | null,
        alt: "Community celebration with traditional drums",
      },
      {
        label: "Women's collective",
        date: "14 Nov 2026",
        src: "/images/causes/guardians-of-the-green/gotg-impact-women.jpg" as string | null,
        alt: "Women from a village collective holding harvested forest produce",
      },
    ] as const,
  },
  instagram: {
    handle: "@guardians.of.green",
    href: "https://www.instagram.com/guardians.of.green/",
    body: "For photos, updates, and progress, follow the campaign.",
    cta: "Follow on Instagram",
    logoSrc: "/images/causes/guardians-of-the-green/gotg-logo-roundel.png" as string | null,
  },
} as const;

/** Hidden on this campaign until real field videos are ready. */
export const GUARDIANS_OF_THE_GREEN_LEARN = {
  eyebrow: "Learn With Us",
  title: "Short Videos From The Field",
  body: "Free to watch, and to share with your circle.",
  videos: [] as const,
} as const;

export const GUARDIANS_OF_THE_GREEN_FAQS = {
  eyebrow: "Questions About This Cause",
  title: "Frequently Asked Questions",
  body: "Clarity on where your gift goes, how the programme works, and how your circle can champion it.",
  items: [
    {
      question: "How much does it cost to plant a tree in India?",
      answer:
        "Through Guardians of the Green, ₹1,000 plants one native tree. It covers the sapling, a tree guard, three years of care by a young guardian, and replanting if a sapling fails. You can plant one tree or a whole grove on the campaign page.",
    },
    {
      question: "Who are the young forest guardians?",
      answer:
        "They are Adivasi children from Jharkhand, trained by ICFG to raise and protect native trees. Each guardian looks after a grove of 20 native saplings over three years, learning the traditional forest knowledge of their own community along the way.",
    },
    {
      question: "What is a Bal Akhra?",
      answer:
        "A Bal Akhra is ICFG's three-day residential training for young guardians, held every year of the programme at its learning centre in Budmu, Jharkhand. Children learn about the forest's trees, medicinal plants and traditional knowledge, and take a pledge to protect the forest.",
    },
    {
      question: "Which native trees are planted?",
      answer:
        "Each grove is chosen from 27 indigenous species that suit the village's land, picked for fruit, medicine and livelihood. They include Mahua, Jamun, Amla, Bel, Kathal (jackfruit), Imli (tamarind), Kend, Piyar (chironji), Peepal and Bargad (banyan), trees that have fed, healed and sheltered Jharkhand's forest communities for generations.",
    },
    {
      question:
        "Is my donation to Guardians of the Green eligible for 80G tax benefits?",
      answer:
        "Yes. ICFG is registered under Section 80G, so donations to Guardians of the Green qualify for a 50% tax deduction, within the limits set by the Income Tax Act. The deduction is available only to people filing under the old tax regime. The NGO issues the 80G receipt for the financial year in which you donate. Please provide your PAN when donating so the receipt can be issued.",
    },
    {
      question: "Is ICFG a genuine, registered NGO?",
      answer:
        "Yes. The Institute of Community Forest Governance is a registered trust, rooted in Jharkhand since 2006. It is registered on NGO Darpan and holds valid 12AB, 80G, FCRA and CSR-1 registrations. Guardians of the Green is its campaign to raise native forests with young Adivasi guardians.",
    },
    {
      question: "Where does my donation go?",
      answer:
        "Donations go directly to ICFG through the NGO's own payment gateway and into the NGO's own bank account. The Giving Circle does not receive, hold or process donation funds at any stage. Donations are used for the Guardians of the Green programme: saplings, tree guards, guardian training and three years of care.",
    },
    {
      question: "Can I donate to Guardians of the Green from outside India?",
      answer:
        "Yes, if you are an Indian citizen donating from an Indian bank account. Foreign contributions, including donations from foreign nationals or from non-Indian bank accounts, cannot be accepted through this campaign.",
    },
    {
      question: "Can I raise funds for Guardians of the Green?",
      answer:
        "Yes. You can become a Cause Champion, a volunteer fundraiser for Guardians of the Green. You pledge a number of trees you would like to plant, and The Giving Circle creates and manages a fundraising page in your name for you to share with friends and family. There is no financial liability on you if you don't reach your pledge.",
    },
    {
      question: "Why do so many tree-planting drives fail?",
      answer:
        "Planting is the easy part. Most saplings are lost in their first few years to drought, grazing or neglect, because no one is there to look after them. In Guardians of the Green, every tree has a young guardian who waters, protects and replants it for three years.",
    },
    {
      question: "Can I plant a tree in someone's name as a gift?",
      answer:
        "Yes. You can plant a native tree for a birthday, an anniversary, a festival or in memory of someone, and dedicate it in their name. A young guardian in Jharkhand will raise and care for it for three years, so it is a gift that keeps growing long after the day itself.",
    },
  ] as const,
} as const;

export const GUARDIANS_OF_THE_GREEN_CTA = {
  title: "Don't Just Plant a Tree. Inspire Others to Plant a Forest.",
  body: "Become a Cause Champion and invite your friends, family, and colleagues to support Guardians of the Green. Create your own fundraising effort, share why this cause matters to you, and bring more people into the movement.",
  primary: {
    label: "Become a Cause Champion",
    href: "/become-a-cause-champion/",
  },
  secondary: {
    label: "Become a Volunteer",
    href: "/volunteer/",
  },
  layout: "center" as const,
} as const;

export const GUARDIANS_OF_THE_GREEN_EXPLORE = {
  eyebrow: "More Live Causes",
  title: "Find an Alternative Cause to Support or Raise Funds for a Better Tomorrow",
  body: "Other verified campaigns your circle can champion next.",
  causes: [
    {
      id: "wings-of-hope",
      title: "Wings of Hope",
      meta: "Education & Health · By JWP",
      photoLabel: "Wings of Hope photo",
    },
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
  ] as const,
} as const;
