import Link from "next/link";
import { Star } from "lucide-react";
import CldImage from "@/components/cld-image";
import PageSection from "@/components/page-section";
import type {
  CausePageCtaContent,
  CausePageExploreContent,
} from "@/constants/cause-page";
import { CAUSE_SECTION, SEGOE_UI_CLASS, getLiveCause } from "@/constants";

function ExploreCard({
  id,
  title,
  meta,
  photoLabel,
}: {
  id: string;
  title: string;
  meta: string;
  photoLabel: string;
}) {
  const cause = getLiveCause(id);
  const href = `/causes/${id}`;

  return (
    <li className="min-w-0">
      <Link
        href={href}
        className="group flex h-full flex-col overflow-hidden rounded-[0.875rem] border border-line bg-white transition-[border-color,box-shadow] hover:border-circle hover:shadow-card sm:rounded-[1rem]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[repeating-linear-gradient(-45deg,#e8f4f8,#e8f4f8_8px,#eef2f2_8px,#eef2f2_16px)]">
          {cause?.src ? (
            <CldImage
              src={cause.src}
              alt={cause.alt}
              fill
              sizes="(max-width: 767px) 92vw, (max-width: 1023px) 45vw, 28rem"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <span
              className={`${SEGOE_UI_CLASS} absolute inset-0 flex items-center justify-center px-3 text-center text-[0.75rem] font-semibold leading-5 text-subhead`}
            >
              {photoLabel}
            </span>
          )}
        </div>
        <div className="flex flex-col px-4 py-3.5 sm:px-5 sm:py-4">
          <h3
            className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-bold leading-5 tracking-normal text-heading sm:text-[1rem] sm:leading-6`}
          >
            {title}
          </h3>
          <p
            className={`${SEGOE_UI_CLASS} mt-1 text-[0.8125rem] font-normal leading-5 tracking-normal text-subhead sm:text-[0.875rem]`}
          >
            {meta}
          </p>
        </div>
      </Link>
    </li>
  );
}

function CtaCard({ cta }: { cta: CausePageCtaContent }) {
  const primaryExternal = /^https?:\/\//i.test(cta.primary.href);
  const secondaryExternal = cta.secondary
    ? /^https?:\/\//i.test(cta.secondary.href)
    : false;
  const centered = cta.layout === "center";
  const stacked = cta.layout === "stack" || centered;

  const primaryLink = (
    <Link
      href={cta.primary.href}
      {...(primaryExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`${SEGOE_UI_CLASS} inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-giving-red px-5 py-2.5 text-center text-[0.875rem] font-bold leading-snug text-white transition-opacity hover:opacity-90 sm:min-h-12 sm:px-6 sm:py-3 sm:text-[0.9375rem]`}
    >
      <Star className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden />
      {cta.primary.label}
    </Link>
  );

  const secondaryLink = cta.secondary ? (
    <Link
      href={cta.secondary.href}
      {...(secondaryExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`${SEGOE_UI_CLASS} inline-flex min-h-11 items-center justify-center rounded-full border border-[#FFFFFF] bg-transparent px-5 py-2.5 text-center text-[0.875rem] font-bold leading-snug text-white transition-colors hover:bg-white/10 sm:min-h-12 sm:px-6 sm:py-3 sm:text-[0.9375rem]`}
    >
      {cta.secondary.label}
    </Link>
  ) : null;

  const titleLines = cta.title.split("\n");

  if (stacked) {
    return (
      <div className={`flex w-full flex-col rounded-[1.25rem] bg-circle px-5 py-7 sm:rounded-[1.5rem] sm:px-7 sm:py-8 md:px-8 md:py-9 lg:rounded-[2rem] lg:px-10 lg:py-10 min-[90rem]:px-12 min-[90rem]:py-12 ${centered ? "items-center text-center" : "items-stretch"}`}>
        <h2 className="w-full text-balance font-georgia text-[1.5rem] font-bold leading-8 tracking-normal text-white sm:text-[1.75rem] sm:leading-9 md:text-[1.875rem] lg:text-[2.125rem] lg:leading-[2.5rem] min-[90rem]:text-[2.5rem] min-[90rem]:leading-[3rem]">
          {titleLines.map((line, index) => (
            <span key={`${line.slice(0, 24)}-${index}`}>
              {index > 0 ? <br /> : null}
              {line}
            </span>
          ))}
        </h2>
        <p
          className={`${SEGOE_UI_CLASS} mt-2.5 w-full text-[0.875rem] font-normal leading-6 text-white sm:mt-3 sm:text-[0.9375rem] sm:leading-6 md:text-[1rem] md:leading-7 ${centered ? "max-w-[42rem]" : ""}`}
        >
          {cta.body}
        </p>
        <div
          className={`mt-6 flex w-full flex-col items-center gap-2.5 sm:mt-7 sm:gap-3 ${centered ? "sm:flex-row sm:justify-center" : ""}`}
        >
          {primaryLink}
          {secondaryLink}
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-6 rounded-[1.25rem] bg-circle px-5 py-7 sm:gap-7 sm:rounded-[1.5rem] sm:px-7 sm:py-8 md:flex-row md:items-center md:justify-between md:gap-10 md:px-8 md:py-9 lg:rounded-[2rem] lg:px-10 lg:py-10 min-[90rem]:px-12 min-[90rem]:py-12">
      <div className="min-w-0 flex-1">
        <h2 className="font-georgia text-[1.5rem] font-bold leading-8 tracking-normal text-white sm:text-[1.75rem] sm:leading-9 md:text-[1.875rem] lg:text-[2.125rem] lg:leading-[2.5rem] min-[90rem]:text-[2.5rem] min-[90rem]:leading-[3rem]">
          {titleLines.map((line, index) => (
            <span key={`${line.slice(0, 24)}-${index}`}>
              {index > 0 ? <br /> : null}
              {line}
            </span>
          ))}
        </h2>
        <p
          className={`${SEGOE_UI_CLASS} mt-2.5 max-w-[42rem] text-[0.875rem] font-normal leading-6 text-white sm:mt-3 sm:text-[0.9375rem] sm:leading-6 md:text-[1rem] md:leading-7`}
        >
          {cta.body}
        </p>
      </div>

      <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:min-w-[14rem] sm:max-w-[22rem] sm:gap-3">
        {primaryLink}
        {secondaryLink}
      </div>
    </div>
  );
}

/** Standalone green CTA band — used when the banner sits above FAQs. */
export function CausePageCtaBanner({
  cta,
  tone = "alternate",
}: {
  cta: CausePageCtaContent;
  tone?: "white" | "alternate";
}) {
  return (
    <PageSection tone={tone} innerClassName={CAUSE_SECTION.pad}>
      <CtaCard cta={cta} />
    </PageSection>
  );
}

export default function CausePageCtaExplore({
  cta,
  explore,
  tone = "alternate",
  showCta = true,
}: {
  cta: CausePageCtaContent;
  explore: CausePageExploreContent;
  tone?: "white" | "alternate";
  /** Set false when the banner already rendered earlier on the page. */
  showCta?: boolean;
}) {
  return (
    <PageSection
      tone={tone}
      innerClassName={`${CAUSE_SECTION.pad} ${showCta ? "gap-10 sm:gap-12 lg:gap-14" : ""}`}
    >
      {showCta ? <CtaCard cta={cta} /> : null}

      <div className="w-full">
        <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.eyebrow}`}>
          {explore.eyebrow}
        </p>
        <h2 className={`${CAUSE_SECTION.title} !max-w-none`}>{explore.title}</h2>
        {explore.body ? (
          <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.body}`}>
            {explore.body}
          </p>
        ) : null}

        <ul className="mt-6 grid w-full grid-cols-1 gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {explore.causes.map((item) => (
            <ExploreCard key={item.id} {...item} />
          ))}
        </ul>
      </div>
    </PageSection>
  );
}
