import CldImage from "@/components/cld-image";
import PageSection from "@/components/page-section";
import type { CausePageAboutContent } from "@/constants/cause-page";
import { CAUSE_SECTION, SEGOE_UI_CLASS } from "@/constants";

export default function CausePageAbout({
  content,
  tone = "white",
}: {
  content: CausePageAboutContent;
  tone?: "white" | "alternate";
}) {
  const { eyebrow, title, body, cards } = content;

  return (
    <PageSection
      tone={tone}
      innerClassName={`${CAUSE_SECTION.pad} !pb-4 sm:!pb-6 md:!pb-8 lg:!pb-8 min-[90rem]:!pb-10`}
    >
      {eyebrow ? (
        <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.eyebrow}`}>{eyebrow}</p>
      ) : null}
      <h2
        className={`${CAUSE_SECTION.title} !max-w-none ${eyebrow ? "" : "!mt-0"}`}
      >
        {title}
      </h2>
      <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.body} !max-w-none`}>
        {body}
      </p>

      <ul className="mt-5 grid w-full grid-cols-1 gap-3 sm:mt-6 sm:gap-3.5 md:grid-cols-2 md:gap-4 lg:mt-8">
        {cards.map((card) => {
          const showImage = card.imageSrc !== undefined;

          return (
            <li
              key={card.title}
              className="flex min-h-0 flex-col overflow-hidden rounded-[0.75rem] border border-line bg-white shadow-card sm:rounded-[0.875rem]"
            >
              {showImage ? (
                <div className="relative aspect-[2/1] w-full overflow-hidden bg-[repeating-linear-gradient(-45deg,#e8f4f8,#e8f4f8_8px,#eef2f2_8px,#eef2f2_16px)] sm:aspect-[16/9]">
                  {card.imageSrc ? (
                    <CldImage
                      src={card.imageSrc}
                      alt={card.imageAlt || card.imageCaption || card.title}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-cover"
                    />
                  ) : null}
                  {card.imageCaption ? (
                    <span
                      className={`${SEGOE_UI_CLASS} absolute inset-x-0 bottom-0 bg-[rgba(28,36,38,0.72)] px-2.5 py-1.5 text-[0.6875rem] font-medium leading-4 text-white sm:px-3 sm:py-2 sm:text-[0.75rem] sm:leading-5`}
                    >
                      {card.imageCaption}
                    </span>
                  ) : null}
                </div>
              ) : null}

              <div className="flex min-h-0 flex-1 flex-col p-3.5 sm:p-4">
                {card.label ? (
                  <p
                    className={`${SEGOE_UI_CLASS} text-[0.625rem] font-bold leading-4 tracking-[0.08em] uppercase text-circle sm:text-[0.6875rem]`}
                  >
                    {card.label}
                  </p>
                ) : null}

                <h3
                  className={`font-georgia text-[1rem] font-bold leading-5 tracking-normal text-heading sm:text-[1.0625rem] sm:leading-6 ${
                    card.label ? "mt-1.5" : ""
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`${SEGOE_UI_CLASS} mt-1 text-[0.8125rem] font-normal leading-5 tracking-normal text-subhead sm:mt-1.5 sm:text-[0.875rem] sm:leading-6`}
                >
                  {card.body}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </PageSection>
  );
}
