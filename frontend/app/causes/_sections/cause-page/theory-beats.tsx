"use client";

import { useEffect, useRef, useState } from "react";
import PageSection from "@/components/page-section";
import type { CausePageTheoryContent } from "@/constants/cause-page";
import { CAUSE_SECTION, SEGOE_UI_CLASS } from "@/constants";

function leadSentence(text: string) {
  const match = text.match(/^[\s\S]*?[.!?](?:\s|$)/);
  if (!match || match[0].length >= text.length) return { lead: text, rest: "" };
  return { lead: match[0].trim(), rest: text.slice(match[0].length).trim() };
}

function BeatCard({
  label,
  title,
  body,
  index,
  visible,
}: {
  label: string;
  title: string;
  body: string;
  index: number;
  visible: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;
  const { lead, rest } = leadSentence(body);
  const more = rest;

  return (
    <li
      className={`relative pl-8 transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
      style={{ transitionDelay: visible ? `${index * 90}ms` : "0ms" }}
    >
      <span
        aria-hidden
        className="absolute top-6 left-0 z-10 h-3 w-3 rounded-full bg-circle ring-4 ring-alternate"
      />
      <article
        className="tgc-card cursor-pointer p-4 outline-none sm:p-5 focus-visible:ring-2 focus-visible:ring-circle"
        tabIndex={0}
        role="button"
        aria-expanded={open}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setHovered(false);
        }}
        onClick={(event) => {
          const pointer = event.nativeEvent;
          if (pointer instanceof PointerEvent && pointer.pointerType === "mouse") return;
          setPinned((value) => !value);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setPinned((value) => !value);
          }
        }}
      >
        <p className={`${SEGOE_UI_CLASS} text-[0.8125rem] font-bold leading-5 text-circle`}>
          {label}
        </p>
        <h3 className="mt-1.5 font-georgia text-[1.125rem] font-bold leading-6 text-heading sm:text-[1.25rem] sm:leading-7">
          {title}
        </h3>
        <p className={`${SEGOE_UI_CLASS} mt-2 text-[0.875rem] font-normal leading-6 text-subhead`}>
          {lead}
        </p>
        {more ? (
          <div
            className={`grid transition-[grid-template-rows] duration-500 ease-out ${
              open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              <p
                className={`${SEGOE_UI_CLASS} pt-2 text-[0.875rem] font-normal leading-6 text-subhead`}
              >
                {more}
              </p>
            </div>
          </div>
        ) : null}
      </article>
    </li>
  );
}

export default function TheoryBeats({
  content,
  tone = "alternate",
}: {
  content: CausePageTheoryContent;
  tone?: "white" | "alternate";
}) {
  const { eyebrow, titleLine1, titleLine2, body, steps, footer, proofTitle, proofBody } = content;
  const listRef = useRef<HTMLOListElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <PageSection tone={tone} innerClassName={CAUSE_SECTION.padTightY}>
      <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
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
          {footer ? (
            <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.body} !max-w-none`}>{footer}</p>
          ) : null}
          {proofTitle ? (
            <h3
              className={`${SEGOE_UI_CLASS} mt-6 text-[1.0625rem] font-bold leading-6 tracking-normal text-heading sm:mt-8 sm:text-[1.125rem] sm:leading-7`}
            >
              {proofTitle}
            </h3>
          ) : null}
          {proofBody ? (
            <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.body} !max-w-none`}>{proofBody}</p>
          ) : null}
        </div>
        <ol ref={listRef} className="relative flex min-w-0 flex-col gap-4">
          <span
            aria-hidden
            className="absolute top-6 bottom-6 left-[5px] w-px bg-circle/45"
          />
          {steps.map((step, index) => (
            <BeatCard
              key={step.label}
              label={step.label}
              title={step.title}
              body={step.body}
              index={index}
              visible={visible}
            />
          ))}
        </ol>
      </div>
    </PageSection>
  );
}
