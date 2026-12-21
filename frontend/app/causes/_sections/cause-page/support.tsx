"use client";

import { useState } from "react";
import {
  BookOpen,
  CircleDot,
  Droplet,
  FileCheck,
  GraduationCap,
  Home,
  MessageCircle,
  ShieldCheck,
  Sprout,
  Syringe,
} from "lucide-react";
import PageSection from "@/components/page-section";
import type {
  CausePageSupportContent,
  CausePageSupportIcon,
} from "@/constants/cause-page";
import { CAUSE_SECTION, SEGOE_UI_CLASS } from "@/constants";

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function BenefitIcon({ icon }: { icon: CausePageSupportIcon }) {
  const className = "h-5 w-5 shrink-0 text-circle sm:h-6 sm:w-6";
  if (icon === "pads") return <Droplet className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === "care")
    return <MessageCircle className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === "sprout")
    return <Sprout className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === "shield")
    return <ShieldCheck className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === "syringe")
    return <Syringe className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === "collar")
    return <CircleDot className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === "home")
    return <Home className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === "book")
    return <BookOpen className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === "file")
    return <FileCheck className={className} strokeWidth={1.75} aria-hidden />;
  return <GraduationCap className={className} strokeWidth={1.75} aria-hidden />;
}

export default function CausePageSupport({
  content,
  tone = "white",
}: {
  content: CausePageSupportContent;
  tone?: "white" | "alternate";
}) {
  const {
    title,
    heading,
    intro,
    eyebrow,
    impactSuffix,
    amounts,
    donateHref,
    donateLabel = "Donate",
    benefits,
    notes,
    footer,
  } = content;
  const [selected, setSelected] = useState<number | "other">(0);
  const [customAmount, setCustomAmount] = useState("");

  const parsedCustom = Number.parseInt(customAmount.replace(/\D/g, ""), 10);
  const customValid = Number.isFinite(parsedCustom) && parsedCustom > 0;
  const activeAmount =
    selected === "other"
      ? customValid
        ? parsedCustom
        : 0
      : amounts[selected].amount;

  const amountLabel =
    selected === "other" && !customValid
      ? "Your amount"
      : formatInr(activeAmount);

  const donateDisabled = selected === "other" && !customValid;

  return (
    <PageSection
      id="support"
      tone={tone}
      className="scroll-mt-28"
      innerClassName={CAUSE_SECTION.pad}
    >
      {title ? (
        <h2 className={`${CAUSE_SECTION.title} !mt-0 !max-w-none`}>{title}</h2>
      ) : null}

      <div className={`w-full rounded-[1.25rem] border border-line bg-white p-5 shadow-card sm:rounded-[1.5rem] sm:p-6 md:p-8 lg:p-10 ${title ? "mt-5 sm:mt-6 lg:mt-8" : ""}`}>
        <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-14">
          <div className="flex min-w-0 flex-col">
            {heading ? (
              <div className="mb-5 sm:mb-6">
                <h2 className={`${CAUSE_SECTION.title} !mt-0 !max-w-none`}>
                  {heading}
                </h2>
                {intro ? (
                  <p
                    className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.body} !max-w-none`}
                  >
                    {intro}
                  </p>
                ) : null}
              </div>
            ) : null}

            {eyebrow ? (
              <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.eyebrow}`}>
                {eyebrow}
              </p>
            ) : null}

            <p
              className={`${SEGOE_UI_CLASS} ${
                eyebrow || heading ? "mt-3 sm:mt-4" : ""
              } text-[2.5rem] font-bold leading-none tracking-normal text-circle sm:text-[3rem] lg:text-[3.5rem]`}
            >
              {amountLabel}
            </p>

            <p
              className={`${SEGOE_UI_CLASS} mt-2.5 text-[0.9375rem] font-normal leading-6 tracking-normal text-subhead sm:mt-3 sm:text-[1rem] sm:leading-7`}
            >
              {impactSuffix}
            </p>

            <div
              role="radiogroup"
              aria-label="Choose a support amount"
              className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:grid-cols-4 sm:gap-3"
            >
              {amounts.map((option, index) => {
                const isActive = selected === index;
                return (
                  <button
                    key={option.amount}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => setSelected(index)}
                    className={`flex flex-col items-start rounded-[0.75rem] border px-3 py-3 text-left transition-colors sm:rounded-[0.875rem] sm:px-3.5 sm:py-3.5 ${
                      isActive
                        ? "border-circle bg-[rgba(2,147,140,0.08)]"
                        : "border-line bg-white hover:border-circle"
                    }`}
                  >
                    <span
                      className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-bold leading-5 tracking-normal text-heading sm:text-[1rem]`}
                    >
                      {formatInr(option.amount)}
                    </span>
                    {option.label ? (
                      <span
                        className={`${SEGOE_UI_CLASS} mt-1 text-[0.75rem] font-normal leading-4 tracking-normal text-subhead sm:text-[0.8125rem]`}
                      >
                        {option.label}
                      </span>
                    ) : null}
                  </button>
                );
              })}
              <button
                type="button"
                role="radio"
                aria-checked={selected === "other"}
                onClick={() => setSelected("other")}
                className={`flex flex-col items-start rounded-[0.75rem] border px-3 py-3 text-left transition-colors sm:rounded-[0.875rem] sm:px-3.5 sm:py-3.5 ${
                  selected === "other"
                    ? "border-circle bg-[rgba(2,147,140,0.08)]"
                    : "border-line bg-white hover:border-circle"
                }`}
              >
                <span
                  className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-bold leading-5 tracking-normal text-heading sm:text-[1rem]`}
                >
                  Other
                </span>
                <span
                  className={`${SEGOE_UI_CLASS} mt-1 text-[0.75rem] font-normal leading-4 tracking-normal text-subhead sm:text-[0.8125rem]`}
                >
                  Enter amount
                </span>
              </button>
            </div>

            {selected === "other" ? (
              <label
                className={`${SEGOE_UI_CLASS} mt-3 flex h-12 items-center gap-2 rounded-full border border-line bg-white px-4 sm:mt-4 sm:h-14 sm:px-5 ${
                  selected === "other" && customAmount && !customValid
                    ? "border-giving-red"
                    : ""
                }`}
              >
                <span className="shrink-0 text-[1rem] font-semibold text-subhead sm:text-[1.0625rem]">
                  ₹
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="Enter amount"
                  value={customAmount}
                  onChange={(event) =>
                    setCustomAmount(event.target.value.replace(/[^\d]/g, ""))
                  }
                  className="min-w-0 flex-1 bg-transparent text-[1rem] font-semibold leading-none text-heading outline-none placeholder:font-normal placeholder:text-subhead sm:text-[1.0625rem]"
                />
              </label>
            ) : null}

            <a
              href={donateHref}
              aria-disabled={donateDisabled}
              {...(donateHref.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className={`${SEGOE_UI_CLASS} mt-5 inline-flex h-12 w-full items-center justify-center rounded-full px-5 text-[0.875rem] font-bold leading-none tracking-normal text-white transition-opacity sm:mt-6 sm:h-14 sm:px-6 sm:text-[0.9375rem] ${
                donateDisabled
                  ? "pointer-events-none bg-[#d9e1e2] text-subhead"
                  : "bg-circle hover:opacity-90"
              }`}
              onClick={(event) => {
                if (donateDisabled) event.preventDefault();
              }}
            >
              {donateDisabled ? "Enter an amount to donate" : donateLabel}
            </a>
          </div>

          <div className="flex min-w-0 flex-col gap-6 sm:gap-7">
            <ul className="flex flex-col gap-5 sm:gap-6">
              {benefits.map((benefit) => (
                <li key={benefit.title} className="flex items-start gap-3 sm:gap-3.5">
                  <BenefitIcon icon={benefit.icon} />
                  <div className="min-w-0">
                    <p
                      className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-bold leading-5 tracking-normal text-heading sm:text-[1rem] sm:leading-6`}
                    >
                      {benefit.title}
                    </p>
                    <p
                      className={`${SEGOE_UI_CLASS} mt-1 text-[0.8125rem] font-normal leading-5 tracking-normal text-subhead sm:text-[0.875rem] sm:leading-6`}
                    >
                      {benefit.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {notes && notes.length > 0 ? (
              <div className="rounded-[0.875rem] border border-line bg-soft-grey p-4 sm:rounded-[1rem] sm:p-5">
                {notes.map((item, index) => (
                  <div
                    key={item.title}
                    className={
                      index > 0 ? "mt-4 border-t border-line pt-4 sm:mt-5 sm:pt-5" : ""
                    }
                  >
                    <h3
                      className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-bold leading-5 tracking-normal text-heading sm:text-[1rem] sm:leading-6`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`${SEGOE_UI_CLASS} mt-1.5 text-[0.8125rem] font-normal leading-5 tracking-normal text-subhead sm:text-[0.875rem] sm:leading-6`}
                    >
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            {footer ? (
              <p
                className={`${SEGOE_UI_CLASS} text-[0.75rem] font-normal leading-5 tracking-normal text-subhead sm:text-[0.8125rem] sm:leading-5`}
              >
                {footer}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </PageSection>
  );
}
