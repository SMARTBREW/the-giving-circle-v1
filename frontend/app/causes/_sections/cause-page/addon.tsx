import CldImage from "@/components/cld-image";
import PageSection from "@/components/page-section";
import type { CausePageAddonContent } from "@/constants/cause-page";
import { CAUSE_SECTION, SEGOE_UI_CLASS } from "@/constants";

function AddonImage({
  src,
  alt,
  caption,
  label,
}: {
  src: string | null;
  alt: string;
  caption?: string;
  label: string;
}) {
  return (
    <figure className="flex min-w-0 w-full flex-col gap-2.5">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1rem] border border-line bg-[repeating-linear-gradient(-45deg,#e8f4f8,#e8f4f8_8px,#eef2f2_8px,#eef2f2_16px)] sm:rounded-[1.25rem]">
        {src ? (
          <CldImage
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1023px) 100vw, 22vw"
            className="object-cover"
          />
        ) : (
          <span
            className={`${SEGOE_UI_CLASS} absolute inset-0 flex items-center justify-center px-4 text-center text-[0.8125rem] font-semibold leading-5 text-subhead`}
          >
            {label} photo
          </span>
        )}
      </div>
      {caption ? (
        <figcaption
          className={`${SEGOE_UI_CLASS} text-center text-[0.8125rem] font-semibold leading-5 tracking-normal text-heading sm:text-[0.875rem]`}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export default function CausePageAddon({
  content,
  tone = "white",
}: {
  content: CausePageAddonContent;
  tone?: "white" | "alternate";
}) {
  const { title, body, left, right } = content;

  return (
    <PageSection
      id="addon"
      tone={tone}
      className="scroll-mt-28"
      innerClassName={CAUSE_SECTION.pad}
    >
      <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_minmax(0,0.9fr)] lg:gap-10 xl:gap-12">
        <AddonImage
          src={left.src}
          alt={left.alt}
          caption={left.caption}
          label="Problem"
        />

        <div className="min-w-0 text-center lg:px-2">
          <h2 className={`${CAUSE_SECTION.title} !mt-0 !max-w-none text-balance`}>
            {title}
          </h2>
          <p
            className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.body} !mx-auto !max-w-[36rem] text-balance`}
          >
            {body}
          </p>
        </div>

        <AddonImage
          src={right.src}
          alt={right.alt}
          caption={right.caption}
          label="Solution"
        />
      </div>
    </PageSection>
  );
}
