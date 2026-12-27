import CldImage from "@/components/cld-image";
import PageSection from "@/components/page-section";
import SocialGlyph from "@/components/social-glyph";
import type { CausePagePartnerAboutContent } from "@/constants/cause-page";
import { CAUSE_SECTION, SEGOE_UI_CLASS } from "@/constants";

export default function CausePagePartnerAbout({
  content,
  tone = "alternate",
}: {
  content: CausePagePartnerAboutContent;
  tone?: "white" | "alternate";
}) {
  const {
    eyebrow,
    title,
    paragraphs,
    bulletsHeading,
    bullets = [],
    imageSrc,
    imageAlt,
    imageCaption,
    imageSide = "right",
    quoteBelowImage = false,
    quote,
    name,
    role,
    social = [],
    links = [],
  } = content;

  const showPortrait = Boolean(imageSrc);
  const imageFirst = showPortrait && imageSide === "left";
  const showAttribution = Boolean(quote || name || role || social.length > 0);

  const attributionBlock = showAttribution ? (
    <blockquote
      className={
        quoteBelowImage
          ? "mt-4 text-left"
          : `max-w-[48rem] ${paragraphs.length > 0 || title ? "mt-5 sm:mt-6" : title ? "mt-3 sm:mt-4" : "mt-0"}`
      }
    >
      {quote ? (
        <p
          className={
            quoteBelowImage
              ? "font-georgia text-[0.9375rem] leading-6 font-normal tracking-normal italic text-heading sm:text-[1rem] sm:leading-7"
              : "font-georgia text-[1.0625rem] leading-7 font-normal tracking-normal italic text-heading sm:text-[1.1875rem] sm:leading-8 lg:text-[1.25rem] lg:leading-8"
          }
        >
          “{quote}”
        </p>
      ) : null}
      {name || role || social.length > 0 ? (
        <footer className={quote ? "mt-3 sm:mt-4" : ""}>
          {name ? (
            <p
              className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-bold leading-5 text-heading sm:text-[1rem]`}
            >
              {name}
            </p>
          ) : null}
          {role ? (
            <p
              className={`${SEGOE_UI_CLASS} mt-0.5 text-[0.8125rem] font-normal leading-5 text-subhead sm:text-[0.875rem]`}
            >
              {role}
            </p>
          ) : null}
          {social.length > 0 ? (
            <ul className="mt-3 flex flex-wrap items-center gap-2 sm:mt-3.5">
              {social.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name ?? "JWP"} on ${item.label}`}
                    className={`${SEGOE_UI_CLASS} inline-flex h-9 items-center gap-2 rounded-full border border-line bg-white px-3 text-[0.8125rem] font-semibold leading-none text-heading transition-colors hover:border-subhead sm:h-10 sm:px-3.5 sm:text-[0.875rem]`}
                  >
                    <SocialGlyph
                      label={item.label}
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    {item.handle}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </footer>
      ) : null}
    </blockquote>
  ) : null;

  const portrait = showPortrait ? (
    <aside
      className={`mx-auto w-full shrink-0 lg:mx-0 ${
        quoteBelowImage
          ? "max-w-[18rem] sm:max-w-[20rem] lg:w-[min(100%,20rem)] min-[90rem]:w-[22rem]"
          : "max-w-[16rem] sm:max-w-[18rem] lg:w-[min(100%,18rem)] min-[90rem]:w-[20rem]"
      }`}
    >
      <div className="relative aspect-[1/1] w-full overflow-hidden rounded-[1rem] bg-soft-grey sm:rounded-[1.25rem]">
        <CldImage
          src={imageSrc!}
          alt={imageAlt}
          fill
          sizes="(max-width: 1023px) 20rem, 24rem"
          className="object-cover object-top"
        />
      </div>
      {imageCaption ? (
        <h3
          className={`${SEGOE_UI_CLASS} mt-2.5 text-center text-[0.8125rem] font-semibold leading-5 tracking-normal text-heading sm:mt-3 sm:text-[0.875rem]`}
        >
          {imageCaption}
        </h3>
      ) : null}
      {quoteBelowImage ? attributionBlock : null}
    </aside>
  ) : null;

  return (
    <PageSection tone={tone} innerClassName={CAUSE_SECTION.pad}>
      <div
        className={`flex w-full flex-col gap-6 sm:gap-8 ${
          showPortrait
            ? "lg:flex-row lg:items-start lg:gap-8 min-[90rem]:gap-10"
            : ""
        }`}
      >
        {imageFirst ? portrait : null}

        <div className="min-w-0 flex-1">
          {eyebrow ? (
            <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.eyebrow}`}>
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h2
              className={`${CAUSE_SECTION.title} !max-w-none ${eyebrow ? "" : "!mt-0"}`}
            >
              {title}
            </h2>
          ) : null}
          {paragraphs.length > 0 ? (
            <div
              className={`flex max-w-[48rem] flex-col gap-4 ${title ? "mt-3 sm:mt-4" : "mt-3 sm:mt-3.5"}`}
            >
              {paragraphs.map((para) => (
                <p
                  key={para.slice(0, 48)}
                  className={`${SEGOE_UI_CLASS} text-[0.875rem] font-normal leading-6 tracking-normal text-subhead sm:text-[0.9375rem] sm:leading-6 md:text-[1rem] md:leading-7`}
                >
                  {para}
                </p>
              ))}
            </div>
          ) : null}

          {bullets.length > 0 ? (
            <div className="mt-4 max-w-[48rem] sm:mt-5">
              {bulletsHeading ? (
                <p
                  className={`${SEGOE_UI_CLASS} text-[0.875rem] font-semibold leading-6 tracking-normal text-heading sm:text-[0.9375rem] md:text-[1rem]`}
                >
                  {bulletsHeading}
                </p>
              ) : null}
              <ul className="mt-2.5 flex flex-col gap-2 pl-5 text-subhead list-disc">
                {bullets.map((item) => (
                  <li
                    key={item.slice(0, 48)}
                    className={`${SEGOE_UI_CLASS} text-[0.875rem] font-normal leading-6 tracking-normal sm:text-[0.9375rem] md:text-[1rem] md:leading-7`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {!quoteBelowImage ? attributionBlock : null}

          {links.length > 0 ? (
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
              {links.map((link) => {
                const isExternal = /^https?:\/\//i.test(link.href);
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={`${SEGOE_UI_CLASS} inline-flex min-h-[2.75rem] items-center justify-center rounded-full border border-circle px-4 py-2 text-[0.875rem] font-semibold leading-none text-circle transition-colors hover:bg-circle hover:text-white sm:px-5 sm:text-[0.9375rem]`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          ) : null}
        </div>

        {!imageFirst ? portrait : null}
      </div>
    </PageSection>
  );
}
