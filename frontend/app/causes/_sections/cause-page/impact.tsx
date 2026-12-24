"use client";

import { useState } from "react";
import CldImage from "@/components/cld-image";
import PageSection from "@/components/page-section";
import SocialGlyph from "@/components/social-glyph";
import type { CausePageImpactContent } from "@/constants/cause-page";
import { CAUSE_SECTION, SEGOE_UI_CLASS } from "@/constants";

const GALLERY_LABEL_CLASS = `${SEGOE_UI_CLASS} absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] rounded-full border border-line bg-white px-2.5 py-1 text-[0.6875rem] font-semibold leading-none text-heading sm:bottom-3 sm:left-3 sm:px-3 sm:py-1.5 sm:text-[0.75rem]`;

function GalleryCaption({
  label,
  body,
  equal = false,
}: {
  label: string;
  body?: string;
  equal?: boolean;
}) {
  if (equal) {
    return (
      <div className="absolute inset-x-0 bottom-0 bg-[rgba(28,36,38,0.72)] p-3 sm:p-3.5">
        <p
          className={`${SEGOE_UI_CLASS} text-[0.8125rem] font-bold leading-5 tracking-normal text-white sm:text-[0.875rem] sm:leading-5`}
        >
          {label}
        </p>
        {body ? (
          <p
            className={`${SEGOE_UI_CLASS} mt-1 text-[0.6875rem] font-normal leading-4 tracking-normal text-white/85 sm:text-[0.75rem] sm:leading-5`}
          >
            {body}
          </p>
        ) : null}
      </div>
    );
  }

  return <span className={GALLERY_LABEL_CLASS}>{label}</span>;
}

function MediaSlot({
  label,
  body,
  equal = false,
  className = "",
}: {
  label: string;
  body?: string;
  equal?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[0.875rem] bg-[repeating-linear-gradient(-45deg,#e8f4f8,#e8f4f8_8px,#eef2f2_8px,#eef2f2_16px)] sm:rounded-[1rem] ${
        equal ? "rounded-[1.25rem] sm:rounded-[1.5rem]" : ""
      } ${className}`}
    >
      <span
        className={`${SEGOE_UI_CLASS} absolute inset-0 flex items-center justify-center px-3 text-center text-[0.75rem] font-semibold leading-5 text-subhead`}
      >
        Photo
      </span>
      <GalleryCaption label={label} body={body} equal={equal} />
    </div>
  );
}

function GalleryCell({
  label,
  body,
  src,
  alt,
  featured = false,
  equal = false,
  className = "",
}: {
  label: string;
  body?: string;
  src: string | null;
  alt: string;
  featured?: boolean;
  equal?: boolean;
  className?: string;
}) {
  if (src) {
    return (
      <div
        className={`relative overflow-hidden rounded-[0.875rem] sm:rounded-[1rem] ${
          equal ? "rounded-[1.25rem] sm:rounded-[1.5rem]" : ""
        } ${className}`}
      >
        <CldImage
          src={src}
          alt={alt}
          fill
          sizes={
            equal
              ? "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 20vw"
              : featured
                ? "(max-width: 1023px) 100vw, 40vw"
                : "(max-width: 1023px) 50vw, 20vw"
          }
          className="object-cover object-center"
        />
        <GalleryCaption label={label} body={body} equal={equal} />
      </div>
    );
  }

  return (
    <MediaSlot label={label} body={body} equal={equal} className={className} />
  );
}

function EqualGallery({
  panels,
}: {
  panels: readonly {
    label: string;
    date?: string;
    body?: string;
    src: string | null;
    alt: string;
  }[];
}) {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Phone / small tablet: clean photo cards with text below the image */}
      <ul className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 md:hidden">
        {panels.map((item, index) => (
          <li
            key={item.src ?? `${item.label}-${index}`}
            className="tgc-card flex min-w-0 flex-col overflow-hidden"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              {item.src ? (
                <CldImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 639px) 92vw, 46vw"
                  className="object-cover object-center"
                />
              ) : (
                <span
                  className={`${SEGOE_UI_CLASS} absolute inset-0 flex items-center justify-center bg-[repeating-linear-gradient(-45deg,#e8f4f8,#e8f4f8_8px,#eef2f2_8px,#eef2f2_16px)] px-3 text-center text-[0.75rem] font-semibold text-subhead`}
                >
                  Photo
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-3.5 sm:p-4">
              {item.date ? (
                <p
                  className={`${SEGOE_UI_CLASS} text-[0.6875rem] font-semibold leading-4 tracking-[0.04em] text-circle uppercase`}
                >
                  {item.date}
                </p>
              ) : null}
              <p
                className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-bold leading-5 tracking-normal text-heading ${
                  item.date ? "mt-1" : ""
                }`}
              >
                {item.label}
              </p>
              {item.body ? (
                <p
                  className={`${SEGOE_UI_CLASS} mt-1.5 text-[0.8125rem] font-normal leading-5 tracking-normal text-subhead`}
                >
                  {item.body}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      {/* Tablet / desktop: expanding horizontal accordion */}
      <ul
        className="hidden h-[24rem] w-full gap-2.5 md:flex lg:h-[26rem] lg:gap-3"
        onMouseLeave={() => setActive(0)}
      >
      {panels.map((item, index) => {
        const open = index === active;

        return (
          <li
            key={item.src ?? `${item.label}-${index}`}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            className={`relative min-w-0 overflow-hidden rounded-[1.25rem] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:rounded-[1.5rem] ${
              open ? "flex-[3.2]" : "flex-[1.15]"
            }`}
          >
            <div className="relative h-full w-full">
              {item.src ? (
                <CldImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={open ? "50vw" : "8vw"}
                  className="object-cover object-center"
                />
              ) : (
                <span
                  className={`${SEGOE_UI_CLASS} absolute inset-0 flex items-center justify-center bg-[repeating-linear-gradient(-45deg,#e8f4f8,#e8f4f8_8px,#eef2f2_8px,#eef2f2_16px)] px-3 text-center text-[0.75rem] font-semibold text-subhead`}
                >
                  Photo
                </span>
              )}

              <div
                className={`absolute inset-x-0 bottom-0 bg-[rgba(28,36,38,0.72)] p-3 transition-opacity duration-300 sm:p-3.5 ${
                  open ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                {item.date ? (
                  <p
                    className={`${SEGOE_UI_CLASS} text-[0.6875rem] font-semibold leading-4 tracking-[0.04em] text-white/80 uppercase sm:text-[0.75rem]`}
                  >
                    {item.date}
                  </p>
                ) : null}
                <p
                  className={`${SEGOE_UI_CLASS} text-[0.8125rem] font-bold leading-5 tracking-normal text-white sm:text-[0.875rem] ${
                    item.date ? "mt-1" : ""
                  }`}
                >
                  {item.label}
                </p>
                {item.body ? (
                  <p
                    className={`${SEGOE_UI_CLASS} mt-1 text-[0.6875rem] font-normal leading-4 tracking-normal text-white/85 sm:text-[0.75rem] sm:leading-5`}
                  >
                    {item.body}
                  </p>
                ) : null}
              </div>

              <p
                className={`${SEGOE_UI_CLASS} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-180 text-[0.9375rem] font-bold tracking-[0.03em] whitespace-nowrap text-white transition-opacity duration-500 [writing-mode:vertical-rl] sm:text-[1.0625rem] ${
                  open ? "pointer-events-none opacity-0" : "opacity-100"
                }`}
                style={{ textShadow: "0 1px 4px rgba(0,0,0,0.55)" }}
              >
                <span className="block">{item.label}</span>
                {item.date ? (
                  <span className="mt-3 block text-[0.75rem] font-semibold tracking-normal text-white/80 sm:text-[0.8125rem]">
                    {item.date}
                  </span>
                ) : null}
              </p>
            </div>
          </li>
        );
      })}
      </ul>
    </>
  );
}

function InstagramLogo({
  src,
  wide = false,
}: {
  src: string | null;
  wide?: boolean;
}) {
  if (wide) {
    return (
      <span className="relative h-12 w-[8.25rem] shrink-0 overflow-hidden rounded-[0.75rem] bg-white">
        {src ? (
          <CldImage
            src={src}
            alt=""
            fill
            sizes="132px"
            className="object-contain"
          />
        ) : null}
      </span>
    );
  }

  return (
    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[repeating-linear-gradient(-45deg,#eef2f2,#eef2f2_4px,#e8f4f8_4px,#e8f4f8_8px)] sm:h-12 sm:w-12">
      {src ? (
        <CldImage src={src} alt="" fill sizes="48px" className="object-cover" />
      ) : null}
    </span>
  );
}

export default function CausePageImpact({
  content,
  tone = "white",
}: {
  content: CausePageImpactContent;
  tone?: "white" | "alternate";
}) {
  const {
    founder,
    eyebrow,
    title,
    body,
    stats,
    afterStats,
    gallery,
    instagram,
  } = content;
  const equalGallery = gallery.layout === "equal";
  const masonry = !equalGallery && gallery.items.length > 4;
  const equalPanels = equalGallery
    ? [
        {
          label: gallery.featured.label,
          date: gallery.featured.date,
          body: gallery.featured.body,
          src: gallery.featured.src,
          alt: gallery.featured.alt,
        },
        ...gallery.items,
      ]
    : [];

  return (
    <PageSection
      tone={tone}
      innerClassName={`${CAUSE_SECTION.pad} gap-8 sm:gap-10 lg:gap-12`}
    >
      {founder ? (
        <div className="flex w-full flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6 lg:gap-8">
          <div
            className={`relative h-[5.5rem] w-[5.5rem] shrink-0 overflow-hidden rounded-full sm:h-[6.5rem] sm:w-[6.5rem] lg:h-[7.5rem] lg:w-[7.5rem] ${
              founder.photoSrc
                ? "border border-line"
                : "border border-dashed border-circle bg-[repeating-linear-gradient(-45deg,#e8f4f8,#e8f4f8_6px,#eef2f2_6px,#eef2f2_12px)]"
            }`}
          >
            {founder.photoSrc ? (
              <CldImage
                src={founder.photoSrc}
                alt={founder.photoAlt}
                fill
                sizes="120px"
                className="object-cover object-[center_20%]"
              />
            ) : (
              <span
                className={`${SEGOE_UI_CLASS} absolute inset-0 flex flex-col items-center justify-center px-2 text-center`}
              >
                <span className="text-[1.25rem] font-bold leading-none text-circle sm:text-[1.5rem]">
                  {founder.initials}
                </span>
                <span className="mt-1 text-[0.5625rem] font-semibold leading-3 text-subhead sm:text-[0.625rem]">
                  {founder.portraitLabel}
                </span>
              </span>
            )}
          </div>

          <blockquote className="min-w-0 flex-1">
            <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.eyebrow}`}>
              {founder.eyebrow}
            </p>
            <p className="mt-2.5 font-georgia text-[1.0625rem] leading-7 font-normal tracking-normal italic text-heading sm:mt-3 sm:text-[1.1875rem] sm:leading-8 lg:text-[1.25rem] lg:leading-8">
              “{founder.quote}”
            </p>
            <footer className="mt-3 sm:mt-4">
              <p
                className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-bold leading-5 text-heading sm:text-[1rem]`}
              >
                {founder.name}
              </p>
              <p
                className={`${SEGOE_UI_CLASS} mt-0.5 text-[0.8125rem] font-normal leading-5 text-subhead sm:text-[0.875rem]`}
              >
                {founder.role}
              </p>
              <ul className="mt-3 flex flex-wrap items-center gap-2 sm:mt-3.5">
                {founder.social.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${founder.name} on ${item.label}`}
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
            </footer>
          </blockquote>
        </div>
      ) : null}

      <div className="flex w-full flex-col gap-5 sm:gap-6 lg:gap-8">
        <div className="w-full">
          {eyebrow ? (
            <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.eyebrow}`}>
              {eyebrow}
            </p>
          ) : null}
          <h2
            className={`${CAUSE_SECTION.title} !max-w-none ${eyebrow ? "" : "!mt-0"}`}
          >
            {title}
          </h2>
          <p className={`${SEGOE_UI_CLASS} ${CAUSE_SECTION.body} !max-w-none`}>
            {body}
          </p>

          <ul className="mt-6 grid w-full grid-cols-2 overflow-hidden rounded-[0.875rem] border border-line bg-white sm:mt-8 sm:rounded-[1rem] lg:grid-cols-4">
            {stats.map((stat, index) => (
              <li
                key={stat.label}
                className={`flex flex-col items-center px-4 py-5 text-center sm:px-5 sm:py-6 lg:px-6 ${
                  index % 2 === 1 ? "border-l border-line" : ""
                } ${index < 2 ? "border-b border-line lg:border-b-0" : ""} ${
                  index > 0 ? "lg:border-l lg:border-line" : ""
                }`}
              >
                <p
                  className={`${SEGOE_UI_CLASS} text-[1.5rem] font-bold leading-none tracking-normal text-circle sm:text-[1.75rem] lg:text-[2rem]`}
                >
                  {stat.value}
                </p>
                <p
                  className={`${SEGOE_UI_CLASS} mt-2 text-[0.8125rem] font-normal leading-4 text-subhead sm:text-[0.875rem]`}
                >
                  {stat.label.split("\n").map((line, lineIndex) => (
                    <span key={`${stat.value}-${lineIndex}`}>
                      {lineIndex > 0 ? <br /> : null}
                      {line}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ul>

          {afterStats && afterStats.length > 0 ? (
            <div className="mt-6 flex w-full flex-col gap-4 sm:mt-8 sm:gap-4">
              {afterStats.map((para) => (
                <p
                  key={para.slice(0, 48)}
                  className={`${SEGOE_UI_CLASS} w-full text-[0.875rem] font-normal leading-6 tracking-normal text-subhead sm:text-[0.9375rem] sm:leading-7 md:text-[1rem] md:leading-7`}
                >
                  {para}
                </p>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex w-full flex-col gap-4 rounded-[0.875rem] border border-line bg-off-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:rounded-[1rem] sm:px-5 sm:py-5 lg:px-6">
          <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
            <InstagramLogo
              src={instagram.logoSrc}
              wide={instagram.logoWide}
            />
            <span className="min-w-0">
              <span
                className={`${SEGOE_UI_CLASS} block text-[0.9375rem] font-bold leading-5 text-heading sm:text-[1rem]`}
              >
                {instagram.handle}
              </span>
              <span
                className={`${SEGOE_UI_CLASS} mt-0.5 block text-[0.8125rem] font-normal leading-5 text-subhead sm:text-[0.875rem]`}
              >
                {instagram.body}
              </span>
            </span>
          </div>

          <a
            href={instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${SEGOE_UI_CLASS} inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-circle px-5 text-[0.875rem] font-bold leading-none text-white transition-opacity hover:opacity-90 sm:h-12 sm:px-6 sm:text-[0.9375rem]`}
          >
            {instagram.cta}
          </a>
        </div>

        {equalGallery ? (
          <EqualGallery panels={equalPanels} />
        ) : masonry ? (
          <ul className="grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] lg:auto-rows-[11.875rem] lg:gap-4">
            <li className="min-w-0 col-span-2 lg:col-span-1 lg:row-span-2">
              <GalleryCell
                label={gallery.featured.label}
                body={gallery.featured.body}
                src={gallery.featured.src}
                alt={gallery.featured.alt}
                featured
                className="aspect-[16/10] h-full w-full sm:aspect-[2/1] lg:aspect-auto"
              />
            </li>
            {gallery.items.map((item, index) => (
              <li key={item.src ?? `${item.label}-${index}`} className="min-w-0">
                <GalleryCell
                  label={item.label}
                  body={item.body}
                  src={item.src}
                  alt={item.alt}
                  className="aspect-[4/3] h-full w-full lg:aspect-auto"
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid w-full grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-4">
            <GalleryCell
              label={gallery.featured.label}
              body={gallery.featured.body}
              src={gallery.featured.src}
              alt={gallery.featured.alt}
              featured
              className="aspect-[4/5] w-full lg:aspect-auto lg:h-full lg:min-h-[26rem]"
            />
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-4">
              {gallery.items.map((item, index) => (
                <li key={item.src ?? `${item.label}-${index}`} className="min-w-0">
                  <GalleryCell
                    label={item.label}
                    body={item.body}
                    src={item.src}
                    alt={item.alt}
                    className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[12.5rem]"
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </PageSection>
  );
}
