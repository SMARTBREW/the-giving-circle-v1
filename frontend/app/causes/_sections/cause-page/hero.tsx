import Link from "next/link";
import {
  BadgePercent,
  Building2,
  Calendar,
  ClipboardCheck,
  Dog,
  FileCheck2,
  FileText,
  Globe2,
  HeartHandshake,
  LockKeyhole,
  ShieldCheck,
  Star,
} from "lucide-react";
import CldImage from "@/components/cld-image";
import CtaButton from "@/components/cta-button";
import FadeInSection from "@/components/fade-in-section";
import type { CausePageHeroContent } from "@/constants/cause-page";
import { SEGOE_UI_CLASS } from "@/constants";
import { PAGE_HERO_BLEED } from "@/lib/page-hero-layout";

const TRUST_ICONS = {
  verified: ShieldCheck,
  tax: BadgePercent,
  supporters: HeartHandshake,
  secure: LockKeyhole,
  urn: FileCheck2,
  file: FileText,
  csr: Building2,
  fcra: Globe2,
  darpan: ClipboardCheck,
  calendar: Calendar,
  dog: Dog,
} as const;

function InstagramGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect
        x="2.75"
        y="2.75"
        width="18.5"
        height="18.5"
        rx="5.25"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.35" cy="6.65" r="1.15" fill="currentColor" />
    </svg>
  );
}

/** Scalloped seal from champions assets, solid Circle Green + white check. */
function VerifiedSeal({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center sm:h-9 sm:w-9 lg:h-10 lg:w-10 ${className}`}
    >
      <svg viewBox="0 0 22 21" fill="none" className="h-full w-full">
        <path
          d="M22 10.49L19.56 7.7L19.9 4.01L16.29 3.19L14.4 0L11 1.46L7.6 0L5.71 3.19L2.1 4L2.44 7.7L0 10.49L2.44 13.28L2.1 16.98L5.71 17.8L7.6 21L11 19.53L14.4 20.99L16.29 17.8L19.9 16.98L19.56 13.29L22 10.49Z"
          fill="var(--color-circle)"
        />
      </svg>
      <svg
        viewBox="0 0 12 9"
        fill="none"
        className="absolute top-1/2 left-1/2 h-3 w-4 -translate-x-1/2 -translate-y-1/2 sm:h-3.5 sm:w-[1.125rem]"
      >
        <path
          d="M3.8 5.88L1.48 3.55L0 5.04L3.8 8.85L11.14 1.49L9.66 0L3.8 5.88Z"
          fill="#FFFFFF"
        />
      </svg>
    </span>
  );
}

/** Hatched placeholder until campaign media is supplied. */
function MediaSlot({
  label,
  caption,
  className = "",
}: {
  label: string;
  caption?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1.25rem] border border-line bg-[repeating-linear-gradient(-45deg,#eef2f2,#eef2f2_8px,#e8f4f8_8px,#e8f4f8_16px)] sm:rounded-[1.5rem] lg:rounded-[2rem] ${className}`}
    >
      <span
        className={`${SEGOE_UI_CLASS} absolute inset-0 flex items-center justify-center px-4 text-center text-[0.8125rem] font-semibold leading-5 text-subhead sm:text-[0.875rem]`}
      >
        {label}
      </span>
      {caption ? (
        <span
          className={`${SEGOE_UI_CLASS} absolute right-2.5 bottom-2.5 rounded-full bg-[rgba(28,36,38,0.72)] px-2.5 py-1 text-[0.6875rem] font-medium leading-none text-white sm:right-3 sm:bottom-3 sm:px-3 sm:py-1.5 sm:text-[0.75rem]`}
        >
          {caption}
        </span>
      ) : null}
    </div>
  );
}

function CampaignLogo({
  src,
  wide = false,
}: {
  src: string | null;
  wide?: boolean;
}) {
  if (wide) {
    return (
      <span className="relative h-12 w-[8.25rem] shrink-0 overflow-hidden rounded-[0.75rem] bg-white sm:h-12 sm:w-[8.25rem]">
        {src ? (
          <CldImage
            src={src}
            alt=""
            fill
            sizes="132px"
            className="object-contain"
          />
        ) : null}
      </span>
    );
  }

  return (
    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[repeating-linear-gradient(-45deg,#eef2f2,#eef2f2_4px,#e8f4f8_4px,#e8f4f8_8px)] sm:h-12 sm:w-12 lg:h-14 lg:w-14">
      {src ? (
        <CldImage src={src} alt="" fill sizes="56px" className="object-cover" />
      ) : null}
    </span>
  );
}

export default function CausePageHero({
  content,
}: {
  content: CausePageHeroContent;
}) {
  const {
    category,
    title,
    orgLine,
    orgName,
    tagline,
    pitch,
    vetting,
    chips,
    primaryCta,
    secondaryCta,
    instagram,
    campaignLogo,
    media,
    stickyDonate,
    trustStrip,
  } = content;
  const strip = trustStrip ?? [];

  return (
    <>
      <section
        className={`relative flex min-h-0 w-full flex-col overflow-x-hidden bg-[var(--Blue-Tint,#eaf4f8)] pb-[4.75rem] sm:pb-[5.25rem] lg:min-h-dvh lg:pb-0 [@media(max-height:56rem)]:lg:min-h-0 ${PAGE_HERO_BLEED}`}
      >
        {/* Top-aligned (not vertically centered) so the block sits higher under the header */}
        <div className="mx-auto flex h-full w-full max-w-[90rem] flex-1 flex-col gap-6 px-4 pt-3 pb-5 sm:gap-7 sm:px-8 sm:pt-4 sm:pb-6 md:gap-8 md:px-10 md:pt-5 md:pb-8 min-[56.25rem]:flex-row min-[56.25rem]:items-stretch min-[56.25rem]:justify-center min-[56.25rem]:gap-6 min-[56.25rem]:px-10 min-[56.25rem]:pt-3 min-[56.25rem]:pb-8 lg:gap-8 lg:px-12 lg:pt-2 lg:pb-5 min-[90rem]:gap-14 min-[90rem]:px-[6.25rem] min-[90rem]:pt-1 min-[90rem]:pb-5">
          <FadeInSection className="flex min-h-0 w-full min-w-0 flex-col min-[56.25rem]:w-[min(100%,22rem)] min-[56.25rem]:shrink min-[56.25rem]:flex-none lg:w-[min(100%,32rem)] min-[90rem]:w-[36rem]">
            <p
              className={`${SEGOE_UI_CLASS} text-[0.6875rem] font-bold leading-4 tracking-[0.08em] uppercase text-giving-red sm:text-[0.75rem] sm:leading-5 md:text-[0.8125rem]`}
            >
              {category}
            </p>

            <h1 className="mt-2.5 w-full font-georgia text-[1.875rem] font-bold leading-[2.375rem] tracking-[0.01em] text-heading sm:mt-3 sm:text-[2.25rem] sm:leading-[2.875rem] md:text-[2.5rem] md:leading-[3.125rem] min-[56.25rem]:text-[1.875rem] min-[56.25rem]:leading-[2.375rem] lg:mt-3 lg:text-[clamp(1.875rem,3.2dvh,2.5rem)] lg:leading-[clamp(2.375rem,4dvh,3.125rem)] min-[90rem]:text-[2.75rem] min-[90rem]:leading-[3.375rem]">
              {title.split("\n").map((line, index) => (
                <span key={`${line}-${index}`}>
                  {index > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </h1>

            <p
              className={`${SEGOE_UI_CLASS} mt-3 text-[0.9375rem] font-normal leading-6 tracking-normal text-subhead sm:mt-3.5 sm:text-[1rem] min-[56.25rem]:text-[0.9375rem] lg:mt-3.5 lg:text-[1rem]`}
            >
              {orgLine}{" "}
              <span className="font-bold text-heading">
                {orgName}
              </span>
            </p>

            <p className="mt-3.5 font-georgia text-[1.25rem] font-normal leading-7 tracking-normal italic text-circle sm:mt-4 sm:text-[1.375rem] sm:leading-8 md:text-[1.5rem] md:leading-9 min-[56.25rem]:text-[1.1875rem] min-[56.25rem]:leading-7 lg:mt-4 lg:text-[clamp(1.25rem,2.4dvh,1.75rem)] lg:leading-[clamp(1.75rem,3dvh,2.25rem)]">
              {tagline}
            </p>

            <p
              className={`${SEGOE_UI_CLASS} mt-3.5 w-full max-w-[36rem] text-[1rem] font-normal leading-6 tracking-normal text-subhead sm:mt-4 sm:text-[1.0625rem] sm:leading-7 md:text-[1.125rem] min-[56.25rem]:max-w-none min-[56.25rem]:text-[0.9375rem] min-[56.25rem]:leading-6 lg:mt-4 lg:text-[clamp(1rem,1.8dvh,1.125rem)] lg:leading-7`}
            >
              {pitch}
            </p>

            {chips.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-2.5">
                {chips.map((chip) => (
                  <li
                    key={chip}
                    className={`${SEGOE_UI_CLASS} rounded-full border border-line bg-white px-3 py-1.5 text-[0.75rem] font-semibold leading-none text-heading sm:text-[0.8125rem]`}
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            ) : null}

            {vetting ? (
              <Link
                href={vetting.href}
                className="mt-4 flex w-full items-start gap-2.5 rounded-[0.875rem] border border-line bg-white p-3 shadow-card transition-[border-color,box-shadow] hover:border-circle sm:mt-5 sm:items-center sm:gap-3 sm:rounded-[1rem] sm:p-3.5 min-[56.25rem]:mt-4 min-[56.25rem]:p-3 lg:mt-5"
              >
                <VerifiedSeal />
                <span
                  className={`${SEGOE_UI_CLASS} min-w-0 text-[0.8125rem] leading-5 tracking-normal sm:text-[0.875rem] min-[56.25rem]:text-[0.8125rem] lg:text-[0.875rem]`}
                >
                  <span className="font-bold text-circle">
                    {vetting.title}
                  </span>{" "}
                  <span className="font-normal text-subhead">
                    {vetting.body}{" "}
                  </span>
                  <span className="font-semibold text-circle">
                    {vetting.ctaLabel} →
                  </span>
                </span>
              </Link>
            ) : null}

            <div className="mt-4 flex w-full flex-col gap-2.5 sm:mt-5 sm:flex-row sm:gap-2.5 min-[56.25rem]:mt-4.5 lg:mt-5 lg:gap-3">
              <CtaButton
                href={primaryCta.href}
                smoothScroll
                wrap
                className="min-h-11 h-auto min-w-0 flex-1 rounded-full px-3 py-2.5 !text-[0.8125rem] sm:min-h-12 sm:px-3 sm:!text-[0.8125rem] min-[56.25rem]:!text-[0.75rem] lg:px-4 lg:!text-[0.8125rem] min-[90rem]:px-5 min-[90rem]:!text-[0.875rem]"
                labelClassName="font-bold"
              >
                {primaryCta.label}
              </CtaButton>
              <CtaButton
                href={secondaryCta.href}
                wrap
                className="min-h-11 h-auto min-w-0 flex-1 !rounded-full !border-transparent !bg-giving-red px-3 py-2.5 !text-[0.8125rem] !text-white sm:min-h-12 sm:px-3 sm:!text-[0.8125rem] min-[56.25rem]:!text-[0.75rem] lg:px-4 lg:!text-[0.8125rem] min-[90rem]:px-5 min-[90rem]:!text-[0.875rem]"
                labelClassName="gap-1.5 font-bold"
              >
                <Star className="h-3.5 w-3.5 shrink-0 fill-current sm:h-3.5 sm:w-3.5" aria-hidden />
                {secondaryCta.label}
              </CtaButton>
            </div>

            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-3 self-start sm:mt-5 min-[56.25rem]:mt-5 lg:mt-6"
            >
              <CampaignLogo src={campaignLogo.src} wide={campaignLogo.wide} />
              <span className="min-w-0">
                <span
                  className={`${SEGOE_UI_CLASS} flex items-center gap-1.5 text-[0.8125rem] font-normal leading-5 text-subhead`}
                >
                  <InstagramGlyph className="h-3.5 w-3.5 shrink-0 text-heading" />
                  {instagram.label}
                </span>
                <span
                  className={`${SEGOE_UI_CLASS} mt-0.5 block break-all text-[0.9375rem] font-bold leading-5 text-heading sm:break-normal`}
                >
                  {instagram.handle}
                </span>
              </span>
            </a>
          </FadeInSection>

          <FadeInSection className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] shrink-0 overflow-hidden rounded-[1.25rem] sm:max-w-[26rem] sm:rounded-[1.5rem] md:max-w-[28rem] min-[56.25rem]:mx-0 min-[56.25rem]:aspect-auto min-[56.25rem]:h-full min-[56.25rem]:min-h-[min(31rem,62dvh)] min-[56.25rem]:w-[min(44%,24rem)] min-[56.25rem]:max-w-none min-[56.25rem]:self-stretch lg:min-h-[min(34rem,66dvh)] lg:w-[min(46%,32rem)] lg:rounded-[2rem] min-[90rem]:min-h-[min(37rem,calc(100dvh-10rem))] min-[90rem]:w-[36rem]">
            {media.src ? (
              <div className="relative h-full min-h-[15rem] w-full overflow-hidden rounded-[1.25rem] bg-heading sm:min-h-[17rem] sm:rounded-[1.5rem] min-[56.25rem]:absolute min-[56.25rem]:inset-0 min-[56.25rem]:min-h-0 lg:rounded-[2rem]">
                <CldImage
                  src={media.src}
                  alt={media.alt}
                  fill
                  priority
                  format="webp"
                  quality={40}
                  sizes="(max-width: 639px) min(100vw - 2rem, 22rem), (max-width: 1023px) 420px, 32rem"
                  className="object-cover"
                />
                <span
                  className={`${SEGOE_UI_CLASS} absolute right-2.5 bottom-2.5 rounded-full bg-[rgba(28,36,38,0.72)] px-2.5 py-1 text-[0.6875rem] font-medium leading-none text-white sm:right-3 sm:bottom-3 sm:px-3 sm:py-1.5 sm:text-[0.75rem]`}
                >
                  {media.caption}
                </span>
              </div>
            ) : (
              <MediaSlot
                label="Hero photo slot"
                caption={media.caption}
                className="h-full min-h-[15rem] w-full sm:min-h-[17rem]"
              />
            )}
          </FadeInSection>
        </div>

        {strip.length > 0 ? (
          <div className="mx-auto w-full max-w-[90rem] px-4 pb-8 sm:px-8 sm:pb-10 md:px-10 min-[56.25rem]:px-10 min-[56.25rem]:pb-12 lg:px-12 lg:pb-14 min-[90rem]:px-[7rem] min-[90rem]:pb-16">
            <ul
              className={`mx-auto grid w-full max-w-[84rem] grid-cols-1 overflow-hidden rounded-[0.875rem] border border-line bg-white sm:grid-cols-2 sm:rounded-[1rem] ${
                strip.length >= 6
                  ? "lg:grid-cols-6"
                  : strip.length === 4
                    ? "lg:grid-cols-4"
                    : "lg:grid-cols-5"
              }`}
            >
              {strip.map((item, index) => {
                const Icon = TRUST_ICONS[item.icon];
                const isLast = index === strip.length - 1;
                const oddCount = strip.length % 2 === 1;
                const inner = (
                  <>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-tint text-circle sm:h-10 sm:w-10">
                      <Icon
                        className="h-[1.125rem] w-[1.125rem] sm:h-5 sm:w-5"
                        aria-hidden
                      />
                    </span>
                    <span
                      className={`${SEGOE_UI_CLASS} min-w-0 text-balance text-center text-[0.8125rem] font-bold leading-5 tracking-normal text-heading sm:text-[0.875rem] sm:leading-5 lg:text-[0.9375rem]`}
                    >
                      {item.title}
                    </span>
                  </>
                );

                return (
                  <li
                    key={item.title}
                    className={`flex min-h-12 items-center justify-center px-3 py-4 sm:min-h-[5.5rem] sm:px-4 sm:py-5 lg:min-h-[6rem] lg:px-4 ${
                      index > 0 ? "border-t border-line" : ""
                    } ${index % 2 === 1 ? "sm:border-l sm:border-line" : ""} ${
                      index >= 2 ? "sm:border-t sm:border-line" : "sm:border-t-0"
                    } ${
                      isLast && oddCount
                        ? "sm:col-span-2 lg:col-span-1"
                        : ""
                    } ${
                      index > 0
                        ? "lg:border-t-0 lg:border-l lg:border-line"
                        : "lg:border-t-0"
                    }`}
                  >
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="flex min-w-0 flex-col items-center gap-2 transition-opacity hover:opacity-80 sm:gap-2.5"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <div className="flex min-w-0 flex-col items-center gap-2 sm:gap-2.5">
                        {inner}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </section>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] sm:px-6 lg:hidden [@media(hover:hover)_and_(pointer:fine)]:hidden">
        <CtaButton
          href={stickyDonate.href}
          smoothScroll
          wrap
          className="min-h-12 h-auto w-full !rounded-lg px-3 py-3 !text-[0.875rem] sm:min-h-14 sm:px-4 sm:!text-[1rem]"
          labelClassName="font-bold"
        >
          {stickyDonate.label}
        </CtaButton>
      </div>
    </>
  );
}
