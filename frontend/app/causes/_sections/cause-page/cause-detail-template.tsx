import MomentsSection from "@/app/(home)/_sections/moments-section";
import type { CausePageContent } from "@/constants/cause-page";
import CausePageAbout from "./about";
import CausePageAddon from "./addon";
import CausePageCtaExplore from "./cta-explore";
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
  const voicesEarly = Boolean(content.moments) && content.voices.items.length > 0;
  const voices =
    content.voices.items.length > 0 ? (
      <CausePageVoices
        content={content.voices}
        tone={howMuted ? "alternate" : voicesEarly ? "white" : "alternate"}
      />
    ) : null;

  return (
    <>
      <CausePageHero content={content.hero} />
      {content.addon ? (
        <CausePageAddon
          content={content.addon}
          tone={howMuted ? "white" : "alternate"}
        />
      ) : null}
      <CausePageAbout
        content={content.about}
        tone={howMuted ? "alternate" : "white"}
      />
      <CausePageTheory
        content={content.theory}
        tone={howMuted ? "white" : "alternate"}
      />
      <CausePageSupport
        content={content.support}
        tone={howMuted ? "alternate" : "white"}
      />
      {content.partnerAbout ? (
        <CausePagePartnerAbout
          content={content.partnerAbout}
          tone={howMuted ? "white" : "alternate"}
        />
      ) : null}
      <CausePageVetting
        content={content.vetting}
        tone={howMuted || !content.moments ? "alternate" : "white"}
      />
      {content.moments ? (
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
        tone={howMuted || !voicesEarly ? "white" : "alternate"}
      />
      {content.learn.videos.length > 0 ? (
        <CausePageLearn
          content={content.learn}
          tone={howMuted || !voicesEarly ? "alternate" : "white"}
        />
      ) : null}
      {howMuted ? null : (
        <CausePageHow content={content.how} tone="white" />
      )}
      {voicesEarly ? null : voices}
      <CausePageFaqs content={content.faqs} tone="white" />
      <CausePageCtaExplore
        cta={content.cta}
        explore={content.explore}
        tone="alternate"
      />
    </>
  );
}
