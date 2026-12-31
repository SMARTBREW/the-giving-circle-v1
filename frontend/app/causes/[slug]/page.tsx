import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/json-ld";
import CauseDetailTemplate from "../_sections/cause-page/cause-detail-template";
import {
  BOWLS_OF_HOPE_BREADCRUMB_SCHEMA,
  BOWLS_OF_HOPE_DONATE_SCHEMA,
  BOWLS_OF_HOPE_FAQ_SCHEMA,
  BOWLS_OF_HOPE_NGO_SCHEMA,
  BOWLS_OF_HOPE_WEBPAGE_SCHEMA,
  BRICK_BY_BRICK_BREADCRUMB_SCHEMA,
  BRICK_BY_BRICK_DONATE_SCHEMA,
  BRICK_BY_BRICK_FAQ_SCHEMA,
  BRICK_BY_BRICK_NGO_SCHEMA,
  BRICK_BY_BRICK_WEBPAGE_SCHEMA,
  getCausePageContent,
  getLiveCause,
  getVisibleCauses,
  GUARDIANS_OF_THE_GREEN_BREADCRUMB_SCHEMA,
  GUARDIANS_OF_THE_GREEN_DONATE_SCHEMA,
  GUARDIANS_OF_THE_GREEN_FAQ_SCHEMA,
  GUARDIANS_OF_THE_GREEN_NGO_SCHEMA,
  GUARDIANS_OF_THE_GREEN_WEBPAGE_SCHEMA,
  isCauseMuted,
  PAWSITIVE_PROTECTORS_BREADCRUMB_SCHEMA,
  PAWSITIVE_PROTECTORS_DONATE_SCHEMA,
  PAWSITIVE_PROTECTORS_FAQ_SCHEMA,
  PAWSITIVE_PROTECTORS_NGO_SCHEMA,
  PAWSITIVE_PROTECTORS_WEBPAGE_SCHEMA,
  PEHLI_CLASS_BREADCRUMB_SCHEMA,
  PEHLI_CLASS_DONATE_SCHEMA,
  PEHLI_CLASS_FAQ_SCHEMA,
  PEHLI_CLASS_NGO_SCHEMA,
  PEHLI_CLASS_WEBPAGE_SCHEMA,
  WINGS_OF_HOPE_BREADCRUMB_SCHEMA,
  WINGS_OF_HOPE_DONATE_SCHEMA,
  WINGS_OF_HOPE_FAQ_SCHEMA,
  WINGS_OF_HOPE_NGO_SCHEMA,
  WINGS_OF_HOPE_WEBPAGE_SCHEMA,
} from "@/constants";
import { absoluteMediaUrl } from "@/lib/cloudinary";

export function generateStaticParams() {
  // Muted causes stay in LIVE_CAUSES / source; omit from public export until unmuted.
  return getVisibleCauses().map((cause) => ({ slug: cause.id }));
}

type CauseShareTags = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

type CauseSeo = {
  title: string;
  description: string;
  keywords: string;
  openGraph: CauseShareTags;
  twitter: CauseShareTags;
};

/** Per-cause SEO from Sachin’s sheet — meta ≠ H1 ≠ OG/Twitter where provided. */
const CAUSE_SEO: Record<string, CauseSeo> = {
  "wings-of-hope": {
    title: "Sanitary Pad Donation Drive for Girls | Support with ₹1,500",
    description:
      "Support a sanitary pad donation or become a Cause Champion with Wings of Hope. ₹1,500 gives a girl reusable pads & menstrual health workshops. 80G tax benefits.",
    keywords:
      "menstrual health India, period poverty Delhi, girls education NGO India, Wings of Hope JWP, 80G donation, reusable sanitary kits, school attendance girls India",
    openGraph: {
      title: "Help Girls Stay in School | Support Wings of Hope",
      description:
        "Every girl deserves the chance to dream big, learn freely and build her own future. Your support can help break barriers to girls' education and bring new opportunities within reach. Be part of her journey.",
      image:
        "https://res.cloudinary.com/dcdhhylin/image/upload/f_webp,q_auto:eco,c_fill,w_1200,h_630/tgc/causes/womens-health",
      imageAlt: "Schoolgirls smiling in class helped by verified NGO JWP",
    },
    twitter: {
      title: "Keep Her in Class. Give Her Wings of Hope",
      description:
        "Her dreams shouldn't be limited by the challenges she faces today. Stand behind girls' education and help create opportunities for a brighter, more confident tomorrow. Every contribution counts.",
      image:
        "https://res.cloudinary.com/dcdhhylin/image/upload/f_webp,q_auto:eco,c_fill,w_1200,h_630/tgc/causes/womens-health",
      imageAlt: "Schoolgirls smiling in class helped by verified NGO JWP",
    },
  },
  "pehli-class": {
    title: "Sponsor a Child Education in India with Pehli Class By JWP",
    description:
      "Sponsor a child’s education with Pehli Class for just ₹1600. Help underprivileged children learn, enroll in school, and get essential resources. Donate Now",
    keywords:
      "sponsor a child India, sponsor a child's education India, out-of-school children India, bridge school Nithari, JWP education NGO, first generation learner India, school enrolment Delhi NCR, 80G donation education, PehliClass",
    openGraph: {
      title: "Every Child Deserves a First Day at School | Pehli Class",
      description:
        "A child's future can change with one opportunity to learn. Help children take their first steps towards education, discover their talents and build dreams that go beyond their circumstances. Be the reason a new journey begins.",
      image:
        "https://res.cloudinary.com/dcdhhylin/image/upload/f_auto,q_auto:eco,c_fill,w_1200,h_630/v1791954946/tgc/causes/pehli-hero",
      imageAlt:
        "Children at Mera Sahara Centre in Noida holding their Ganesha drawings",
    },
    twitter: {
      title: "Small Steps to School. Big Dreams for Life. | Pehli Class",
      description:
        "Behind every classroom door is a world of possibilities waiting to open. Help children access education, explore their creativity and take a confident step towards a brighter future. Make learning possible.",
      image:
        "https://res.cloudinary.com/dcdhhylin/image/upload/f_auto,q_auto:eco,c_fill,w_1200,h_630/v1791954946/tgc/causes/pehli-hero",
      imageAlt:
        "Children at Mera Sahara Centre in Noida holding their Ganesha drawings",
    },
  },
  "community-forest-governance": {
    title: "Tree Plantation NGO in India with ICFG  | The Giving Circle",
    description:
      "Support a tree plantation NGO in Jharkhand. Donate ₹1,000 to plant a native tree, fund 3 years of care by young Adivasi guardians, and claim 80G tax benefits.",
    keywords:
      "Guardians of the Green, tree plantation NGO India, forest rights Jharkhand, ICFG Jharkhand, native tree planting, Adivasi guardians, 80G donation forest",
    openGraph: {
      title: "Plant a Tree. Help a Community Protect Its Forests.",
      description:
        "A sapling is just the beginning of a bigger change. Support Adivasi communities in Jharkhand as they grow native trees, care for young forests and protect the land for generations to come. Let your contribution take root.",
      image:
        "https://res.cloudinary.com/dcdhhylin/image/upload/f_auto,q_auto:eco,c_fill,w_1200,h_630/v1791477372/tgc/causes/gotg-hero",
      imageAlt:
        "A young girl planting a native sapling on community forest land in Jharkhand",
    },
    twitter: {
      title: "Let Her Plant Today. Let Forests Thrive Tomorrow.",
      description:
        "Real forest protection starts with the people who call it home. Help young Adivasi guardians nurture native trees and keep Jharkhand's community forests thriving. One contribution can help grow a lasting legacy.",
      image:
        "https://res.cloudinary.com/dcdhhylin/image/upload/f_auto,q_auto:eco,c_fill,w_1200,h_630/v1791477372/tgc/causes/gotg-hero",
      imageAlt:
        "A young girl planting a native sapling on community forest land in Jharkhand",
    },
  },
  "pawsitive-protectors": {
    title: "Donate to Street Animal Welfare NGO | Pawsitive Protectors",
    description:
      "Support Pawsitive Protectors, a dedicated animal welfare NGO working for street animal welfare and dog rescue. Donate to our animal shelter today.",
    keywords:
      "street dog welfare NGO India, animal welfare NGO, rabies vaccination India, Animal Care NGO, stray dog care India, 80G animal welfare donation, Pawsitive Protectors",
    openGraph: {
      title: "Pawsitive Protectors: Building Rabies-Free Neighbourhoods",
      description:
        "Help vaccinate, deworm and protect street dogs with reflective collars—so animals and neighbourhoods can live safer, together.",
      image:
        "https://res.cloudinary.com/dcdhhylin/image/upload/f_auto,q_auto:eco,c_fill,w_1200,h_630/v1791894448/tgc/causes/pawsitive-hero",
      imageAlt:
        "A street dog resting outdoors, cared for through Animal Care’s Pawsitive Protectors work",
    },
    twitter: {
      title: "Pawsitive Protectors: Building Rabies-Free Neighbourhoods",
      description:
        "Help vaccinate, deworm and protect street dogs with reflective collars—so animals and neighbourhoods can live safer, together.",
      image:
        "https://res.cloudinary.com/dcdhhylin/image/upload/f_auto,q_auto:eco,c_fill,w_1200,h_630/v1791894448/tgc/causes/pawsitive-hero",
      imageAlt:
        "A street dog resting outdoors, cared for through Animal Care’s Pawsitive Protectors work",
    },
  },
  "bowls-of-hope": {
    title: "Fill a Bowl. Speed a Recovery | Bowls of Hope",
    description:
      "Animals healing at the Animal Care Shelter need nutritious food every day. Bowls of Hope keeps their bowls full. Donate or champion the cause.",
    keywords:
      "animal shelter feeding Delhi, Animal Care Bowls of Hope, recovery meals for street dogs, animal welfare NGO India, 80G animal donation, summer water bowls Delhi NCR",
    openGraph: {
      title: "Fill a Bowl. Speed a Recovery | Bowls of Hope",
      description:
        "Animals healing at the Animal Care Shelter need nutritious food every day. Bowls of Hope keeps their bowls full. Donate or champion the cause.",
      image: "",
      imageAlt: "",
    },
    twitter: {
      title: "Fill a Bowl. Speed a Recovery | Bowls of Hope",
      description:
        "Animals healing at the Animal Care Shelter need nutritious food every day. Bowls of Hope keeps their bowls full. Donate or champion the cause.",
      image: "",
      imageAlt: "",
    },
  },
  "brick-by-brick": {
    title: "Lay a Brick. Raise a Wall | Brick by Brick",
    description:
      "Animal Care is building Shukrana in Gurugram — a shelter and hospital for street animals. Every ₹10 lays one brick in the boundary wall. Donate or champion the cause.",
    keywords:
      "Shukrana Animal Care Centre, animal shelter Gurugram, sponsor a brick India, Animal Care Sector 78, street animal hospital Gurgaon, 80G animal welfare donation",
    openGraph: {
      title: "Lay a Brick. Raise a Wall | Brick by Brick",
      description:
        "Animal Care is building Shukrana in Gurugram — a shelter and hospital for street animals. Every ₹10 lays one brick in the boundary wall. Donate or champion the cause.",
      image: "",
      imageAlt: "",
    },
    twitter: {
      title: "Lay a Brick. Raise a Wall | Brick by Brick",
      description:
        "Animal Care is building Shukrana in Gurugram — a shelter and hospital for street animals. Every ₹10 lays one brick in the boundary wall. Donate or champion the cause.",
      image: "",
      imageAlt: "",
    },
  },
  "flood-animal-rescue": {
    title: "Donate for Flood Animal Rescue in India | Rescue on Call",
    description:
      "Donate for emergency animal rescue during floods in India. Animal Care's Rescue on Call pulls animals out of flood zones, treats them and shelters them.",
    keywords:
      "flood animal rescue India, Uttarakhand animal welfare, emergency pet rescue flood India, disaster animal relief NGO, Animal Care Uttarakhand Punjab, flood relief donation",
    openGraph: {
      title: "Donate for Flood Animal Rescue in India | Rescue on Call",
      description:
        "Donate for emergency animal rescue during floods in India. Animal Care's Rescue on Call pulls animals out of flood zones, treats them and shelters them.",
      image: "",
      imageAlt: "",
    },
    twitter: {
      title: "Donate for Flood Animal Rescue in India | Rescue on Call",
      description:
        "Donate for emergency animal rescue during floods in India. Animal Care's Rescue on Call pulls animals out of flood zones, treats them and shelters them.",
      image: "",
      imageAlt: "",
    },
  },
};

function causeOgImageUrl(src: string) {
  return absoluteMediaUrl(src, { width: 1200, height: 630, crop: "fill" });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cause = getLiveCause(slug);
  if (!cause) {
    return { title: "Live Cause | The Giving Circle" };
  }

  const fallbackImage = causeOgImageUrl(cause.src);
  const seo = CAUSE_SEO[slug] ?? {
    title: `${cause.title} | The Giving Circle`,
    description: cause.summary,
    keywords: `${cause.category} NGO India, donate ${cause.category.toLowerCase()}, The Giving Circle`,
    openGraph: {
      title: `${cause.title} | The Giving Circle`,
      description: cause.summary,
      image: fallbackImage,
      imageAlt: cause.alt,
    },
    twitter: {
      title: `${cause.title} | The Giving Circle`,
      description: cause.summary,
      image: fallbackImage,
      imageAlt: cause.alt,
    },
  };

  const ogImage = seo.openGraph.image || fallbackImage;
  const ogAlt = seo.openGraph.imageAlt || cause.alt;
  const twImage = seo.twitter.image || fallbackImage;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: `https://www.thegivingcircle.in/causes/${slug}/`,
    },
    openGraph: {
      title: seo.openGraph.title,
      description: seo.openGraph.description,
      url: `https://www.thegivingcircle.in/causes/${slug}/`,
      siteName: "The Giving Circle",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogAlt,
        },
      ],
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.twitter.title,
      description: seo.twitter.description,
      images: [twImage],
    },
    robots:
      process.env.NEXT_PUBLIC_SITE_ENV === "staging"
        ? {
            index: false,
            follow: false,
            nocache: true,
            googleBot: {
              index: false,
              follow: false,
              noimageindex: true,
            },
          }
        : {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              "max-snippet": -1,
              "max-image-preview": "large",
            },
          },
  };
}

export default async function CauseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cause = getLiveCause(slug);
  if (!cause || isCauseMuted(cause.id)) notFound();

  const pageContent = getCausePageContent(cause.id);
  if (!pageContent) notFound();

  // Per-cause SEO sheet: five separate scripts (never one @graph).
  if (slug === "wings-of-hope") {
    return (
      <>
        <JsonLd data={{ ...WINGS_OF_HOPE_NGO_SCHEMA }} />
        <JsonLd data={{ ...WINGS_OF_HOPE_DONATE_SCHEMA }} />
        <JsonLd data={{ ...WINGS_OF_HOPE_BREADCRUMB_SCHEMA }} />
        <JsonLd data={{ ...WINGS_OF_HOPE_WEBPAGE_SCHEMA }} />
        <JsonLd data={{ ...WINGS_OF_HOPE_FAQ_SCHEMA }} />
        <CauseDetailTemplate content={pageContent} />
      </>
    );
  }

  if (slug === "pehli-class") {
    return (
      <>
        <JsonLd data={{ ...PEHLI_CLASS_NGO_SCHEMA }} />
        <JsonLd data={{ ...PEHLI_CLASS_DONATE_SCHEMA }} />
        <JsonLd data={{ ...PEHLI_CLASS_BREADCRUMB_SCHEMA }} />
        <JsonLd data={{ ...PEHLI_CLASS_WEBPAGE_SCHEMA }} />
        <JsonLd data={{ ...PEHLI_CLASS_FAQ_SCHEMA }} />
        <CauseDetailTemplate content={pageContent} />
      </>
    );
  }

  if (slug === "community-forest-governance") {
    return (
      <>
        <JsonLd data={{ ...GUARDIANS_OF_THE_GREEN_NGO_SCHEMA }} />
        <JsonLd data={{ ...GUARDIANS_OF_THE_GREEN_DONATE_SCHEMA }} />
        <JsonLd data={{ ...GUARDIANS_OF_THE_GREEN_BREADCRUMB_SCHEMA }} />
        <JsonLd data={{ ...GUARDIANS_OF_THE_GREEN_WEBPAGE_SCHEMA }} />
        <JsonLd data={{ ...GUARDIANS_OF_THE_GREEN_FAQ_SCHEMA }} />
        <CauseDetailTemplate content={pageContent} />
      </>
    );
  }

  if (slug === "pawsitive-protectors") {
    return (
      <>
        <JsonLd data={{ ...PAWSITIVE_PROTECTORS_NGO_SCHEMA }} />
        <JsonLd data={{ ...PAWSITIVE_PROTECTORS_DONATE_SCHEMA }} />
        <JsonLd data={{ ...PAWSITIVE_PROTECTORS_BREADCRUMB_SCHEMA }} />
        <JsonLd data={{ ...PAWSITIVE_PROTECTORS_WEBPAGE_SCHEMA }} />
        <JsonLd data={{ ...PAWSITIVE_PROTECTORS_FAQ_SCHEMA }} />
        <CauseDetailTemplate content={pageContent} />
      </>
    );
  }

  if (slug === "bowls-of-hope") {
    return (
      <>
        <JsonLd data={{ ...BOWLS_OF_HOPE_NGO_SCHEMA }} />
        <JsonLd data={{ ...BOWLS_OF_HOPE_DONATE_SCHEMA }} />
        <JsonLd data={{ ...BOWLS_OF_HOPE_BREADCRUMB_SCHEMA }} />
        <JsonLd data={{ ...BOWLS_OF_HOPE_WEBPAGE_SCHEMA }} />
        <JsonLd data={{ ...BOWLS_OF_HOPE_FAQ_SCHEMA }} />
        <CauseDetailTemplate content={pageContent} />
      </>
    );
  }

  if (slug === "brick-by-brick") {
    return (
      <>
        <JsonLd data={{ ...BRICK_BY_BRICK_NGO_SCHEMA }} />
        <JsonLd data={{ ...BRICK_BY_BRICK_DONATE_SCHEMA }} />
        <JsonLd data={{ ...BRICK_BY_BRICK_BREADCRUMB_SCHEMA }} />
        <JsonLd data={{ ...BRICK_BY_BRICK_WEBPAGE_SCHEMA }} />
        <JsonLd data={{ ...BRICK_BY_BRICK_FAQ_SCHEMA }} />
        <CauseDetailTemplate content={pageContent} />
      </>
    );
  }

  return <CauseDetailTemplate content={pageContent} />;
}
