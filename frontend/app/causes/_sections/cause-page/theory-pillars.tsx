import { ShieldCheck } from "lucide-react";
import PageSection from "@/components/page-section";
import type { CausePageTheoryContent } from "@/constants/cause-page";
import { CAUSE_SECTION, SEGOE_UI_CLASS } from "@/constants";

export default function TheoryPillars({
  content,
  tone = "alternate",
}: {
  content: CausePageTheoryContent;
  tone?: "white" | "alternate";
}) {
  const { eyebrow, titleLine1, titleLine2, body, steps, footer, proofTitle, proofBody } =
    content;
  const hasAside = Boolean(footer || proofTitle || proofBody);

  return (
    <PageSection tone={tone} innerClassName={CAUSE_SECTION.padTightY}>
      <div
        className={`grid w-full grid-cols-1 items-start gap-6 sm:gap-8 ${
          hasAside ? "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12" : ""
        }`}
      >
        <div className="min-w-0">
          {eyebrow ? (
            <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.eyebrow}`}>{eyebrow}</p>
          ) : null}
          <h2 className={`${CAUSE_SECTION.title} ${eyebrow ? "" : "!mt-0"} !max-w-none`}>
            <span className="block">{titleLine1}</span>
            {titleLine2 ? <span className="block">{titleLine2}</span> : null}
          </h2>
          {body ? (
            <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.body} !max-w-none`}>{body}</p>
          ) : null}
        </div>

        {hasAside ? (
          <aside className="flex min-w-0 flex-col gap-5 rounded-[1rem] border border-circle/20 bg-green-tint p-5 sm:rounded-[1.25rem] sm:p-6 lg:mt-8 lg:p-7">
            {footer ? (
              <p className="font-georgia text-[1.0625rem] leading-7 font-normal tracking-normal italic text-heading sm:text-[1.1875rem] sm:leading-8">
                {footer}
              </p>
            ) : null}
            {proofTitle || proofBody ? (
              <div
                className={`flex items-start gap-3 ${
                  footer ? "border-t border-circle/20 pt-5" : ""
                }`}
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-circle">
                  <ShieldCheck className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  {proofTitle ? (
                    <h3
                      className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-bold leading-6 tracking-normal text-heading sm:text-[1rem]`}
                    >
                      {proofTitle}
                    </h3>
                  ) : null}
                  {proofBody ? (
                    <p
                      className={`${SEGOE_UI_CLASS} mt-1 text-[0.8125rem] font-normal leading-5 tracking-normal text-subhead sm:text-[0.875rem] sm:leading-6`}
                    >
                      {proofBody}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}
          </aside>
        ) : null}
      </div>

      <ol className="mt-8 grid w-full grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-4">
        {steps.map((step) => (
          <li
            key={step.label}
            className="tgc-card relative flex min-w-0 flex-col overflow-hidden p-5 sm:p-6"
          >
            <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-circle" />
            <p className="font-georgia text-[2rem] font-bold leading-none tracking-normal text-circle/30 sm:text-[2.25rem]">
              {step.label}
            </p>
            <h3
              className={`${SEGOE_UI_CLASS} mt-4 text-[1rem] font-bold leading-6 tracking-normal text-heading sm:text-[1.0625rem]`}
            >
              {step.title}
            </h3>
            <p
              className={`${SEGOE_UI_CLASS} mt-2 text-[0.875rem] font-normal leading-6 tracking-normal text-subhead`}
            >
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </PageSection>
  );
}
