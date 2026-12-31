import type { Metadata } from "next";
import CldImage from "@/components/cld-image";
import Link from "next/link";
import CtaButton from "@/components/cta-button";
import { notFound } from "next/navigation";
import FadeInSection from "@/components/fade-in-section";
import JsonLd from "@/components/json-ld";
import PhotoCtaBand from "@/components/photo-cta-band";
import CtaArrow from "@/components/cta-arrow";
import FaqsAccordion from "@/components/faqs-accordion";
import {
  BLOG_ARTICLES,
  BLOG_CTA,
  SEGOE_UI_CLASS,
  getBlogArticle,
} from "@/constants";
import { cloudinarySrc } from "@/lib/cloudinary";

const DEFAULT_OG_IMAGE = cloudinarySrc(
  "/images/causes/_shared/92db69bff355c2fc20daf700e27d23cf0f6b57dd.png",
  { width: 1200 },
);

function blogOgImageUrl(image?: string): string {
  if (!image) return DEFAULT_OG_IMAGE;
  if (image.startsWith("/images/")) {
    return cloudinarySrc(image, { width: 1200 });
  }
  if (image.startsWith("/")) {
    return `https://www.thegivingcircle.in${image}`;
  }
  return image;
}

const INLINE_LINK_RE = /\[([^\]]+)\]\(([^)]+)\)/g;

function renderInlineLinks(text: string) {
  if (!text.includes("](")) return text;
  const parts: (string | React.ReactNode)[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(INLINE_LINK_RE)) {
    const start = match.index ?? 0;
    if (start > lastIndex) parts.push(text.slice(lastIndex, start));
    const [, label, href] = match;
    const isExternal = href.startsWith("http");
    parts.push(
      isExternal ? (
        <a
          key={`${start}-${href}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-circle underline underline-offset-2 transition-opacity hover:opacity-80"
        >
          {label}
        </a>
      ) : (
        <Link
          key={`${start}-${href}`}
          href={href}
          className="font-semibold text-circle underline underline-offset-2 transition-opacity hover:opacity-80"
        >
          {label}
        </Link>
      ),
    );
    lastIndex = start + match[0].length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) {
    return { title: "Article | The Giving Circle" };
  }

  const canonicalUrl = `https://www.thegivingcircle.in/blog/${slug}/`;
  const ogImageUrl = blogOgImageUrl(
    "image" in article ? article.image : undefined,
  );
  const metaTitle =
    "metaTitle" in article && typeof article.metaTitle === "string"
      ? article.metaTitle
      : `${article.title} | The Giving Circle`;
  const metaDescription =
    "metaDescription" in article && typeof article.metaDescription === "string"
      ? article.metaDescription
      : article.summary;
  const metaKeywords =
    "keywords" in article && typeof article.keywords === "string"
      ? article.keywords
      : undefined;

  return {
    title: metaTitle,
    description: metaDescription,
    ...(metaKeywords ? { keywords: metaKeywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName: "The Giving Circle",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt:
            (article as { imageAlt?: string; title: string }).imageAlt ||
            article.title,
        },
      ],
      type: "article",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [ogImageUrl],
    },
    robots:
      process.env.NEXT_PUBLIC_SITE_ENV === "staging"
        ? {
            index: false,
            follow: false,
            nocache: true,
            googleBot: {
              index: false,
              follow: false,
              noimageindex: true,
            },
          }
        : {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              "max-snippet": -1,
              "max-image-preview": "large",
            },
          },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) notFound();

  const related = BLOG_ARTICLES.filter((item) => item.id !== article.id).slice(
    0,
    3,
  );

  const canonicalUrl = `https://www.thegivingcircle.in/blog/${slug}/`;
  const ogImageUrl = blogOgImageUrl(
    "image" in article ? article.image : undefined,
  );
  const schemaDescription =
    "metaDescription" in article && typeof article.metaDescription === "string"
      ? article.metaDescription
      : article.summary;

  // Collect any FAQs for JSON-LD
  const allFaqs: { question: string; answer: string }[] = [];
  article.sections.forEach((sec) => {
    if ("faqs" in sec && Array.isArray(sec.faqs)) {
      allFaqs.push(...sec.faqs);
    }
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.thegivingcircle.in",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://www.thegivingcircle.in/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        headline: article.title,
        description: schemaDescription,
        url: canonicalUrl,
        image: ogImageUrl,
        dateModified: article.updated,
        publisher: {
          "@type": "Organization",
          name: "The Giving Circle",
          url: "https://www.thegivingcircle.in",
          logo: {
            "@type": "ImageObject",
            url: "https://res.cloudinary.com/dcdhhylin/image/upload/f_auto,q_auto,w_512/tgc/logo-mark",
          },
        },
        author: {
          "@type": "Organization",
          name: "author" in article && article.author ? article.author : "The Giving Circle Team",
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
      },
      ...(allFaqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: allFaqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  const hasImage = "image" in article && Boolean(article.image);
  const customRelatedLinks =
    "relatedLinks" in article && Array.isArray(article.relatedLinks)
      ? article.relatedLinks
      : null;

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="w-full bg-gray-100">
        <div className="tgc-page pt-8 pb-10 sm:pt-10 sm:pb-12 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 min-[90rem]:pt-[4rem] min-[90rem]:pb-[4.5rem]">
          <nav
            aria-label="Breadcrumb"
            className={`${SEGOE_UI_CLASS} flex flex-wrap items-center gap-2 text-[0.8125rem] font-normal leading-none tracking-normal text-subhead sm:text-[0.875rem]`}
          >
            <Link
              href="/"
              className="text-circle transition-opacity hover:opacity-80"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/blog"
              className="text-circle transition-opacity hover:opacity-80"
            >
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="min-w-0 break-words text-subhead">
              {article.title}
            </span>
          </nav>

          <FadeInSection className="mt-6 sm:mt-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span
                className={`${SEGOE_UI_CLASS} inline-flex items-center rounded-full bg-[rgba(2,147,140,0.12)] px-3 py-1.5 text-[0.75rem] font-bold leading-none tracking-normal text-circle sm:text-[0.8125rem]`}
              >
                {article.category}
              </span>
              {"author" in article && article.author ? (
                <>
                  <span
                    className={`${SEGOE_UI_CLASS} text-[0.75rem] font-medium leading-none tracking-normal text-heading sm:text-[0.8125rem]`}
                  >
                    {article.author}
                  </span>
                  <span aria-hidden className="text-[#4A5558]">
                    •
                  </span>
                </>
              ) : null}
              <span
                className={`${SEGOE_UI_CLASS} text-[0.75rem] font-normal leading-none tracking-normal text-subhead sm:text-[0.8125rem]`}
              >
                Last updated: {article.updated}
              </span>
            </div>

            <div
              className={
                hasImage
                  ? "mt-5 grid grid-cols-1 gap-8 min-[56.25rem]:mt-7 min-[56.25rem]:grid-cols-[1.15fr_1fr] min-[56.25rem]:items-center min-[56.25rem]:gap-8 lg:gap-10 min-[90rem]:gap-14"
                  : "mt-5"
              }
            >
              <div>
                <h1 className="max-w-[48rem] font-georgia text-[1.75rem] font-bold leading-[2.25rem] tracking-normal text-heading sm:text-[2.25rem] sm:leading-[2.75rem] md:text-[2.5rem] md:leading-[3rem] lg:text-[2.75rem] lg:leading-[3.5rem] min-[90rem]:text-[3rem] min-[90rem]:leading-[3.75rem]">
                  {article.title}
                </h1>
                <p
                  className={`${SEGOE_UI_CLASS} mt-4 max-w-[42rem] text-[0.9375rem] font-normal leading-6 tracking-normal text-subhead sm:mt-5 sm:text-[1.0625rem] sm:leading-7 md:text-[1.125rem] md:leading-8`}
                >
                  {article.summary}
                </p>
              </div>

              {hasImage ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1rem] border border-line shadow-[0_0.25rem_1.25rem_0_#0000000F] sm:rounded-[1.25rem]">
                  <CldImage
                    src={article.image as string}
                    alt={
                      "imageAlt" in article && typeof article.imageAlt === "string"
                        ? article.imageAlt
                        : (article as { title: string }).title
                    }
                    fill
                    priority
                    sizes="(max-width: 899px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              ) : null}
            </div>
          </FadeInSection>
        </div>
      </section>

      <section className="w-full bg-white">
        <div className="mx-auto w-full max-w-[56rem] px-4 pt-8 pb-10 sm:px-8 sm:pt-12 sm:pb-12 md:pt-14 md:pb-14 lg:pt-16 lg:pb-16 min-[90rem]:pt-[5rem] min-[90rem]:pb-[5rem]">
          {/* In This Article - placed directly above the main text */}
          <nav
            aria-label="Table of contents"
            className="mb-10 rounded-[1rem] border border-line bg-[#E8F5F3] p-6 sm:mb-12 sm:rounded-[1.25rem] sm:p-8"
          >
            <p
              className={`${SEGOE_UI_CLASS} text-[0.75rem] font-bold leading-none tracking-[0.08em] uppercase text-circle sm:text-[0.8125rem]`}
            >
              In This Article
            </p>
            <ol className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2 sm:gap-y-3">
              {article.sections.map((section, index) => {
                const sec = section as { id?: string; heading: string };
                const targetId =
                  sec.id ||
                  sec.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");

                return (
                  <li key={sec.heading}>
                    <a
                      href={`#${targetId}`}
                      className={`${SEGOE_UI_CLASS} text-[0.875rem] font-medium leading-5 tracking-normal text-subhead transition-colors hover:text-circle sm:text-[0.9375rem] sm:leading-6`}
                    >
                      {index + 1}. {sec.heading}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="min-w-0 w-full">
            {article.sections.map((section, index) => {
              const sec = section as { id?: string; heading: string };
              const cta =
                "cta" in section && section.cta
                  ? (section.cta as {
                      heading: string;
                      body: string;
                      primary: { label: string; href: string };
                      secondary?: { label: string; href: string };
                    })
                  : null;
              if (cta) {
                return (
                  <FadeInSection
                    key={section.heading || `cta-${index}`}
                    className="scroll-mt-28 border-b border-[#00000014] py-8 first:pt-0 last:border-b-0 last:pb-0 sm:py-10"
                  >
                    <div className="tgc-card bg-off-white px-6 py-8 text-center sm:px-10 sm:py-10">
                      <h2 className="font-georgia text-[1.375rem] font-bold leading-8 tracking-normal text-heading sm:text-[1.5rem] sm:leading-9 md:text-[1.75rem] md:leading-10">
                        {cta.heading}
                      </h2>
                      <p
                        className={`${SEGOE_UI_CLASS} mx-auto mt-3 max-w-[38rem] text-[0.9375rem] font-normal leading-6 tracking-normal text-subhead sm:text-[1rem] sm:leading-7`}
                      >
                        {cta.body}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                        <CtaButton
                          href={cta.primary.href}
                          className="h-12 px-6 text-[0.9375rem] sm:px-7"
                        >
                          {cta.primary.label}
                        </CtaButton>
                        {cta.secondary ? (
                          <CtaButton
                            href={cta.secondary.href}
                            variant="outline"
                            className="h-12 px-6 text-[0.9375rem] sm:px-7"
                          >
                            {cta.secondary.label}
                          </CtaButton>
                        ) : null}
                      </div>
                    </div>
                  </FadeInSection>
                );
              }
              const primaryId =
                sec.id ||
                sec.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
              const altId = sec.heading
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-");
              const sectionIndexId = `section-${index + 1}`;

              const list =
                "list" in section && Array.isArray(section.list)
                  ? section.list
                  : null;
              const links =
                "links" in section && Array.isArray(section.links)
                  ? (section.links as readonly { label: string; href: string }[])
                  : null;
              const subsections =
                "subsections" in section && Array.isArray(section.subsections)
                  ? section.subsections
                  : null;
              const faqs =
                "faqs" in section && Array.isArray(section.faqs)
                  ? (section.faqs as { question: string; answer: string }[])
                  : null;

              return (
                <FadeInSection
                  key={section.heading}
                  className="scroll-mt-28 border-b border-[#00000014] py-8 first:pt-0 last:border-b-0 last:pb-0 sm:py-10"
                >
                  {/* Invisible anchor helpers so both #section-1 and #who-this-guide-is-for work smoothly */}
                  <span id={primaryId} className="relative -top-28 block invisible" />
                  {altId !== primaryId ? (
                    <span id={altId} className="relative -top-28 block invisible" />
                  ) : null}
                  {sectionIndexId !== primaryId ? (
                    <span id={sectionIndexId} className="relative -top-28 block invisible" />
                  ) : null}

                  {section.heading ? (
                    <h2 className="font-georgia text-[1.375rem] font-bold leading-8 tracking-normal text-heading sm:text-[1.5rem] sm:leading-9 md:text-[1.75rem] md:leading-10">
                      {section.heading}
                    </h2>
                  ) : null}
                  {section.paragraphs.length > 0 ? (
                    <div className="mt-4 flex flex-col gap-4">
                      {section.paragraphs.map((para) => (
                        <p
                          key={para.slice(0, 48)}
                          className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-normal leading-6 tracking-normal text-subhead sm:text-[1rem] sm:leading-7 lg:text-[1.0625rem] lg:leading-8`}
                        >
                          {renderInlineLinks(para)}
                        </p>
                      ))}
                    </div>
                  ) : null}
                  {list ? (
                    <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5">
                      {list.map((item) => (
                        <li
                          key={item.slice(0, 48)}
                          className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-normal leading-6 tracking-normal text-subhead sm:text-[1rem] sm:leading-7`}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {links ? (
                    <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5">
                      {links.map((item) => (
                        <li
                          key={item.href}
                          className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-normal leading-6 tracking-normal text-subhead sm:text-[1rem] sm:leading-7`}
                        >
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-circle underline underline-offset-2 transition-opacity hover:opacity-80"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {subsections ? (
                    <div className="mt-6 flex flex-col gap-6">
                      {subsections.map((sub, subIndex) => {
                        const subHeading =
                          "subheading" in sub && typeof sub.subheading === "string"
                            ? sub.subheading
                            : "";
                        const subParas =
                          "paragraphs" in sub && Array.isArray(sub.paragraphs)
                            ? (sub.paragraphs as readonly string[])
                            : null;
                        const subList =
                          "list" in sub && Array.isArray(sub.list)
                            ? (sub.list as readonly string[])
                            : null;

                        return (
                          <div
                            key={subHeading || `subsection-${subIndex}`}
                            className={subHeading ? "mt-2" : "mt-4"}
                          >
                            {subHeading ? (
                              <h3 className="font-georgia text-[1.125rem] font-bold leading-7 text-heading sm:text-[1.25rem]">
                                {subHeading}
                              </h3>
                            ) : null}
                            {subParas && subParas.length > 0 ? (
                              <div
                                className={`flex flex-col gap-3 ${subHeading ? "mt-3" : ""}`}
                              >
                                {subParas.map((p) => (
                                  <p
                                    key={p.slice(0, 48)}
                                    className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-normal leading-6 tracking-normal text-subhead sm:text-[1rem] sm:leading-7`}
                                  >
                                    {p}
                                  </p>
                                ))}
                              </div>
                            ) : null}
                            {subList ? (
                              <ul
                                className={`flex list-disc flex-col gap-2 pl-5 ${subHeading || subParas?.length ? "mt-3" : ""}`}
                              >
                                {subList.map((item) => (
                                  <li
                                    key={item.slice(0, 48)}
                                    className={`${SEGOE_UI_CLASS} text-[0.9375rem] font-normal leading-6 tracking-normal text-subhead sm:text-[1rem] sm:leading-7`}
                                  >
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  ) : null}

                  {faqs && faqs.length > 0 ? (
                    <div className="mt-6">
                      <FaqsAccordion items={faqs} questionAs="h3" />
                    </div>
                  ) : null}
                </FadeInSection>
              );
            })}

            {/* Related Reading */}
            {customRelatedLinks && customRelatedLinks.length > 0 ? (
              <div className="mt-10 border-t border-[#00000014] pt-8 sm:mt-12 sm:pt-10">
                <p
                  className={`${SEGOE_UI_CLASS} text-[0.75rem] font-bold leading-none tracking-[0.08em] uppercase text-circle sm:text-[0.8125rem]`}
                >
                  Related Reading
                </p>
                <ul className="mt-5 flex flex-col gap-3.5">
                  {customRelatedLinks.map((item) => (
                    <li key={item.title}>
                      <Link
                        href={item.href}
                        className={`${SEGOE_UI_CLASS} inline-flex max-w-full min-w-0 items-start gap-2 text-[0.9375rem] font-semibold leading-snug tracking-normal text-circle transition-opacity hover:opacity-80 sm:text-[1rem]`}
                      >
                        <span className="min-w-0 flex-1 text-balance">{item.title}</span>
                        <CtaArrow />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : related.length > 0 ? (
              <div className="mt-10 border-t border-[#00000014] pt-8 sm:mt-12 sm:pt-10">
                <p
                  className={`${SEGOE_UI_CLASS} text-[0.75rem] font-bold leading-none tracking-[0.08em] uppercase text-circle sm:text-[0.8125rem]`}
                >
                  Related Reading
                </p>
                <ul className="mt-5 flex flex-col gap-4">
                  {related.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/blog/${item.id}`}
                        className={`${SEGOE_UI_CLASS} inline-flex max-w-full min-w-0 items-start gap-2 text-[1rem] font-semibold leading-snug tracking-normal text-circle transition-opacity hover:opacity-80 sm:text-[1.0625rem]`}
                      >
                        <span className="min-w-0 flex-1 text-balance">{item.title}</span>
                        <CtaArrow />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <PhotoCtaBand
        src={BLOG_CTA.src}
        mobileSrc={BLOG_CTA.mobileSrc}
        alt={BLOG_CTA.alt}
        title={BLOG_CTA.title}
        subtitle={BLOG_CTA.subtitle}
        ctaLabel={BLOG_CTA.ctaLabel}
        href={BLOG_CTA.href}
        objectPosition={BLOG_CTA.objectPosition}
        mobileObjectPosition={BLOG_CTA.mobileObjectPosition}
      />
    </>
  );
}

