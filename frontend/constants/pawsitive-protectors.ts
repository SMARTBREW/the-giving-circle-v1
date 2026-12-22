/** Pawsitive Protectors cause detail — hero + campaign chrome on the shared template. */

export const PAWSITIVE_PROTECTORS_HERO = {
  category: "Pawsitive Protectors · A campaign by Animal Care",
  title: "Support Street Animal Welfare NGO Through Pawsitive Protectors",
  orgLine: "A campaign by",
  orgName: "Animal Care",
  tagline: "Vaccinated, dewormed, and safe after dark",
  pitch:
    "Pawsitive Protectors is a street animal welfare campaign that unites with local feeders to protect street dogs. The team provides rabies vaccinations, deworming treatments, and reflective collars to help dogs remain visible & safe at night.",
  vetting: null,
  chips: [] as const,
  primaryCta: {
    label: "Protect One Street Dog for ₹1000",
    href: "#support",
  },
  secondaryCta: {
    label: "Become a Cause Champion",
    href: "/become-a-cause-champion/",
  },
  instagram: {
    handle: "@pawsitiveprotectors",
    href: "https://www.instagram.com/pawsitiveprotectors/",
    label: "Follow the campaign",
  },
  campaignLogo: {
    src: "/images/causes/pawsitive-protectors/pawsitive-logo-roundel.png" as string | null,
  },
  media: {
    src: "/images/causes/pawsitive-protectors/pawsitive-hero.jpg" as string | null,
    alt: "A street dog resting outdoors, cared for through Animal Care’s Pawsitive Protectors work",
    caption: "Photo: Animal Care",
  },
  stickyDonate: {
    label: "Protect One Street Dog for ₹1000",
    href: "#support",
  },
  trustStrip: [
    {
      icon: "tax",
      title: "80G tax benefit",
      href: "/docs/animal-care/ac-80g.pdf",
    },
    {
      icon: "csr",
      title: "CSR-1",
      href: "/docs/animal-care/ac-csr1.pdf",
    },
    {
      icon: "darpan",
      title: "NGO Darpan",
      href: "/docs/animal-care/ac-ngo-darpan.pdf",
    },
    {
      icon: "verified",
      title: "Verified The Giving Circle",
      href: "#vetting",
    },
    {
      icon: "calendar",
      title: "Since 2020",
    },
    {
      icon: "dog",
      title: "1500+ Animals Rescued",
    },
  ] as const,
} as const;

export const PAWSITIVE_PROTECTORS_ABOUT = {
  eyebrow: "The problem",
  title: "Why Street Animal Welfare matters in our Communities",
  body: "A dog rescue NGO is often called when a dog is injured or hurt. However, animal welfare is not just about rescuing injured animals; it is also about preventing suffering before it begins. It means protecting street dogs, improving their health and safety, and creating safer, healthier neighbourhoods for the communities living alongside them.",
  cards: [
    {
      imageSrc: "/images/causes/pawsitive-protectors/pawsitive-how-vaccinate.jpg",
      imageAlt: "Animal Care team vaccinating a street dog during a neighbourhood drive",
      imageCaption: "Health",
      title: "01. Rabies is still a risk.",
      body: "One unvaccinated dog can put a whole neighbourhood at risk, people and animals alike.",
    },
    {
      imageSrc: "/images/causes/pawsitive-protectors/pawsitive-how-collars.jpg",
      imageAlt: "A street dog wearing a bright reflective collar for night-time visibility",
      imageCaption: "Safety",
      title: "02. Invisible after dark",
      body: "Road accidents are one of the biggest risks for street dogs, especially at night.",
    },
    {
      imageSrc: "/images/causes/pawsitive-protectors/pawsitive-impact-drive-2.jpg",
      imageAlt: "Animal Care team member checking and treating a street dog",
      imageCaption: "Care",
      title: "03. No one to treat them",
      body: "Without proper care, infections and worms can go unnoticed for too long. Even a minor health problem can become serious without proper care.",
    },
    {
      imageSrc: "/images/causes/pawsitive-protectors/pawsitive-how-education.jpg",
      imageAlt: "Animal Care volunteers speaking with local residents and feeders",
      imageCaption: "Community",
      title: "04. Fear instead of care",
      body: "When people are afraid of street dogs, they often chase them away, leaving local feeders to manage the situation alone.",
    },
  ] as const,
} as const;

export const PAWSITIVE_PROTECTORS_THEORY = {
  eyebrow: "How it works",
  layout: "beats" as const,
  titleLine1: "How Pawsitive Protectors Supports Street Animal Welfare",
  titleLine2: "",
  body: "When most of the dogs in an area are vaccinated, rabies stops spreading. So the Animal Care team works colony by colony with local feeders and documents and tracks every animal. This animal rescue and care NGO operates mostly across Delhi NCR, and also in Mumbai, Bangalore and Hyderabad.",
  steps: [
    {
      label: "01",
      title: "Anti-rabies vaccination & deworming.",
      body: "A trained paravet vaccinates each dog, with the vaccine kept cold from clinic to street. Deworming is given in the same visit, so a dog leaves healthier than when it arrived. Every animal is recorded and tracked for follow-up.",
      outcome: false,
    },
    {
      label: "02",
      title: "Reflective collars",
      body: "Reflective collars help drivers spot dogs on dark roads. Each collar is adjusted to fit properly, and its condition is checked during follow-up visits to make sure it hasn't come loose or gone missing.",
      outcome: false,
    },
    {
      label: "03",
      title: "Community education that sticks.",
      body: "Sessions with residents, schools, and feeders focus on responsible feeding practices, recognizing illness, and knowing whom to contact for an injured dog. When a colony understands its dogs, care does not rely on just one exhausted person.",
      outcome: false,
    },
  ] as const,
  footer:
    "The role of feeders. They know the dogs and are the first to notice a limp or a missing dog. Feeders and caregivers get the anti-rabies vaccine too, because they handle the dogs every day.",
} as const;

export const PAWSITIVE_PROTECTORS_HOW = {
  muted: true,
  eyebrow: "How This Cause Works",
  title: "Vaccinate. Protect. Educate.",
  body: "Three things the Animal Care team does in every neighbourhood Pawsitive Protectors reaches.",
  cards: [
    {
      title: "Vaccination & Deworming",
      body: "Mobile camps in high-risk colonies, set up with local feeders. Every dog is documented and tracked.",
      src: "/images/causes/pawsitive-protectors/pawsitive-how-vaccinate.jpg" as string | null,
      alt: "Animal Care volunteers treating a street dog during a vaccination drive",
    },
    {
      title: "Reflective Collars",
      body: "High-visibility collars that make street dogs easy to see on the road at night.",
      src: "/images/causes/pawsitive-protectors/pawsitive-how-collars.jpg" as string | null,
      alt: "A street dog wearing a reflective red collar with an Animal Care volunteer",
    },
    {
      title: "Community Education",
      body: "Friendly sessions with residents, schools and feeders on responsible feeding, care and reporting injuries.",
      src: "/images/causes/pawsitive-protectors/pawsitive-how-education.jpg" as string | null,
      alt: "Animal Care team holding an anti-rabies and deworming campaign banner",
    },
  ] as const,
} as const;

export const PAWSITIVE_PROTECTORS_VOICES = {
  eyebrow: "",
  title: "What people say about Pawsitive Protectors",
  body: "Supporters, feeders and the Animal Care team, in their own words.",
  footer: "More voices added after every drive",
  items: [
    {
      role: "Feeder",
      roleTone: "student" as const,
      variant: "quote" as const,
      quote:
        "Getting them vaccinated means I worry less, and my neighbours now see them as our dogs too.",
      name: "Ms. Sunamika",
      detail: "Community feeder, Delhi NCR",
      photoSrc: "/images/causes/pawsitive-protectors/pawsitive-voice-sunamika.png" as string | null,
      photoAlt: "Ms. Sunamika, community feeder",
      videoHref: null as string | null,
    },
    {
      role: "Volunteer",
      roleTone: "counsellor" as const,
      variant: "quote" as const,
      quote:
        "Seeing Animal Care’s dedication truly touched me. Supporting them felt like a simple way to help.",
      name: "Vanshu Saini",
      detail: "Passionate about animals",
      photoSrc: "/images/causes/pawsitive-protectors/pawsitive-voice-vanshu.jpg" as string | null,
      photoAlt: "Vanshu Saini with a mountain dog in the Himalayas",
      videoHref: null as string | null,
    },
    {
      role: "Supporter",
      roleTone: "parent" as const,
      variant: "quote" as const,
      quote:
        "Every update reminds me that even a small contribution can make a meaningful difference.",
      name: "Ritu Midha",
      detail: "Supporter of Animal Care",
      photoSrc: null as string | null,
      photoAlt: "Ritu Midha",
      videoHref: null as string | null,
    },
  ],
} as const;

export const PAWSITIVE_PROTECTORS_SUPPORT = {
  title: "Support Our Animal Protection Campaign: Help Stray Dogs with Your Donation",
  eyebrow: "",
  impactSuffix: "protects one street dog, and the people who care for it.",
  amounts: [
    { amount: 1000, label: "1 dog" },
    { amount: 5000, label: "5 dogs" },
    { amount: 10000, label: "10 dogs" },
  ] as const,
  donateHref:
    "https://give.animalcareindia.org.in/donate/gift-100-strays-a-lif-x6o7zlbj?source=TGC",
  benefits: [
    {
      icon: "syringe" as const,
      title: "Anti-Rabies Shot & Deworming",
      body: "Given by a trained paravet, with the vaccine kept cold all the way.",
    },
    {
      icon: "collar" as const,
      title: "Reflective Collar",
      body: "So drivers can see the dog on the road at night.",
    },
    {
      icon: "shield" as const,
      title: "Protection for Feeders",
      body: "Anti-rabies shots for the feeders and caregivers who look after the dogs.",
    },
    {
      icon: "home" as const,
      title: "Care for Sick Dogs",
      body: "Nutritious meals while a sick dog recovers in Animal Care's shelter.",
    },
  ] as const,
  footer:
    "Every contribution goes directly to Animal Care, through its own payment gateway and into its own bank account. Animal Care sends your 80G receipt.",
} as const;

export const PAWSITIVE_PROTECTORS_VETTING = {
  eyebrow: "Verified Partner",
  layout: "icons" as const,
  checksHeading: "What we verified.",
  title: "How The Giving Circle Verified This Animal Care NGO",
  body: "We only list NGOs our own team has checked, and not every organisation that applies makes it. Here is what we checked for Animal Care before this campaign went live.",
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
      body: "Sultanpur, New Delhi",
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
      body: "Drive photos and progress, posted on this page",
    },
  ] as const,
  documents: [
    {
      badge: "80G",
      title: "80G approval",
      number: "AAKTA4778M24DL02",
      note: "valid AY 2024-25 to 2028-29 · 50% tax deduction",
      href: "/docs/animal-care/ac-80g.pdf",
    },
    {
      badge: "CSR-1",
      title: "CSR-1 registration",
      number: "CSR00108362",
      note: "can receive company CSR funds",
      href: "/docs/animal-care/ac-csr1.pdf",
    },
    {
      badge: "NGO Darpan",
      title: "NGO Darpan",
      number: "DL/2024/0390044",
      note: "NITI Aayog's national NGO registry",
      href: "/docs/animal-care/ac-ngo-darpan.pdf",
    },
    {
      badge: "Reg.",
      title: "Trust registration",
      number: "2023/16/IV/1478",
      note: "registered 30 Dec 2023, Delhi",
      href: "/docs/animal-care/ac-trust-registration.pdf",
    },
    {
      badge: "PAN",
      title: "PAN",
      number: "AAKTA4778M",
      note: "Income Tax Department",
      href: "/docs/animal-care/ac-pan.pdf",
    },
  ] as const,
  goodToKnow:
    "vetting is not a financial audit, and we don't examine the NGO's accounts. It confirms the organisation is real, legally compliant, and run by people we have met.",
} as const;

export const PAWSITIVE_PROTECTORS_IMPACT = {
  eyebrow: "",
  title: "Creating a Positive Impact Through Street Animal Welfare",
  body: "Updates from the field, shared with every circle.",
  stats: [
    { value: "12,344+", label: "anti-rabies vaccinations", confirm: false },
    { value: "1,891+", label: "animals rescued", confirm: false },
    { value: "433+", label: "volunteers", confirm: false },
    { value: "1,584", label: "supporters here", confirm: false },
  ] as const,
  gallery: {
    layout: "equal" as const,
    featured: {
      label: "Anti-rabies vaccination, Gurugram",
      date: "14 Jan 2026",
      body: "Protecting Gurugram's community dogs through on-ground anti-rabies vaccination drives.",
      src: "/images/causes/pawsitive-protectors/pawsitive-impact-featured.jpg" as string | null,
      alt: "Animal Care team vaccinating a street dog in Gurugram",
      featured: true,
    },
    items: [
      {
        label: "Feeder and Paravet at work",
        date: "23 Feb 2026",
        body: "A feeder and a trained paravet hold a street dog steady for its shot and deworming.",
        src: "/images/causes/pawsitive-protectors/pawsitive-impact-drive-3.jpg" as string | null,
        alt: "A feeder and paravet holding a street dog during vaccination",
      },
      {
        label: "Rabies Awareness with Residents",
        date: "9 Apr 2026",
        body: "Residents and the Animal Care team are educated on how to keep rabies out of their colony.",
        src: "/images/causes/pawsitive-protectors/pawsitive-impact-awareness.jpg" as string | null,
        alt: "Residents and the Animal Care team with the anti-rabies campaign banner",
      },
      {
        label: "Street Dog Vaccination Camp",
        date: "2 Jun 2026",
        body: "Preventing disease and building a safer, rabies-free environment for street dogs and people alike.",
        src: "/images/causes/pawsitive-protectors/pawsitive-impact-drive-1.jpg" as string | null,
        alt: "Animal Care volunteers with street dogs during a vaccination drive",
      },
      {
        label: "Community Animal Care Drive",
        date: "18 Oct 2026",
        body: "Essential anti-rabies shots keeping street dogs healthy and neighborhoods safer.",
        src: "/images/causes/pawsitive-protectors/pawsitive-impact-drive-2.jpg" as string | null,
        alt: "Animal Care team member with a street dog during a neighbourhood drive",
      },
    ] as const,
  },
  instagram: {
    handle: "@pawsitiveprotectors",
    href: "https://www.instagram.com/pawsitiveprotectors/",
    body: "Follow every drive as it happens, in photos and reels.",
    cta: "Follow on Instagram",
    logoSrc: "/images/causes/pawsitive-protectors/pawsitive-logo-roundel.png" as string | null,
  },
} as const;

export const PAWSITIVE_PROTECTORS_FAQS = {
  eyebrow: "Questions About This Cause",
  title: "Frequently Asked Questions",
  body: "Clarity on where your gift goes, how the programme works, and how your circle can champion it.",
  items: [
    {
      question: "How much does it cost to vaccinate a stray dog?",
      answer:
        "Through Pawsitive Protectors, ₹1,000 protects one street dog. It covers an anti-rabies vaccination, deworming and, for many dogs, a reflective collar. It also helps pay for anti-rabies shots for the feeders and caregivers who look after these dogs.",
    },
    {
      question: "Why vaccinate street dogs instead of removing them?",
      answer:
        "When about 70% of the dogs in an area are vaccinated, rabies stops spreading among them. Removing dogs doesn't work, because new, unvaccinated dogs move into the empty space. Vaccinated dogs who stay in their area protect the whole neighbourhood.",
    },
    {
      question: "How do reflective collars help protect stray dogs?",
      answer:
        "Reflective collars make street dogs visible to drivers at night, which helps reduce road accidents. Pawsitive Protectors collars many of the dogs it vaccinates and deworms, especially those living near busy roads.",
    },
    {
      question: "How can I get stray dogs in my area vaccinated?",
      answer:
        "Animal Care runs Pawsitive Protectors drives mostly across Delhi NCR, and also in Mumbai, Bangalore and Hyderabad. Drives are organised together with local feeders, wherever funding and logistics allow. If you feed or care for street dogs in one of these cities, you can reach out to Animal Care through the campaign page, and every gift helps bring a drive to one more neighbourhood.",
    },
    {
      question:
        "Is my donation to Pawsitive Protectors eligible for 80G tax benefits?",
      answer:
        "Yes. Animal Care Trust is registered under Section 80G, so donations to Pawsitive Protectors qualify for a 50% tax deduction, within the limits set by the Income Tax Act. The deduction is available only to people filing under the old tax regime. The NGO issues the 80G receipt for the financial year in which you donate. Please provide your PAN when donating so the receipt can be issued.",
    },
    {
      question: "Is Animal Care a genuine, registered NGO?",
      answer:
        "Yes. Animal Care is a registered trust in New Delhi. It is registered on NGO Darpan and holds valid 80G and CSR-1 registrations. Pawsitive Protectors is its campaign for rabies-free neighbourhoods.",
    },
    {
      question: "Where does my donation go?",
      answer:
        "Donations go directly to Animal Care through the NGO's own payment gateway and into the NGO's own bank account. The Giving Circle does not receive, hold or process donation funds at any stage. Donations are used for the Pawsitive Protectors programme: vaccinations, deworming and reflective collars for street dogs.",
    },
    {
      question: "Can I donate to Pawsitive Protectors from outside India?",
      answer:
        "Yes, if you are an Indian citizen donating from an Indian bank account. Foreign contributions, including donations from foreign nationals or from non-Indian bank accounts, cannot be accepted through this campaign.",
    },
    {
      question: "Can I raise funds for Pawsitive Protectors?",
      answer:
        "Yes. You can become a Cause Champion, a volunteer fundraiser for Pawsitive Protectors. You pledge a number of dogs you would like to protect, and The Giving Circle creates and manages a fundraising page in your name for you to share with friends and family. There is no financial liability on you if you don't reach your pledge.",
    },
    {
      question: "How can our housing society become rabies-free?",
      answer:
        "Rabies stops spreading when most of the dogs in an area are vaccinated, so it takes a neighbourhood effort. Residents can pool support through Pawsitive Protectors, or one resident can become a Cause Champion and invite the whole society to join.",
    },
    {
      question: "Why are feeders vaccinated too?",
      answer:
        "Feeders and caregivers handle street dogs every day, so they face the highest risk of a bite or scratch. Part of every Pawsitive Protectors gift helps pay for their anti-rabies shots, so the people who care for these dogs are protected as well.",
    },
  ] as const,
} as const;

/** Hidden until real field videos are ready. */
export const PAWSITIVE_PROTECTORS_LEARN = {
  eyebrow: "Learn With Us",
  title: "Short Videos From The Field",
  body: "Free to watch, and to share with your circle.",
  videos: [] as const,
} as const;

export const PAWSITIVE_PROTECTORS_PARTNER_ABOUT = {
  eyebrow: "The organisation behind Pawsitive Protectors",
  title: "Animal Care: an animal welfare NGO working to protect street dogs",
  paragraphs: [
    "Animal Care is a Delhi-based animal welfare NGO working since 2022 across rescue, treatment, sterilisation, adoption and preventive care. Their shelter is located in Sultanpur and cares for animals that need a long recovery, while field teams run vaccination and deworming drives in surrounding colonies.",
  ] as const,
  imageSrc: "/images/causes/pawsitive-protectors/pawsitive-founder.jpg" as string | null,
  imageAlt: "Vikas Singh, founder of Animal Care, holding a puppy",
  imageCaption: "Vikas Singh · Founder, Animal Care",
  imageSide: "left" as const,
  quote:
    "Street dogs are part of every neighbourhood, whether we notice them or not. When a colony's dogs are vaccinated and easy to see at night, the fear goes away and people start looking out for them. That change is what keeps both the dogs and the families safe.",
  name: "Vikas Singh",
  role: "Founder, Animal Care",
  social: [] as const,
  links: [
    {
      label: "Visit Animal Care's website",
      href: "https://animalcareindia.org.in/",
    },
    {
      label: "Report An Injured Animal",
      href: "https://www.animalcareindia.org.in/emergency",
    },
    {
      label: "Adopt A Pet",
      href: "https://www.animalcareindia.org.in/adopt",
    },
  ] as const,
} as const;

export const PAWSITIVE_PROTECTORS_MOMENTS = {
  eyebrow: "",
  title: "Donating as a gift?",
  subtitle:
    "Celebrate a milestone, honour a memory, or mark a special day by making a difference that lasts.",
} as const;

export const PAWSITIVE_PROTECTORS_EXPLORE = {
  eyebrow: "More Live Causes",
  title: "Become a Champion for a Meaningful Cause and Make a Lasting Difference",
  body: "Other social causes you would like to support to drive positive change",
  causes: [
    {
      id: "wings-of-hope",
      title: "Wings of Hope",
      meta: "Girl menstrual hygiene & health education · By JWP",
      photoLabel: "Wings of Hope photo",
    },
    {
      id: "pehli-class",
      title: "PehliClass",
      meta: "Education · By JWP",
      photoLabel: "PehliClass photo",
    },
    {
      id: "community-forest-governance",
      title: "Guardians of the Green",
      meta: "Forest Rights · By ICFG",
      photoLabel: "Guardians of the Green photo",
    },
  ] as const,
} as const;

export const PAWSITIVE_PROTECTORS_CTA = {
  title: "Your Community Can Make a Difference!",
  body: "Start your fundraiser for Pawsitive Protectors and inspire others to support street animal welfare.",
  primary: {
    label: "Raise Funds Now",
    href: "/become-a-cause-champion/",
  },
  secondary: {
    label: "Impact Stories",
    href: "/impact-stories/",
  },
} as const;
