import MomentsSection from "@/app/(home)/_sections/moments-section";
import type { CausePageContent } from "@/constants/cause-page";
import CausePageAbout from "./about";
import CausePageAddon from "./addon";
import CausePageCtaExplore, { CausePageCtaBanner } from "./cta-explore";
import CausePageFaqs from "./faqs";
import CausePageHero from "./hero";
import CausePageHow from "./how";
import CausePageImpact from "./impact";
import CausePageLearn from "./learn";
import CausePagePartnerAbout from "./partner-about";
import CausePageSupport from "./support";
import CausePageTheory from "./theory";
import CausePageVetting from "./vetting";
import CausePageVoices from "./voices";

type CauseDetailTemplateProps = {
  content: CausePageContent;
};

/** Shared cause detail layout — hero through explore. Content is per-cause in constants. */
export default function CauseDetailTemplate({ content }: CauseDetailTemplateProps) {
  const howMuted = Boolean(content.how.muted);
  const hasVoices = content.voices.items.length > 0;
  const voicesEarly =
    hasVoices && Boolean(content.moments) && !content.voicesAfterImpact;
  const voicesAfterImpact = hasVoices && Boolean(content.voicesAfterImpact);
  const voicesLate = hasVoices && !voicesEarly && !voicesAfterImpact;
  /**
   * Pehli (voicesAfterImpact): Impact is alternate, Success Stories is white,
   * Moments is alternate, then CTA+FAQ share white.
   */
  const pehliBand = voicesAfterImpact;
  const momentsAfterVoices = Boolean(content.moments) && pehliBand;
  const firstBandTone = pehliBand ? "white" : howMuted ? "alternate" : "white";
  const secondBandTone = pehliBand ? "alternate" : howMuted ? "white" : "alternate";
  const voices = hasVoices ? (
    <CausePageVoices
      content={content.voices}
      tone={
        pehliBand
          ? "white"
          : howMuted
            ? "alternate"
            : voicesEarly
              ? "white"
              : "alternate"
      }
    />
  ) : null;

  return (
    <>
      <CausePageHero content={content.hero} />
      {content.addon ? (
        <CausePageAddon
          content={content.addon}
          tone={pehliBand ? "alternate" : howMuted ? "white" : "alternate"}
        />
      ) : null}
      {content.theoryBeforeAbout ? (
        <>
          <CausePageTheory content={content.theory} tone={firstBandTone} />
          <CausePageAbout content={content.about} tone={secondBandTone} />
        </>
      ) : (
        <>
          <CausePageAbout content={content.about} tone={firstBandTone} />
          <CausePageTheory content={content.theory} tone={secondBandTone} />
        </>
      )}
      {content.approach ? (
        <CausePageTheory
          content={content.approach}
          tone={pehliBand ? "white" : howMuted ? "alternate" : "white"}
        />
      ) : null}
      <CausePageSupport
        content={content.support}
        tone={pehliBand ? "white" : howMuted ? "alternate" : "white"}
      />
      {content.partnerAbout ? (
        <CausePagePartnerAbout
          content={content.partnerAbout}
          tone={pehliBand ? "alternate" : howMuted ? "white" : "alternate"}
        />
      ) : null}
      <CausePageVetting
        content={content.vetting}
        tone={
          pehliBand
            ? "white"
            : howMuted || !content.moments
              ? "alternate"
              : "white"
        }
      />
      {content.moments && !momentsAfterVoices ? (
        <MomentsSection
          id="special-moments"
          className={howMuted ? "bg-white" : "bg-alternate"}
          eyebrow={content.moments.eyebrow}
          title={content.moments.title}
          subtitle={content.moments.subtitle}
        />
      ) : null}
      {voicesEarly ? voices : null}
      <CausePageImpact
        content={content.impact}
        tone={
          pehliBand
            ? "alternate"
            : howMuted || !voicesEarly
              ? "white"
              : "alternate"
        }
      />
      {voicesAfterImpact ? voices : null}
      {content.moments && momentsAfterVoices ? (
        <MomentsSection
          id="special-moments"
          className="bg-alternate"
          eyebrow={content.moments.eyebrow}
          title={content.moments.title}
          subtitle={content.moments.subtitle}
        />
      ) : null}
      {content.ctaAfterVoices ? (
        <CausePageCtaBanner cta={content.cta} tone="white" />
      ) : null}
      {content.learn.videos.length > 0 ? (
        <CausePageLearn
          content={content.learn}
          tone={howMuted || !voicesEarly ? "alternate" : "white"}
        />
      ) : null}
      {howMuted ? null : (
        <CausePageHow content={content.how} tone="white" />
      )}
      {voicesLate ? voices : null}
      <CausePageFaqs content={content.faqs} tone="white" />
      <CausePageCtaExplore
        cta={content.cta}
        explore={content.explore}
        tone="alternate"
        showCta={!content.ctaAfterVoices}
      />
    </>
  );
}
