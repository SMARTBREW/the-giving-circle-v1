import {
  GUARDIANS_OF_THE_GREEN_ABOUT,
  GUARDIANS_OF_THE_GREEN_APPROACH,
  GUARDIANS_OF_THE_GREEN_CTA,
  GUARDIANS_OF_THE_GREEN_EXPLORE,
  GUARDIANS_OF_THE_GREEN_FAQS,
  GUARDIANS_OF_THE_GREEN_HERO,
  GUARDIANS_OF_THE_GREEN_HOW,
  GUARDIANS_OF_THE_GREEN_IMPACT,
  GUARDIANS_OF_THE_GREEN_LEARN,
  GUARDIANS_OF_THE_GREEN_MOMENTS,
  GUARDIANS_OF_THE_GREEN_PARTNER_ABOUT,
  GUARDIANS_OF_THE_GREEN_SUPPORT,
  GUARDIANS_OF_THE_GREEN_THEORY,
  GUARDIANS_OF_THE_GREEN_VETTING,
  GUARDIANS_OF_THE_GREEN_VOICES,
} from "./guardians-of-the-green";
import {
  PAWSITIVE_PROTECTORS_ABOUT,
  PAWSITIVE_PROTECTORS_CTA,
  PAWSITIVE_PROTECTORS_EXPLORE,
  PAWSITIVE_PROTECTORS_FAQS,
  PAWSITIVE_PROTECTORS_HERO,
  PAWSITIVE_PROTECTORS_HOW,
  PAWSITIVE_PROTECTORS_IMPACT,
  PAWSITIVE_PROTECTORS_LEARN,
  PAWSITIVE_PROTECTORS_MOMENTS,
  PAWSITIVE_PROTECTORS_PARTNER_ABOUT,
  PAWSITIVE_PROTECTORS_SUPPORT,
  PAWSITIVE_PROTECTORS_THEORY,
  PAWSITIVE_PROTECTORS_VETTING,
  PAWSITIVE_PROTECTORS_VOICES,
} from "./pawsitive-protectors";
import {
  BOWLS_OF_HOPE_ABOUT,
  BOWLS_OF_HOPE_CTA,
  BOWLS_OF_HOPE_FAQS,
  BOWLS_OF_HOPE_HERO,
  BOWLS_OF_HOPE_HOW,
  BOWLS_OF_HOPE_IMPACT,
  BOWLS_OF_HOPE_LEARN,
  BOWLS_OF_HOPE_SUPPORT,
  BOWLS_OF_HOPE_THEORY,
  BOWLS_OF_HOPE_VETTING,
  BOWLS_OF_HOPE_VOICES,
} from "./bowls-of-hope";
import {
  BRICK_BY_BRICK_ABOUT,
  BRICK_BY_BRICK_CTA,
  BRICK_BY_BRICK_FAQS,
  BRICK_BY_BRICK_HERO,
  BRICK_BY_BRICK_HOW,
  BRICK_BY_BRICK_IMPACT,
  BRICK_BY_BRICK_LEARN,
  BRICK_BY_BRICK_SUPPORT,
  BRICK_BY_BRICK_THEORY,
  BRICK_BY_BRICK_VETTING,
  BRICK_BY_BRICK_VOICES,
} from "./brick-by-brick";
import {
  PEHLI_CLASS_ABOUT,
  PEHLI_CLASS_ADDON,
  PEHLI_CLASS_CTA,
  PEHLI_CLASS_EXPLORE,
  PEHLI_CLASS_FAQS,
  PEHLI_CLASS_HERO,
  PEHLI_CLASS_HOW,
  PEHLI_CLASS_IMPACT,
  PEHLI_CLASS_LEARN,
  PEHLI_CLASS_MOMENTS,
  PEHLI_CLASS_PARTNER_ABOUT,
  PEHLI_CLASS_SUPPORT,
  PEHLI_CLASS_THEORY,
  PEHLI_CLASS_VETTING,
  PEHLI_CLASS_VOICES,
} from "./pehli-class";
import {
  WINGS_OF_HOPE_ABOUT,
  WINGS_OF_HOPE_CTA,
  WINGS_OF_HOPE_EXPLORE,
  WINGS_OF_HOPE_FAQS,
  WINGS_OF_HOPE_HERO,
  WINGS_OF_HOPE_HOW,
  WINGS_OF_HOPE_IMPACT,
  WINGS_OF_HOPE_LEARN,
  WINGS_OF_HOPE_MOMENTS,
  WINGS_OF_HOPE_PARTNER_ABOUT,
  WINGS_OF_HOPE_SUPPORT,
  WINGS_OF_HOPE_THEORY,
  WINGS_OF_HOPE_VETTING,
  WINGS_OF_HOPE_VOICES,
} from "./wings-of-hope";
import {
  LIVE_CAUSES,
  getVisibleCauses,
  isCauseMuted,
  type LiveCause,
} from "./causes";

export type CausePageHeroContent = {
  category: string;
  title: string;
  orgLine: string;
  orgName: string;
  tagline: string;
  pitch: string;
  vetting: {
    title: string;
    body: string;
    ctaLabel: string;
    href: string;
  } | null;
  chips: readonly string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  instagram: { handle: string; href: string; label: string };
  /** `wide` for landscape campaign lockups (e.g. Brick by Brick); default is a roundel. */
  campaignLogo: { src: string | null; wide?: boolean };
  media: { src: string | null; alt: string; caption: string };
  stickyDonate: { label: string; href: string };
  /** Optional trust strip under the hero (Impact-stats shape). */
  trustStrip?: readonly {
    icon:
      | "verified"
      | "tax"
      | "supporters"
      | "secure"
      | "urn"
      | "file"
      | "csr"
      | "fcra"
      | "darpan"
      | "calendar"
      | "dog";
    title: string;
    href?: string;
  }[];
};

export type CausePageAboutContent = {
  /** Omit or leave empty to hide the red eyebrow. */
  eyebrow?: string;
  title: string;
  body: string;
  cards: readonly {
    /** Small uppercase chip; omit when the numbered title stands alone. */
    label?: string;
    title: string;
    body: string;
    /** `null` reserves a photo slot; a path shows the image. Omit for text-only cards. */
    imageSrc?: string | null;
    imageAlt?: string;
    imageCaption?: string;
  }[];
};

export type CausePageTheoryContent = {
  /** Omit or leave empty to hide the red eyebrow. */
  eyebrow?: string;
  /** `beats` is the short three-tile infographic, `pillars` is intro + callout over numbered cards. Default is the dark timeline. */
  layout?: "timeline" | "beats" | "pillars";
  titleLine1: string;
  titleLine2: string;
  body: string;
  steps: readonly {
    label: string;
    title: string;
    body: string;
    outcome: boolean;
  }[];
  footer: string;
  /** Optional heading + copy rendered below `footer`. */
  proofTitle?: string;
  proofBody?: string;
};

export type CausePageHowContent = {
  /** Keep the copy, but do not render the section. */
  muted?: boolean;
  eyebrow: string;
  title: string;
  body: string;
  cards: readonly {
    title: string;
    body: string;
    src: string | null;
    alt: string;
  }[];
};

export type CausePageVoicesContent = {
  eyebrow: string;
  title: string;
  body: string;
  /** Optional second heading block under the intro, above the cards. */
  secondaryTitle?: string;
  secondaryBody?: string;
  footer: string;
  /** Video card CTA; defaults to “Watch her story” in the shared template. */
  videoCtaLabel?: string;
  items: readonly {
    role: string;
    roleTone:
      | "student"
      | "studentVideo"
      | "parent"
      | "teacher"
      | "counsellor"
      | "facilitator";
    variant: "quote" | "video";
    quote: string;
    name: string;
    detail: string;
    photoSrc: string | null;
    photoAlt: string;
    videoHref: string | null;
  }[];
};

export type CausePageSupportIcon =
  | "pads"
  | "care"
  | "workshops"
  | "sprout"
  | "shield"
  | "syringe"
  | "collar"
  | "home"
  | "book"
  | "file";

export type CausePageSupportContent = {
  /** Section heading above the donation card. Omit to keep the eyebrow inside the card. */
  title?: string;
  /** Heading rendered inside the donation card (full width above the columns). */
  heading?: string;
  /** Intro copy under `heading`, inside the card. */
  intro?: string;
  eyebrow: string;
  impactSuffix: string;
  amounts: readonly { amount: number; label: string }[];
  donateHref: string;
  /** Label on the primary donate CTA. Defaults to “Donate”. */
  donateLabel?: string;
  benefits: readonly {
    icon: CausePageSupportIcon;
    title: string;
    body: string;
  }[];
  /** Optional notes under the benefits list (e.g. 80G / where money goes). */
  notes?: readonly {
    title: string;
    body: string;
  }[];
  footer: string;
};

/** Optional NGO / founder intro. Portrait defaults to the right; set `imageSide: "left"` to flip. */
export type CausePagePartnerAboutContent = {
  eyebrow: string;
  title?: string;
  paragraphs: readonly string[];
  bulletsHeading?: string;
  bullets?: readonly string[];
  imageSrc: string | null;
  imageAlt: string;
  imageCaption?: string;
  /** Portrait placement. Defaults to `"right"` (Wings). */
  imageSide?: "left" | "right";
  /** Render the founder quote and attribution beneath the portrait instead of the copy column. */
  quoteBelowImage?: boolean;
  quote?: string;
  name?: string;
  role?: string;
  social?: readonly {
    label: string;
    handle: string;
    href: string;
  }[];
  links?: readonly {
    label: string;
    href: string;
  }[];
};

export type CausePageVettingIcon = "file" | "users" | "pin" | "sprout" | "megaphone";

export type CausePageVettingContent = {
  eyebrow: string;
  title: string;
  body: string;
  lastReviewed: string;
  /** `icons` lays the checks out as a centered icon row. Default is the checklist. */
  layout?: "checklist" | "icons";
  /** Optional heading above the verification checks (e.g. “What we verified.”). */
  checksHeading?: string;
  /** Checks shown under the heading, in place of the body. */
  introChecks?: readonly { title: string; body: string }[];
  checks: readonly {
    title: string;
    body: string;
    icon?: CausePageVettingIcon;
  }[];
  documents: readonly {
    badge: string;
    title: string;
    number: string;
    note: string;
    href: string;
    /** Link label in the Check it column (e.g. Income Tax). */
    checkLabel?: string;
  }[];
  /** Footer band title. Defaults to “Good to know”. */
  goodToKnowTitle?: string;
  goodToKnow: string;
  /** Optional external certificates page linked below the card. */
  certificatesHref?: string;
  certificatesLabel?: string;
};

export type CausePageImpactContent = {
  /** Optional — omit when Meet the Founder already lives in partnerAbout. */
  founder?: {
    eyebrow: string;
    initials: string;
    portraitLabel: string;
    quote: string;
    name: string;
    role: string;
    photoSrc: string | null;
    photoAlt: string;
    social: readonly {
      label: string;
      handle: string;
      href: string;
    }[];
  };
  /** Omit or leave empty to hide the red eyebrow. */
  eyebrow?: string;
  title: string;
  body: string;
  stats: readonly { value: string; label: string; confirm: boolean }[];
  /** Optional copy shown under the stats strip, before the gallery. */
  afterStats?: readonly string[];
  gallery: {
    /** Equal tall panels (same size). Default is the bento featured layout. */
    layout?: "bento" | "equal";
    featured: {
      label: string;
      date?: string;
      body?: string;
      src: string | null;
      alt: string;
      featured: boolean;
    };
    items: readonly {
      label: string;
      date?: string;
      body?: string;
      src: string | null;
      alt: string;
    }[];
  };
  instagram: {
    handle: string;
    href: string;
    body: string;
    cta: string;
    logoSrc: string | null;
    /** Match hero: landscape lockup instead of a roundel. */
    logoWide?: boolean;
  };
};

export type CausePageLearnContent = {
  /** Omit or leave empty to hide the red eyebrow. */
  eyebrow?: string;
  title: string;
  body: string;
  videos: readonly {
    title: string;
    body: string;
    src: string | null;
    poster: string | null;
  }[];
};

export type CausePageFaqsContent = {
  /** Omit or leave empty to hide the red eyebrow. */
  eyebrow?: string;
  title: string;
  body: string;
  /** Contact card under the questions. */
  note?: {
    title: string;
    body: string;
    links?: readonly { label: string; href: string }[];
  };
  items: readonly { question: string; answer: string }[];
};

export type CausePageCtaContent = {
  title: string;
  body: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /**
   * `stack` = full-width copy with the buttons centered below.
   * `center` = title, copy, and buttons all centered. Default is side-by-side.
   */
  layout?: "split" | "stack" | "center";
};

export type CausePageExploreContent = {
  eyebrow: string;
  title: string;
  body: string;
  causes: readonly {
    id: string;
    title: string;
    meta: string;
    photoLabel: string;
  }[];
};

export type CausePageAddonContent = {
  title: string;
  body: string;
  left: {
    src: string | null;
    alt: string;
    caption?: string;
  };
  right: {
    src: string | null;
    alt: string;
    caption?: string;
  };
};

/** Full cause detail page — same section order for every live cause. */
export type CausePageContent = {
  hero: CausePageHeroContent;
  /** Optional band under the hero: problem image, copy, solution image. */
  addon?: CausePageAddonContent;
  about: CausePageAboutContent;
  theory: CausePageTheoryContent;
  /** Optional second beats/timeline band rendered directly after `theory`. */
  approach?: CausePageTheoryContent;
  how: CausePageHowContent;
  voices: CausePageVoicesContent;
  /** When true, voices render after impact instead of after moments. */
  voicesAfterImpact?: boolean;
  /** When true, theory renders straight after the hero and about follows it. */
  theoryBeforeAbout?: boolean;
  /** When true, the green CTA banner renders right after voices; explore stays at the end. */
  ctaAfterVoices?: boolean;
  support: CausePageSupportContent;
  /** Optional; rendered after support when present. */
  partnerAbout?: CausePagePartnerAboutContent;
  vetting: CausePageVettingContent;
  /** Occasion cards shown above Meet the Founder when set. */
  moments?: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  impact: CausePageImpactContent;
  learn: CausePageLearnContent;
  faqs: CausePageFaqsContent;
  cta: CausePageCtaContent;
  explore: CausePageExploreContent;
};

const ORG_NAME: Record<string, string> = {
  JWP: "Joint Women's Programme",
  ICFG: "Institute of Community Forest Governance",
  "Animal Care": "Animal Care",
};

function orgFullName(org: string) {
  return ORG_NAME[org] ?? org;
}

function exploreFor(causeId: string): CausePageExploreContent["causes"] {
  return getVisibleCauses()
    .filter((item) => item.id !== causeId)
    .slice(0, 3)
    .map((item) => ({
      id: item.id,
      title: item.cardTitle,
      meta: `${item.category} · By ${item.org}`,
      photoLabel: `${item.cardTitle} photo`,
    }));
}

function visibleExplore(
  explore: CausePageExploreContent,
): CausePageExploreContent {
  return {
    ...explore,
    causes: explore.causes.filter((item) => !isCauseMuted(item.id)),
  };
}

/** Placeholder page content until campaign copy and media are supplied. */
export function buildCausePageDraft(cause: LiveCause): CausePageContent {
  const name = cause.cardTitle;
  const orgName = orgFullName(cause.org);
  const pitch = cause.cardDescription;
  const aboutBody = cause.about[0] ?? pitch;
  const supportItems = cause.whatYourSupportDoes.slice(0, 3);
  const faqItems =
    cause.faqs.length > 0
      ? cause.faqs
      : [
          {
            question: 'What does "vetted by The Giving Circle" mean?',
            answer: `[Details on how we vetted ${orgName}. To be confirmed.]`,
          },
          {
            question: "Will I get an 80G receipt?",
            answer: `[Confirm 80G process for ${orgName}.]`,
          },
          {
            question: "Where does my donation go?",
            answer: `Every contribution goes directly to ${orgName}. [Programme detail to be confirmed.]`,
          },
        ];

  return {
    hero: {
      category: cause.category,
      title: name,
      orgLine: "A campaign by",
      orgName,
      tagline: "[Campaign tagline — to be confirmed]",
      pitch,
      vetting: {
        title: "Verified NGO Partner.",
        body: "Vetted by The Giving Circle team: documents, office visit and leadership.",
        ctaLabel: "See what we checked",
        href: "#vetting",
      },
      chips: [
        cause.trustBadges[0] ?? "Tax Benefits · 80G",
        cause.trustBadges[1] ?? "Verified NGO Partner",
        cause.supporters,
      ],
      primaryCta: {
        label: `Donate to ${name}`,
        href: "#support",
      },
      secondaryCta: {
        label: "Be a Cause Champion",
        href: "/become-a-cause-champion/",
      },
      instagram: {
        handle: "[@campaign.handle]",
        href: "#",
        label: "Follow the campaign",
      },
      campaignLogo: { src: null },
      media: {
        src: cause.src,
        alt: cause.alt,
        caption: `From a ${name} drive`,
      },
      stickyDonate: {
        label: `Donate to ${name}`,
        href: "#support",
      },
    },
    about: {
      eyebrow: "About This Cause",
      title: cause.aboutHeading || `About ${name}`,
      body: aboutBody,
      cards: [
        {
          label: "Need",
          title: "[Barrier one]",
          body: "[Short description of the first barrier this cause addresses.]",
        },
        {
          label: "Response",
          title: "[What we do]",
          body: "[How this programme responds on the ground.]",
        },
        {
          label: "Community",
          title: "[Who is reached]",
          body: `[Who ${name} serves — to be confirmed.]`,
        },
        {
          label: "Outcome",
          title: "[What changes]",
          body: "[The change supporters help make possible.]",
        },
      ],
    },
    theory: {
      eyebrow: "Our Theory of Change",
      titleLine1: "Remove the Barriers.",
      titleLine2: "Create Lasting Change.",
      body: `[How ${name} works, step by step. Copy to be confirmed.]`,
      steps: [
        {
          label: "When We Provide",
          title: "[Input one]",
          body: "[What supporters fund first.]",
          outcome: false,
        },
        {
          label: "And Support With",
          title: "[Input two]",
          body: "[Second programme pillar.]",
          outcome: false,
        },
        {
          label: "And Bring Together",
          title: "[Community]",
          body: "[Who around the beneficiary is involved.]",
          outcome: false,
        },
        {
          label: "Then",
          title: "[Desired outcome]",
          body: "[The lasting change this cause aims for.]",
          outcome: true,
        },
      ],
      footer: "[How we know it's working — metric or update cadence to confirm.]",
    },
    how: {
      eyebrow: "How This Cause Works",
      title: "How Your Circle Helps",
      body: `Three ways ${name} turns support into work on the ground.`,
      cards: (supportItems.length > 0
        ? supportItems
        : [
            "Fund programme delivery with the verified NGO partner",
            "Support community sessions and follow-up",
            "Share updates with every circle",
          ]
      )
        .slice(0, 3)
        .map((line, index) => ({
          title: ["Programme", "Community", "Follow-up"][index] ?? "Step",
          body: line,
          src: null,
          alt: `${name} photo slot ${index + 1}`,
        })),
    },
    voices: {
      eyebrow: "In Their Own Words",
      title: "Voices From This Cause",
      body: "People describing the change they have seen.",
      footer: "Voices · more added as updates arrive",
      items: [
        {
          role: "Partner",
          roleTone: "counsellor",
          variant: "quote",
          quote: "[Quote from a programme lead or counsellor.]",
          name: "[Name]",
          detail: orgName,
          photoSrc: null,
          photoAlt: "Partner portrait",
          videoHref: null,
        },
        {
          role: "Community",
          roleTone: "facilitator",
          variant: "quote",
          quote: "[Quote from a facilitator or community worker.]",
          name: "[Name]",
          detail: `Facilitator · ${name}`,
          photoSrc: null,
          photoAlt: "Facilitator portrait",
          videoHref: null,
        },
        {
          role: "Beneficiary · Video",
          roleTone: "studentVideo",
          variant: "video",
          quote: "[Short clip in their own words, with consent.]",
          name: "[First name only]",
          detail: "[Role · place]",
          photoSrc: null,
          photoAlt: "Portrait",
          videoHref: "#",
        },
        {
          role: "Family",
          roleTone: "parent",
          variant: "quote",
          quote: "[What changed at home.]",
          name: "[First name only]",
          detail: "Family · [Town]",
          photoSrc: null,
          photoAlt: "Family portrait",
          videoHref: null,
        },
        {
          role: "Teacher",
          roleTone: "teacher",
          variant: "quote",
          quote: "[What they see on the ground.]",
          name: "[Name]",
          detail: "Teacher · [place]",
          photoSrc: null,
          photoAlt: "Teacher portrait",
          videoHref: null,
        },
        {
          role: "Beneficiary",
          roleTone: "student",
          variant: "quote",
          quote: cause.quote?.text
            ? cause.quote.text
            : "[In their own words: what changed.]",
          name: cause.quote?.author ?? "[First name only]",
          detail: cause.quote?.role ?? "[Role · place]",
          photoSrc: null,
          photoAlt: "Portrait",
          videoHref: null,
        },
      ],
    },
    support: {
      eyebrow: "What Your Support Funds",
      impactSuffix: `helps ${name} keep moving.`,
      amounts: [
        { amount: 1500, label: "Starter gift" },
        { amount: 4500, label: "Circle gift" },
        { amount: 15000, label: "Drive gift" },
      ],
      donateHref:
        cause.id === "community-forest-governance"
          ? "https://give.icfgindia.org/donate/raise-guardians-of-th-ublrmceg?source=TGC"
          : "#",
      benefits: [
        {
          icon: "pads",
          title: supportItems[0] ? "Direct programme support" : "Kits & materials",
          body:
            supportItems[0] ??
            "[What this amount helps fund — to be confirmed.]",
        },
        {
          icon: "care",
          title: "Care & accompaniment",
          body:
            supportItems[1] ??
            "[Counselling, follow-up or care — to be confirmed.]",
        },
        {
          icon: "workshops",
          title: "Sessions & outreach",
          body:
            supportItems[2] ??
            "[Workshops or community sessions — to be confirmed.]",
        },
      ],
      footer: `Every contribution goes directly to ${orgName}, through its own payment gateway and into its own bank account. ${cause.org} sends your 80G receipt where eligible.`,
    },
    vetting: {
      eyebrow: "Verified Partner",
      title: "Vetted by The Giving Circle",
      body: `Before this cause went live, our team checked ${orgName} the same way we check every partner: documents, a real office visit, and a conversation with the people who run it.`,
      lastReviewed: "",
      checks: [
        {
          title: "Registration and tax documents checked",
          body: "Listed below. We keep copies on file.",
        },
        {
          title: "Office visited by our team",
          body: "Office visit completed by our team",
        },
        {
          title: "Leadership interviewed",
          body: "The people who run the work, not only a public face.",
        },
        {
          title: "Field work seen",
          body: "We see the work on the ground wherever we can, so the programme matches what is promised.",
        },
        {
          title: "Written commitment to share updates",
          body: "Progress notes and photos after every drive.",
        },
      ],
      documents: [
        {
          badge: "80G",
          title: "80G certificate",
          number: "[number]",
          note: "your gift gets a 50% tax deduction",
          href: "#",
        },
        {
          badge: "12AB",
          title: "12AB registration",
          number: "[number]",
          note: "tax-exempt status under Income Tax Act",
          href: "#",
        },
        {
          badge: "CSR-1",
          title: "CSR-1 approval",
          number: "[number]",
          note: "eligible for corporate CSR funding",
          href: "#",
        },
        {
          badge: "FCRA",
          title: "FCRA certificate",
          number: "[number]",
          note: "cleared to receive foreign contributions",
          href: "#",
        },
        {
          badge: "NGO Darpan",
          title: "NGO Darpan",
          number: "[number]",
          note: "listed on the government NGO portal",
          href: "#",
        },
        {
          badge: "Reg.",
          title: "Society registration",
          number: "[number]",
          note: "registered as a society under applicable law",
          href: "#",
        },
      ],
      goodToKnow: `This is not a financial audit. It is our confirmation that ${orgName} is a real, registered organisation, that we have met the people behind it, and that the documents they share with donors check out.`,
    },
    impact: {
      founder: {
        eyebrow: "Meet the Founder",
        initials: orgName
          .split(" ")
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0]?.toUpperCase() ?? "")
          .join(""),
        portraitLabel: `Portrait from ${cause.org}`,
        quote: `[A short quote from leadership on why ${orgName} runs this work. Partner to supply.]`,
        name: "[Founder / Director name]",
        role: `Leadership, ${orgName}`,
        photoSrc: null,
        photoAlt: `Leadership portrait, ${orgName}`,
        social: [],
      },
      eyebrow: "Impact So Far",
      title: "Real Drives. Real Change.",
      body: "Updates from the field, shared with every circle.",
      stats: cause.impact.slice(0, 4).map((stat) => ({
        value: stat.value,
        label: stat.label.toLowerCase(),
        confirm: false,
      })),
      gallery: {
        featured: {
          label: "Latest drive",
          src: null,
          alt: `${name} featured photo`,
          featured: true,
        },
        items: [
          { label: "Field update", src: null, alt: "Field update" },
          { label: "Workshop", src: null, alt: "Workshop" },
          { label: "Community", src: null, alt: "Community" },
          { label: "Follow-up", src: null, alt: "Follow-up" },
        ],
      },
      instagram: {
        handle: "[@campaign.handle]",
        href: "#",
        body: "Follow every drive as it happens, in photos and reels.",
        cta: "Follow on Instagram",
        logoSrc: null,
      },
    },
    learn: {
      eyebrow: "Learn With Us",
      title: "Short Videos From The Field",
      body: "Free to watch, and to share with your circle.",
      videos: [
        {
          title: "[Video title one]",
          body: "[One-line description.]",
          src: null,
          poster: null,
        },
        {
          title: "[Video title two]",
          body: "[One-line description.]",
          src: null,
          poster: null,
        },
        {
          title: "[Video title three]",
          body: "[One-line description.]",
          src: null,
          poster: null,
        },
      ],
    },
    faqs: {
      eyebrow: "Questions About This Cause",
      title: "Frequently Asked Questions",
      body: "Clarity on where your gift goes, how the programme works, and how your circle can champion it.",
      items: faqItems,
    },
    cta: {
      title: "Ready to Lead Your Circle?",
      body: `Become a Cause Champion for ${name}, bring your circle together, and help this work grow.`,
      primary: {
        label: "Be a Cause Champion",
        href: "/become-a-cause-champion/",
      },
      secondary: {
        label: "Donate Instead",
        href: "#support",
      },
    },
    explore: {
      eyebrow: "More Live Causes",
      title: "Keep Exploring",
      body: "Other verified campaigns your circle can champion next.",
      causes: exploreFor(cause.id),
    },
  };
}

const WINGS_PAGE: CausePageContent = {
  hero: {
    ...WINGS_OF_HOPE_HERO,
    campaignLogo: { src: WINGS_OF_HOPE_HERO.campaignLogo.src },
    media: { ...WINGS_OF_HOPE_HERO.media },
  },
  about: WINGS_OF_HOPE_ABOUT,
  theory: WINGS_OF_HOPE_THEORY,
  how: WINGS_OF_HOPE_HOW,
  voices: WINGS_OF_HOPE_VOICES,
  support: WINGS_OF_HOPE_SUPPORT,
  partnerAbout: WINGS_OF_HOPE_PARTNER_ABOUT,
  vetting: WINGS_OF_HOPE_VETTING,
  moments: WINGS_OF_HOPE_MOMENTS,
  impact: {
    ...WINGS_OF_HOPE_IMPACT,
    instagram: {
      ...WINGS_OF_HOPE_IMPACT.instagram,
      logoSrc: "/images/causes/wings-of-hope/woh-logo-roundel.jpg",
    },
  },
  learn: WINGS_OF_HOPE_LEARN,
  ctaAfterVoices: true,
  faqs: WINGS_OF_HOPE_FAQS,
  cta: WINGS_OF_HOPE_CTA,
  explore: visibleExplore(WINGS_OF_HOPE_EXPLORE),
};

const GUARDIANS_PAGE: CausePageContent = {
  hero: GUARDIANS_OF_THE_GREEN_HERO,
  about: GUARDIANS_OF_THE_GREEN_ABOUT,
  theory: GUARDIANS_OF_THE_GREEN_THEORY,
  approach: GUARDIANS_OF_THE_GREEN_APPROACH,
  how: GUARDIANS_OF_THE_GREEN_HOW,
  voices: GUARDIANS_OF_THE_GREEN_VOICES,
  voicesAfterImpact: true,
  theoryBeforeAbout: true,
  ctaAfterVoices: true,
  support: GUARDIANS_OF_THE_GREEN_SUPPORT,
  partnerAbout: GUARDIANS_OF_THE_GREEN_PARTNER_ABOUT,
  vetting: GUARDIANS_OF_THE_GREEN_VETTING,
  moments: GUARDIANS_OF_THE_GREEN_MOMENTS,
  impact: GUARDIANS_OF_THE_GREEN_IMPACT,
  learn: GUARDIANS_OF_THE_GREEN_LEARN,
  faqs: GUARDIANS_OF_THE_GREEN_FAQS,
  cta: GUARDIANS_OF_THE_GREEN_CTA,
  explore: visibleExplore(GUARDIANS_OF_THE_GREEN_EXPLORE),
};

const PEHLI_PAGE: CausePageContent = {
  hero: {
    ...PEHLI_CLASS_HERO,
    campaignLogo: { src: PEHLI_CLASS_HERO.campaignLogo.src },
    media: { ...PEHLI_CLASS_HERO.media },
  },
  addon: PEHLI_CLASS_ADDON,
  about: PEHLI_CLASS_ABOUT,
  theory: PEHLI_CLASS_THEORY,
  how: PEHLI_CLASS_HOW,
  voices: PEHLI_CLASS_VOICES,
  voicesAfterImpact: true,
  ctaAfterVoices: true,
  support: PEHLI_CLASS_SUPPORT,
  partnerAbout: PEHLI_CLASS_PARTNER_ABOUT,
  vetting: PEHLI_CLASS_VETTING,
  moments: PEHLI_CLASS_MOMENTS,
  impact: PEHLI_CLASS_IMPACT,
  learn: PEHLI_CLASS_LEARN,
  faqs: PEHLI_CLASS_FAQS,
  cta: PEHLI_CLASS_CTA,
  explore: visibleExplore(PEHLI_CLASS_EXPLORE),
};

const PAWSITIVE_PAGE: CausePageContent = {
  hero: {
    ...PAWSITIVE_PROTECTORS_HERO,
    campaignLogo: { src: PAWSITIVE_PROTECTORS_HERO.campaignLogo.src },
    media: { ...PAWSITIVE_PROTECTORS_HERO.media },
  },
  about: PAWSITIVE_PROTECTORS_ABOUT,
  theory: PAWSITIVE_PROTECTORS_THEORY,
  how: PAWSITIVE_PROTECTORS_HOW,
  voices: PAWSITIVE_PROTECTORS_VOICES,
  voicesAfterImpact: true,
  ctaAfterVoices: true,
  support: PAWSITIVE_PROTECTORS_SUPPORT,
  partnerAbout: PAWSITIVE_PROTECTORS_PARTNER_ABOUT,
  vetting: PAWSITIVE_PROTECTORS_VETTING,
  moments: PAWSITIVE_PROTECTORS_MOMENTS,
  impact: PAWSITIVE_PROTECTORS_IMPACT,
  learn: PAWSITIVE_PROTECTORS_LEARN,
  faqs: PAWSITIVE_PROTECTORS_FAQS,
  cta: PAWSITIVE_PROTECTORS_CTA,
  explore: visibleExplore(PAWSITIVE_PROTECTORS_EXPLORE),
};

const CAUSE_PAGE_OVERRIDES: Partial<Record<string, CausePageContent>> = {
  "wings-of-hope": WINGS_PAGE,
  "pehli-class": PEHLI_PAGE,
  "pawsitive-protectors": PAWSITIVE_PAGE,
  "community-forest-governance": GUARDIANS_PAGE,
};

export function getCausePageContent(causeId: string): CausePageContent | undefined {
  const override = CAUSE_PAGE_OVERRIDES[causeId];
  if (override) return override;

  const cause = LIVE_CAUSES.find((item) => item.id === causeId);
  if (!cause) return undefined;

  const draft = buildCausePageDraft(cause);

  // Bowls of Hope: filled sections on the shared template; remaining sections from draft data.
  if (causeId === "bowls-of-hope") {
    return {
      ...draft,
      hero: {
        ...BOWLS_OF_HOPE_HERO,
        campaignLogo: { src: BOWLS_OF_HOPE_HERO.campaignLogo.src },
        media: { ...BOWLS_OF_HOPE_HERO.media },
      },
      about: BOWLS_OF_HOPE_ABOUT,
      theory: BOWLS_OF_HOPE_THEORY,
      how: BOWLS_OF_HOPE_HOW,
      voices: BOWLS_OF_HOPE_VOICES,
      support: BOWLS_OF_HOPE_SUPPORT,
      vetting: BOWLS_OF_HOPE_VETTING,
      impact: BOWLS_OF_HOPE_IMPACT,
      learn: BOWLS_OF_HOPE_LEARN,
      faqs: BOWLS_OF_HOPE_FAQS,
      cta: BOWLS_OF_HOPE_CTA,
    };
  }

  // Brick by Brick: filled sections on the shared template; remaining sections from draft data.
  if (causeId === "brick-by-brick") {
    return {
      ...draft,
      hero: {
        ...BRICK_BY_BRICK_HERO,
        campaignLogo: {
          src: BRICK_BY_BRICK_HERO.campaignLogo.src,
          wide: BRICK_BY_BRICK_HERO.campaignLogo.wide,
        },
        media: { ...BRICK_BY_BRICK_HERO.media },
      },
      about: BRICK_BY_BRICK_ABOUT,
      theory: BRICK_BY_BRICK_THEORY,
      how: BRICK_BY_BRICK_HOW,
      voices: BRICK_BY_BRICK_VOICES,
      support: BRICK_BY_BRICK_SUPPORT,
      vetting: BRICK_BY_BRICK_VETTING,
      impact: BRICK_BY_BRICK_IMPACT,
      learn: BRICK_BY_BRICK_LEARN,
      faqs: BRICK_BY_BRICK_FAQS,
      cta: BRICK_BY_BRICK_CTA,
    };
  }

  return draft;
}
