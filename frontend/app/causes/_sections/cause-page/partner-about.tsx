import CldImage from "@/components/cld-image";
import PageSection from "@/components/page-section";
import type { CausePagePartnerAboutContent } from "@/constants/cause-page";
import { CAUSE_SECTION, SEGOE_UI_CLASS } from "@/constants";

export default function CausePagePartnerAbout({
  content,
  tone = "alternate",
}: {
  content: CausePagePartnerAboutContent;
  tone?: "white" | "alternate";
}) {
  const { eyebrow, title, paragraphs, imageSrc, imageAlt, imageCaption } =
    content;

  return (
    <PageSection tone={tone} innerClassName={CAUSE_SECTION.pad}>
      <div className="flex w-full flex-col gap-6 sm:gap-8 lg:flex-row lg:items-start lg:gap-12 min-[90rem]:gap-16">
        <div className="min-w-0 flex-1">
          {eyebrow ? (
            <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.eyebrow}`}>
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h2 className={`${CAUSE_SECTION.title} !max-w-none ${eyebrow ? "" : "!mt-0"}`}>
              {title}
            </h2>
          ) : null}
          <div
            className={`flex flex-col gap-4 ${title ? "mt-3 sm:mt-4" : "mt-3 sm:mt-3.5"}`}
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
        </div>

        <aside className="mx-auto w-full max-w-[16rem] shrink-0 sm:max-w-[18rem] lg:mx-0 lg:w-[min(100%,18rem)] min-[90rem]:w-[20rem]">
          <div className="relative aspect-[1/1] w-full overflow-hidden rounded-[1rem] bg-soft-grey sm:rounded-[1.25rem]">
            {imageSrc ? (
              <CldImage
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 1023px) 20rem, 24rem"
                className="object-cover object-top"
              />
            ) : (
              <span
                className={`${SEGOE_UI_CLASS} absolute inset-0 flex items-center justify-center px-4 text-center text-[0.8125rem] font-semibold text-subhead`}
              >
                Portrait coming soon
              </span>
            )}
          </div>
          {imageCaption ? (
            <p
              className={`${SEGOE_UI_CLASS} mt-2.5 text-center text-[0.8125rem] font-semibold leading-5 tracking-normal text-heading sm:mt-3 sm:text-[0.875rem]`}
            >
              {imageCaption}
            </p>
          ) : null}
        </aside>
      </div>
    </PageSection>
  );
}
