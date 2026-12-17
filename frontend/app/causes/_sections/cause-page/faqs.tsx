import FaqAnswerText from "@/components/faq-answer-text";
import FaqsAccordion from "@/components/faqs-accordion";
import PageSection from "@/components/page-section";
import type { CausePageFaqsContent } from "@/constants/cause-page";
import { CAUSE_SECTION, SEGOE_UI_CLASS } from "@/constants";

export default function CausePageFaqs({
  content,
  tone = "white",
}: {
  content: CausePageFaqsContent;
  tone?: "white" | "alternate";
}) {
  const { eyebrow, title, body, note, items } = content;

  return (
    <PageSection
      id="cause-faqs"
      tone={tone}
      innerClassName={CAUSE_SECTION.pad}
    >
      {eyebrow ? (
        <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.eyebrow}`}>{eyebrow}</p>
      ) : null}
      <h2 className={`${CAUSE_SECTION.title} !max-w-none ${eyebrow ? "" : "!mt-0"}`}>
        {title}
      </h2>
      <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.body}`}>{body}</p>

      <div className="mt-6 w-full sm:mt-8 lg:mt-10">
        <FaqsAccordion items={[...items]} fullWidth questionAs="h3" stayOpen />
      </div>

      {note ? (
        <div className="tgc-card mt-6 w-full p-5 sm:mt-8 sm:p-6 lg:mt-10">
          <h3 className="font-georgia text-[1.25rem] font-bold leading-7 tracking-normal text-heading sm:text-[1.375rem] sm:leading-8">
            {note.title}
          </h3>
          <FaqAnswerText
            text={note.body}
            links={note.links}
            className={`${SEGOE_UI_CLASS} mt-2 text-[0.9375rem] font-normal leading-6 tracking-normal text-subhead sm:mt-2.5 sm:text-[1rem] sm:leading-7`}
          />
        </div>
      ) : null}
    </PageSection>
  );
}
