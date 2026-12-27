import { Check, ExternalLink, FileText, MapPin, Megaphone, Sprout, Users } from "lucide-react";
import PageSection from "@/components/page-section";
import type { CausePageVettingContent, CausePageVettingIcon } from "@/constants/cause-page";
import { CAUSE_SECTION, SEGOE_UI_CLASS } from "@/constants";
import { sanitizeUrl } from "@/lib/sanitize";

function VettingGlyph({ icon }: { icon?: CausePageVettingIcon }) {
  const className = "h-5 w-5";
  if (icon === "users") return <Users className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === "pin") return <MapPin className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === "sprout") return <Sprout className={className} strokeWidth={1.75} aria-hidden />;
  if (icon === "megaphone") return <Megaphone className={className} strokeWidth={1.75} aria-hidden />;
  return <FileText className={className} strokeWidth={1.75} aria-hidden />;
}

function VettingCheck({ title, body }: { title: string; body: string }) {
  return (
    <li className="flex items-start gap-2">
      <Check
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-circle"
        strokeWidth={2.5}
        aria-hidden
      />
      <div className="min-w-0">
        <p
          className={`${SEGOE_UI_CLASS} text-[0.8125rem] font-bold leading-4 tracking-normal text-heading sm:text-[0.875rem] sm:leading-5`}
        >
          {title}
        </p>
        <p
          className={`${SEGOE_UI_CLASS} mt-0.5 text-[0.75rem] font-normal leading-4 tracking-normal text-subhead sm:text-[0.8125rem] sm:leading-5`}
        >
          {body}
        </p>
      </div>
    </li>
  );
}

function SealCheck({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center sm:h-9 sm:w-9 ${className}`}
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
        className="absolute top-1/2 left-1/2 h-3 w-4 -translate-x-1/2 -translate-y-1/2"
      >
        <path
          d="M3.8 5.88L1.48 3.55L0 5.04L3.8 8.85L11.14 1.49L9.66 0L3.8 5.88Z"
          fill="#FFFFFF"
        />
      </svg>
    </span>
  );
}

export default function CausePageVetting({
  content,
  tone = "alternate",
}: {
  content: CausePageVettingContent;
  tone?: "white" | "alternate";
}) {
  const {
    eyebrow,
    title,
    body,
    lastReviewed,
    layout,
    checksHeading,
    introChecks,
    checks,
    documents,
    goodToKnowTitle = "Good to know",
    goodToKnow,
    certificatesHref,
    certificatesLabel = "View all certificates",
  } = content;
  const certificatesUrl = certificatesHref
    ? sanitizeUrl(certificatesHref)
    : null;
  const iconLayout = layout === "icons";
  const footerAsHeading = Boolean(content.goodToKnowTitle);

  return (
    <PageSection
      id="vetting"
      tone={tone}
      className="scroll-mt-28"
      innerClassName={CAUSE_SECTION.pad}
    >
      <div className="tgc-card overflow-hidden sm:rounded-[1.25rem]">
        <div className={iconLayout ? "px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9" : "p-4 sm:p-5 md:p-6 lg:p-7"}>
          <div className={iconLayout ? "" : "grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-8"}>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <SealCheck />
                <p
                  className={`${SEGOE_UI_CLASS} text-[0.625rem] font-bold leading-4 tracking-[0.08em] uppercase text-circle sm:text-[0.6875rem]`}
                >
                  {eyebrow}
                </p>
              </div>

              <h2
                className={`${SEGOE_UI_CLASS} mt-2 font-bold tracking-normal text-heading sm:mt-2.5 ${
                  iconLayout
                    ? "max-w-[40rem] text-balance text-[1.375rem] leading-7 tracking-[-0.015em] sm:text-[1.625rem] sm:leading-8 lg:max-w-none lg:text-[1.75rem] lg:leading-9"
                    : "text-[1.125rem] leading-6 sm:text-[1.25rem] sm:leading-7 lg:text-[1.375rem] lg:leading-7"
                }`}
              >
                {title}
              </h2>

              {body ? (
                <p
                  className={`${SEGOE_UI_CLASS} mt-2 text-[0.8125rem] font-normal leading-5 tracking-normal text-subhead sm:text-[0.875rem] sm:leading-5`}
                >
                  {body.split("\n").map((line, index) => (
                    <span key={`${line.slice(0, 24)}-${index}`}>
                      {index > 0 ? <br /> : null}
                      {line}
                    </span>
                  ))}
                </p>
              ) : null}

              {!iconLayout && introChecks && introChecks.length > 0 ? (
                <ul className="mt-3 flex flex-col gap-2.5 sm:mt-3.5 sm:gap-3">
                  {introChecks.map((check) => (
                    <VettingCheck
                      key={check.title}
                      title={check.title}
                      body={check.body}
                    />
                  ))}
                </ul>
              ) : null}

              {lastReviewed ? (
                <p
                  className={`${SEGOE_UI_CLASS} mt-2 text-[0.75rem] font-normal leading-4 tracking-normal text-subhead sm:mt-2.5 sm:text-[0.8125rem]`}
                >
                  Last reviewed:{" "}
                  <span className="font-bold text-heading">
                    {lastReviewed}
                  </span>
                </p>
              ) : null}
            </div>

            {iconLayout ? (
              <div className="mt-6 sm:mt-8">
                {checksHeading ? (
                  <h2
                    className={`${SEGOE_UI_CLASS} mb-4 text-[0.9375rem] font-bold leading-5 tracking-normal text-heading sm:mb-5 sm:text-[1rem] sm:leading-6`}
                  >
                    {checksHeading}
                  </h2>
                ) : null}
                <ul
                  className={`${checksHeading ? "" : "border-t border-line lg:border-t-0"} lg:grid lg:grid-cols-5`}
                >
                  {checks.map((check) => (
                    <li
                      key={check.title}
                      className="flex items-start gap-3.5 border-b border-line py-4 last:border-b-0 lg:flex-col lg:gap-0 lg:border-b-0 lg:border-l lg:px-5 lg:py-0 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-tint text-circle lg:mb-3">
                        <VettingGlyph icon={check.icon} />
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`${SEGOE_UI_CLASS} text-balance text-[0.9375rem] font-bold leading-5 tracking-[-0.01em] text-heading`}
                        >
                          {check.title}
                        </h3>
                        <p
                          className={`${SEGOE_UI_CLASS} mt-1 text-balance text-[0.8125rem] font-normal leading-5 tracking-normal text-subhead`}
                        >
                          {check.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <ul
                className={`flex min-w-0 flex-col gap-2.5 sm:gap-3 ${introChecks?.length ? "lg:self-end" : ""}`}
              >
                {checks.map((check) => (
                  <VettingCheck
                    key={check.title}
                    title={check.title}
                    body={check.body}
                  />
                ))}
              </ul>
            )}
          </div>

          <div className={`${iconLayout ? "mt-8 sm:mt-10" : "mt-5 sm:mt-6"} overflow-x-auto rounded-[0.75rem] border border-line bg-soft-grey p-3 sm:rounded-[1rem] sm:p-4`}>
            <table className="w-full min-w-[28rem] table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-line">
                  <th
                    className={`${SEGOE_UI_CLASS} w-1/3 pb-2 pr-3 text-[0.75rem] font-bold leading-4 tracking-normal text-heading sm:pb-2.5 sm:pr-4 sm:text-[0.8125rem]`}
                  >
                    Registration
                  </th>
                  <th
                    className={`${SEGOE_UI_CLASS} w-1/3 pb-2 pr-3 text-[0.75rem] font-bold leading-4 tracking-normal text-heading sm:pb-2.5 sm:pr-4 sm:text-[0.8125rem]`}
                  >
                    Number
                  </th>
                  <th
                    className={`${SEGOE_UI_CLASS} w-1/3 pb-2 text-[0.75rem] font-bold leading-4 tracking-normal text-heading sm:pb-2.5 sm:text-[0.8125rem]`}
                  >
                    Check it
                  </th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => {
                  const href = sanitizeUrl(doc.href);
                  const label = doc.checkLabel || doc.note || "View document";
                  const hasLink = Boolean(href && href !== "#");

                  return (
                    <tr key={doc.badge} className="border-b border-line last:border-b-0">
                      <td
                        className={`${SEGOE_UI_CLASS} py-2.5 pr-3 align-top text-[0.8125rem] font-semibold leading-5 tracking-normal text-heading sm:py-3 sm:pr-4 sm:text-[0.875rem]`}
                      >
                        {doc.title}
                      </td>
                      <td
                        className={`${SEGOE_UI_CLASS} py-2.5 pr-3 align-top text-[0.8125rem] font-normal leading-5 tracking-normal text-subhead sm:py-3 sm:pr-4 sm:text-[0.875rem]`}
                      >
                        {doc.number && !doc.number.includes("[")
                          ? doc.number
                          : "—"}
                      </td>
                      <td className="py-2.5 align-top sm:py-3">
                        {hasLink ? (
                          <a
                            href={href!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${SEGOE_UI_CLASS} inline-flex items-center gap-1 text-[0.8125rem] font-semibold leading-5 tracking-normal text-circle transition-opacity hover:opacity-80 sm:text-[0.875rem]`}
                          >
                            {label}
                            {iconLayout ? (
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
                            ) : null}
                          </a>
                        ) : (
                          <span
                            className={`${SEGOE_UI_CLASS} text-[0.8125rem] font-semibold leading-5 tracking-normal text-subhead sm:text-[0.875rem]`}
                          >
                            On file
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[rgba(2,147,140,0.08)] px-4 py-3 sm:px-5 sm:py-3.5 md:px-6 lg:px-7">
          {footerAsHeading ? (
            <div>
              <h3
                className={`${SEGOE_UI_CLASS} text-[0.875rem] font-bold leading-5 tracking-normal text-heading sm:text-[0.9375rem] sm:leading-5`}
              >
                {goodToKnowTitle}
              </h3>
              <p
                className={`${SEGOE_UI_CLASS} mt-1.5 text-[0.75rem] font-normal leading-4 tracking-normal text-subhead sm:mt-2 sm:text-[0.8125rem] sm:leading-5`}
              >
                {goodToKnow}
              </p>
            </div>
          ) : (
            <p
              className={`${SEGOE_UI_CLASS} text-[0.75rem] font-normal leading-4 tracking-normal text-subhead sm:text-[0.8125rem] sm:leading-5`}
            >
              <span className="font-bold text-heading">{goodToKnowTitle}:</span>{" "}
              {goodToKnow}
            </p>
          )}
        </div>
      </div>

      {certificatesUrl ? (
        <div className="mt-4 flex justify-center sm:mt-5">
          <a
            href={certificatesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tgc-btn-outline min-h-11 px-5 py-2.5 sm:px-6"
          >
            <span
              className={`${SEGOE_UI_CLASS} text-[0.875rem] font-semibold leading-none tracking-normal sm:text-[0.9375rem]`}
            >
              {certificatesLabel} →
            </span>
          </a>
        </div>
      ) : null}
    </PageSection>
  );
}
