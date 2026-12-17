export { InterFont, InstrumentSerif, PoppinsFont, SatoshiBold } from "./fonts";
export { CAUSES_PAGE, CAUSE_FILTER_ALL } from "./causes";
export {
  CAUSES_LIST_INTRO,
  CAUSES_REACH,
  CAUSES_CTA,
  CAUSE_CATEGORY_CARDS,
  LIVE_CAUSES,
  MUTED_CAUSE_IDS,
  isCauseMuted,
  getVisibleCauses,
  getLiveCause,
  getFeaturedCauses,
  getCauseCategories,
  toCampaignCard,
} from "./causes";
export type { LiveCause, CampaignCardData } from "./causes";
export {
  CAUSE_DETAIL_CONTENT,
  getCauseDetailContent,
} from "./cause-details";
export type { CauseDetailContent } from "./cause-details";

/** @deprecated Prefer CAUSE_CATEGORY_CARDS   kept for existing home imports during rename. */
export { CAUSE_CATEGORY_CARDS as CAUSE_CARDS } from "./causes";
export {
  ABOUT_WHY_WE_GATHER,
  ABOUT_OUR_STORY,
  ABOUT_CORE_VALUES_INTRO,
  ABOUT_CORE_VALUES,
  ABOUT_NUMBERS,
  ABOUT_TEAM,
  ABOUT_MISSION,
  ABOUT_VISION,
  ABOUT_VISION_CTA,
} from "./about";
export {
  STORY_ARTICLES,
  IMPACT_STORIES,
  STORIES_HERO,
  STORIES_ARTICLES_INTRO,
  STORIES_REACH,
  STORIES_CTA,
} from "./stories";
export type { StoryArticle } from "./stories";
export {
  BLOG_ARTICLES,
  BLOG_HERO,
  BLOG_ARTICLES_INTRO,
  BLOG_FILTER_ALL,
  BLOG_REACH,
  BLOG_CTA,
  getBlogArticle,
  getBlogCategories,
} from "./blog";
export type { BlogArticle, BlogSection } from "./blog";
export {
  CHAMPION_PAGE_HERO,
  CHAMPION_HOW_IT_WORKS,
  CHAMPION_CAMPAIGNS,
  CHAMPION_TRUST,
  CHAMPION_VOICES,
  CHAMPION_MEET,
  CHAMPION_CTA,
  CHAMPION_APPLY,
} from "./champion";
export type {
  ChampionTestimonial,
  ChampionApplyCauseId,
  ChampionApplyReasonId,
  ChampionApplyPresetReason,
} from "./champion";
export {
  isChampionApplyPresetReason,
  CHAMPION_APPLY_PRESET_REASONS,
} from "./champion";
export { PARTNER_APPLY } from "./partner";
export type { PartnerApplyFocusId } from "./partner";
export { CONTACT_APPLY } from "./contact";
export {
  PRIVACY_PAGE,
  PRIVACY_INTRO,
  PRIVACY_SECTIONS,
} from "./privacy";
export type { PrivacyBlock, PrivacySection } from "./privacy";
export {
  TERMS_PAGE,
  TERMS_INTRO,
  TERMS_SECTIONS,
} from "./terms";
export type { TermsBlock, TermsSection } from "./terms";
export {
  NGOS_PAGE,
  NGOS_CAUSES,
  NGOS_CITIES,
  NGOS_GUIDES,
  NGOS_TRUST,
  NGOS_FAQS,
  NGOS_CITY_DELHI,
  NGOS_CITY_GURUGRAM,
  NGOS_CITY_NOIDA,
  NGOS_CITY_FARIDABAD,
} from "./ngos";
export type { NgosCityPage, NgosIconName } from "./ngos";
export {
  getCausePageContent,
} from "./cause-page";
export type { CausePageContent } from "./cause-page";
export {
  CAUSE_SECTION,
  WINGS_SECTION,
  WINGS_OF_HOPE_HERO,
  WINGS_OF_HOPE_ABOUT,
  WINGS_OF_HOPE_THEORY,
  WINGS_OF_HOPE_HOW,
  WINGS_OF_HOPE_VOICES,
  WINGS_OF_HOPE_SUPPORT,
  WINGS_OF_HOPE_PARTNER_ABOUT,
  WINGS_OF_HOPE_VETTING,
  WINGS_OF_HOPE_IMPACT,
  WINGS_OF_HOPE_LEARN,
  WINGS_OF_HOPE_FAQS,
  WINGS_OF_HOPE_CTA,
  WINGS_OF_HOPE_EXPLORE,
} from "./wings-of-hope";
export {
  PAWSITIVE_PROTECTORS_HERO,
  PAWSITIVE_PROTECTORS_ABOUT,
  PAWSITIVE_PROTECTORS_THEORY,
  PAWSITIVE_PROTECTORS_HOW,
  PAWSITIVE_PROTECTORS_VOICES,
  PAWSITIVE_PROTECTORS_SUPPORT,
  PAWSITIVE_PROTECTORS_VETTING,
  PAWSITIVE_PROTECTORS_IMPACT,
  PAWSITIVE_PROTECTORS_LEARN,
  PAWSITIVE_PROTECTORS_FAQS,
  PAWSITIVE_PROTECTORS_CTA,
} from "./pawsitive-protectors";
export {
  PEHLI_CLASS_HERO,
  PEHLI_CLASS_ABOUT,
  PEHLI_CLASS_THEORY,
  PEHLI_CLASS_HOW,
  PEHLI_CLASS_VOICES,
  PEHLI_CLASS_SUPPORT,
  PEHLI_CLASS_VETTING,
  PEHLI_CLASS_IMPACT,
  PEHLI_CLASS_LEARN,
  PEHLI_CLASS_FAQS,
  PEHLI_CLASS_CTA,
} from "./pehli-class";
export {
  BOWLS_OF_HOPE_HERO,
  BOWLS_OF_HOPE_ABOUT,
  BOWLS_OF_HOPE_THEORY,
  BOWLS_OF_HOPE_HOW,
  BOWLS_OF_HOPE_VOICES,
  BOWLS_OF_HOPE_SUPPORT,
  BOWLS_OF_HOPE_VETTING,
  BOWLS_OF_HOPE_IMPACT,
  BOWLS_OF_HOPE_LEARN,
  BOWLS_OF_HOPE_FAQS,
  BOWLS_OF_HOPE_CTA,
} from "./bowls-of-hope";
export {
  BRICK_BY_BRICK_HERO,
  BRICK_BY_BRICK_ABOUT,
  BRICK_BY_BRICK_THEORY,
  BRICK_BY_BRICK_HOW,
  BRICK_BY_BRICK_VOICES,
  BRICK_BY_BRICK_SUPPORT,
  BRICK_BY_BRICK_VETTING,
  BRICK_BY_BRICK_IMPACT,
  BRICK_BY_BRICK_LEARN,
  BRICK_BY_BRICK_FAQS,
  BRICK_BY_BRICK_CTA,
} from "./brick-by-brick";
export {
  SITE_FAQS,
  ALL_FAQS,
  FAQ_ITEMS,
  FAQS_PAGE,
  ABOUT_FAQS,
  CHAMPION_FAQS,
  CHAMPION_PAGE_FAQ_ITEMS,
  VOLUNTEER_FAQS,
  PARTNER_FAQS,
  faqsByIds,
  getFaq,
} from "./faqs";
export type { FaqEntry, FaqLink, SiteFaqId } from "./faqs";
export {
  ORGANIZATION_SCHEMA,
  WEBSITE_SCHEMA,
  CHAMPION_WEBPAGE_SCHEMA,
  CHAMPION_BREADCRUMB_SCHEMA,
  CAUSES_COLLECTION_PAGE_SCHEMA,
  CAUSES_ITEM_LIST_SCHEMA,
  CAUSES_BREADCRUMB_SCHEMA,
} from "./schema";
export {
  WINGS_OF_HOPE_NGO_SCHEMA,
  WINGS_OF_HOPE_DONATE_SCHEMA,
  WINGS_OF_HOPE_BREADCRUMB_SCHEMA,
  WINGS_OF_HOPE_WEBPAGE_SCHEMA,
  WINGS_OF_HOPE_FAQ_SCHEMA,
} from "./schema-wings-of-hope";
export {
  PEHLI_CLASS_NGO_SCHEMA,
  PEHLI_CLASS_DONATE_SCHEMA,
  PEHLI_CLASS_BREADCRUMB_SCHEMA,
  PEHLI_CLASS_WEBPAGE_SCHEMA,
  PEHLI_CLASS_FAQ_SCHEMA,
} from "./schema-pehli-class";
export {
  GUARDIANS_OF_THE_GREEN_NGO_SCHEMA,
  GUARDIANS_OF_THE_GREEN_DONATE_SCHEMA,
  GUARDIANS_OF_THE_GREEN_BREADCRUMB_SCHEMA,
  GUARDIANS_OF_THE_GREEN_WEBPAGE_SCHEMA,
  GUARDIANS_OF_THE_GREEN_FAQ_SCHEMA,
} from "./schema-guardians-of-the-green";
export {
  PAWSITIVE_PROTECTORS_NGO_SCHEMA,
  PAWSITIVE_PROTECTORS_DONATE_SCHEMA,
  PAWSITIVE_PROTECTORS_BREADCRUMB_SCHEMA,
  PAWSITIVE_PROTECTORS_WEBPAGE_SCHEMA,
  PAWSITIVE_PROTECTORS_FAQ_SCHEMA,
} from "./schema-pawsitive-protectors";
export {
  BOWLS_OF_HOPE_NGO_SCHEMA,
  BOWLS_OF_HOPE_DONATE_SCHEMA,
  BOWLS_OF_HOPE_BREADCRUMB_SCHEMA,
  BOWLS_OF_HOPE_WEBPAGE_SCHEMA,
  BOWLS_OF_HOPE_FAQ_SCHEMA,
} from "./schema-bowls-of-hope";
export {
  BRICK_BY_BRICK_NGO_SCHEMA,
  BRICK_BY_BRICK_DONATE_SCHEMA,
  BRICK_BY_BRICK_BREADCRUMB_SCHEMA,
  BRICK_BY_BRICK_WEBPAGE_SCHEMA,
  BRICK_BY_BRICK_FAQ_SCHEMA,
} from "./schema-brick-by-brick";
export {
  VOLUNTEER_PAGE_HERO,
  VOLUNTEER_HOW_IT_WORKS,
  VOLUNTEER_TRUST,
  VOLUNTEER_MEET,
  VOLUNTEER_CTA,
} from "./volunteer";
export type { CampaignCardData as ChampionCampaignCard } from "./causes";
export const SEGOE_UI_CLASS = "font-segoe";

export const NAV_ITEM_CLASS = `${SEGOE_UI_CLASS} whitespace-nowrap font-medium text-[0.8125rem] text-heading min-[90rem]:text-[1.125rem]`;

export const SITE = {
  name: "The Giving Circle",
  shortName: "TGC",
  url: "https://www.thegivingcircle.in",
  founded: 2022,
  tagline: "A Stronger Circle. A Greater Impact.",
  /** Homepage `<title>` — not the short brand name used in UI. */
  seoTitle: "Support Verified NGOs & Causes in India | The Giving Circle",
  description:
    "Connect with verified NGOs and meaningful causes across India. Support a cause, raise funds or become a Cause Champion and help create lasting social impact.",
} as const;

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/causes", label: "Live Causes" },
  { href: "/impact-stories", label: "Impact Stories" },
  { href: "/blog", label: "Blogs" },
] as const;

export const GET_INVOLVED_LINKS = [
  { href: "/become-a-cause-champion", label: "Become a Cause Champion" },
  { href: "/partner", label: "Partner as an NGO" },
  { href: "/volunteer", label: "Volunteer With Us" },
] as const;

export const FOOTER_GET_INVOLVED_LINKS = [
  ...GET_INVOLVED_LINKS,
  { href: "/ngos", label: "NGO Directory" },
] as const;

export const GET_INVOLVED_ITEM_CLASS = `${SEGOE_UI_CLASS} block font-normal text-[1rem] leading-[1.3125rem] text-heading`;

export const FOOTER_BLURB =
  "A trusted social impact platform that connects people directly with verified NGOs and meaningful causes across India.";

export const FOOTER_HEADING_CLASS = `${SEGOE_UI_CLASS} text-[1.125rem] leading-7 font-medium tracking-normal uppercase text-heading sm:text-[1.25rem] sm:leading-[1.75rem]`;

export const FOOTER_LINK_CLASS = `${SEGOE_UI_CLASS} break-words text-[1rem] leading-7 font-normal tracking-normal text-subhead`;

export const FOOTER_BLURB_CLASS = `${SEGOE_UI_CLASS} w-full text-[0.9375rem] leading-6 font-normal tracking-normal text-subhead sm:text-[1rem] sm:leading-7`;

export const FOOTER_QUICK_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/causes", label: "Live Causes" },
  { href: "/impact-stories", label: "Impact Stories" },
  { href: "/blog", label: "Blogs" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const FOOTER_CONTACT = [
  {
    type: "phone",
    href: "tel:+919810353603",
    label: "+91 98103 53603",
  },
  {
    type: "email",
    href: "mailto:hello@thegivingcircle.in",
    label: "hello@thegivingcircle.in",
  },
  {
    type: "location",
    href: "",
    label: "Gurugram, Haryana",
  },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms Of Service" },
  { href: "/sitemap.html", label: "Sitemap" },
] as const;

export const FOOTER_SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/the.giving.circle/" },
  { label: "X", href: "https://x.com/givingcircle_26" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/The-Giving-Circle/61596488626911/",
  },
] as const;

export const CHAMPION_PHOTO = "/images/cta images/24cd8db82cca8c8ff709461cd6a0ce14e96b9b3e.png";
export const CHAMPION_VIDEO = "/images/TGC_Shivi_WoH_Homepage.mp4";
export const CHAMPION_VIDEO_POSTER = "/images/champion-shivi-poster.jpg";

export const SUPPORT_CAUSE_PHOTO =
  "/images/support-cause-desktop.png";
export const SUPPORT_CAUSE_PHOTO_MOBILE =
  "/images/support-cause-mobile.png";

export const EDUCATION_PHOTO =
  "/images/causes/_shared/92db69bff355c2fc20daf700e27d23cf0f6b57dd.png";

export const SUPPORT_CAUSE_BAND = {
  src: SUPPORT_CAUSE_PHOTO,
  mobileSrc: SUPPORT_CAUSE_PHOTO_MOBILE,
  alt: "Schoolchildren in our circle, smiling together",
  title: "Your Giving Circle Can Change a Life",
  subtitle: "Help create a ripple of positive change",
  ctaLabel: "Support a Cause",
  href: "/causes",
} as const;

export const MOMENT_CARDS = [
  {
    title: "Birthday",
    body: "This birthday bring your loved ones\ntogether to support a cause\nyou\u00A0care\u00A0about.",
    ctaLabel: "Start a Birthday Fundraiser",
    iconSrc: "/images/moments/birthday-v3.png",
    href: "/champion/apply?reason=birthday",
  },
  {
    title: "Anniversary",
    body: "Celebrate your journey by giving back to a cause that matters\u00A0to\u00A0both\u00A0of\u00A0you.",
    ctaLabel: "Start an Anniversary Fundraiser",
    iconSrc: "/images/moments/anniversary-v3.png",
    href: "/champion/apply?reason=anniversary",
  },
  {
    title: "Remembrance",
    body: "Honour a loved one’s memory by giving to a cause that was close\u00A0to\u00A0their\u00A0heart.",
    ctaLabel: "Start a Remembrance Fundraiser",
    iconSrc: "/images/moments/remembrance-v3.png",
    href: "/champion/apply?reason=remembrance",
  },
] as const;

export const REACH_STATS = [
  { value: "150+", label: "Active Volunteers" },
  { value: "1000+", label: "Cause Champions" },
  { value: "80,000+", label: "Lives Impacted" },
  { value: "₹300L+", label: "Funds Mobilised" },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    title: "1. Find a Cause",
    body: "Explore\u00A0verified\u00A0causes\u00A0and\u00A0choose\u00A0one\nthat\u00A0matters\u00A0to\u00A0you.",
    iconSrc: "/images/how-it-works/find-cause-v2.png",
  },
  {
    title: "2. Choose How to Support",
    body: "Donate\u00A0to\u00A0an\u00A0NGO\u00A0or\u00A0rally\u00A0your\u00A0circle\nas\u00A0a\u00A0Cause\u00A0Champion.",
    iconSrc: "/images/how-it-works/choose-support-v2.png",
  },
  {
    title: "3. Follow the Impact",
    body: "Follow\u00A0updates\u00A0and\u00A0see\u00A0the\u00A0difference\nyour\u00A0support\u00A0creates.",
    iconSrc: "/images/how-it-works/follow-impact-v2.png",
  },
] as const;

export const VOLUNTEER_BAND = {
  eyebrow: "Volunteer for Change",
  title: "Make a Difference With Us",
  subtitle:
    "Contribute your time, skills, and energy to verified causes creating meaningful change across communities.",
  ctaLabel: "Become a Volunteer",
  href: "/volunteer",
} as const;

export const VOLUNTEERS = [
  {
    name: "Surendra Sukhraj",
    role: "Trustee - Animal Care",
    src: "/images/volunteer/surendra-sukhraj-animal-care.jpg",
    alt: "Surendra Sukhraj with a rescued dog during animal care work",
  },
  {
    name: "Radhika Sethi",
    role: "Volunteer - Wings of Hope",
    src: "/images/volunteer/radhika-sethi.jpeg",
    alt: "Radhika Sethi, volunteer with Wings of Hope",
  },
  {
    name: "Vanshu Saini",
    role: "Passionate about Animals",
    src: "/images/volunteer/vanshu-saini-animals.jpg",
    alt: "Vanshu Saini with a mountain dog in the Himalayas",
  },
  {
    name: "Ruhaan Sharma",
    role: "Nature Enthusiast",
    src: "/images/volunteer/ruhaan-sharma.png",
    alt: "Ruhaan Sharma, nature enthusiast",
  },
  // Muted for now - swap back in when ready:
  // {
  //   name: "Ayesha Mehta",
  //   role: "ngo-3",
  //   src: "/images/testmi/099e4d57b98ec71c66eb071e71b13ef69b282c7d.png",
  //   alt: "Ayesha Mehta in a clinic wearing a lab coat and stethoscope",
  // },
  // {
  //   name: "Priya Sharma",
  //   role: "ngo-1",
  //   src: "/images/testmi/953105c0d2ea2d9d1703198bae02e59fa2c87e63.png",
  //   alt: "Priya Sharma standing in a classroom in front of a chalkboard",
  // },
  // {
  //   name: "Bhushan Khurana",
  //   role: "ngo-2",
  //   src: "/images/testmi/f846f5578286c4f1943dd07a272ad57a92cd1b3a.png",
  //   alt: "Bhushan Khurana smiling at a laptop in an office",
  // },
  // {
  //   name: "Sanjay Bosu Mullick",
  //   role: "Founder - ICFG",
  //   src: "/images/volunteer/sanjay-bosu-mullick-icfg.jpg",
  //   alt: "Sanjay Bosu Mullick of ICFG",
  // },
  // {
  //   name: "Jyotsna Chatterji",
  //   role: "Founder - JWP",
  //   src: "/images/volunteer/jyotsna-chatterji-jwp.jpg",
  //   alt: "Jyotsna Chatterji of JWP speaking at an event",
  // },
] as const;

export const PARTNER_LOGOS = [
  {
    src: "/images/partners/AnimalCare-Org-Logo.png",
    alt: "AnimalCare",
  },
  {
    src: "/images/partners/PehliClass-CampaignLogo-Org-JWP.png",
    alt: "Pehli Class",
  },
  {
    src: "/images/partners/BrickByBrick-CampaignLogo-Org-AnimalCare.png",
    alt: "Brick by Brick",
  },
  {
    src: "/images/partners/WingsofHope-CampaignLogo-Org-JWP.png.png",
    alt: "Wings of Hope",
  },
  {
    src: "/images/partners/ICFG-Org-Logo.png",
    alt: "Institute of Community Forest Governance",
  },
  {
    src: "/images/partners/BowlsofHope-CampaignLogo-Org-AnimalCare.png",
    alt: "Bowls of Hope",
  },
  {
    src: "/images/partners/JWP-Org-Logo.png",
    alt: "Joint Women's Programme",
  },
  {
    src: "/images/partners/PawsitiveProtector-CampaignLogo-Org-AnimalCare.png",
    alt: "Pawsitive Protectors",
  },
] as const;

export const CHAMPION_STEPS = [
  {
    iconSrc: "/images/cta-icons/start-your-journey.png",
    title: "Start your fundraising journey",
    body: "Choose a cause and begin your Giving Circle.",
  },
  {
    iconSrc: "/images/cta-icons/invite-circle.png",
    title: "Invite your friends and colleagues",
    body: "Rally your circle and multiply your impact.",
  },
  {
    iconSrc: "/images/cta-icons/track-milestones.png",
    title: "Track every milestone",
    body: "Follow donations and campaign progress as it grows.",
  },
  {
    iconSrc: "/images/cta-icons/receive-updates.png",
    title: "Receive impact updates",
    body: "Get regular updates and stories from the communities.",
  },
] as const;

export const HOW_THE_CIRCLE_WORKS = [
  {
    title: "Cause Champions",
    body: "Individuals who pool donations with their network and fund a live cause   together, not alone.",
  },
  {
    title: "Verified NGOs",
    body: "Partners we verify, running causes in education, women’s empowerment, animal welfare, and disaster relief. Your gift reaches them directly.",
  },
  {
    title: "Young Champions",
    body: "Students leading school and college fundraising and volunteering   the next generation of our circle.",
  },
] as const;

export const MAX_PAYLOAD_SIZE = 1024 * 1024;
export const MAX_FILE_SIZE = 5 * 1024 * 1024;
export const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/webp"];
