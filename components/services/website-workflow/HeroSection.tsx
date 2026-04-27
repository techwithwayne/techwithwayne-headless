import { PageButton } from "@/components/ui/PageButton";
import { PageSection } from "@/components/ui/PageSection";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

type HeroSectionProps = {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCtaText: string;
  primaryCtaUrl: string;
  secondaryCtaText: string;
  secondaryCtaUrl: string;
};

export function HeroSection({
  eyebrow,
  headline,
  subheadline,
  primaryCtaText,
  primaryCtaUrl,
  secondaryCtaText,
  secondaryCtaUrl,
}: HeroSectionProps) {
  return (
    <PageSection className="py-24 md:py-32">
      <SectionContainer>
        <SectionEyebrow className="mb-5">{eyebrow}</SectionEyebrow>

        <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-7xl">
          {headline}
        </h1>

        <p className="mt-8 max-w-2xl text-xl leading-8 text-[#4c4238]">
          {subheadline}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <PageButton href={primaryCtaUrl}>{primaryCtaText}</PageButton>

          <PageButton href={secondaryCtaUrl} variant="outline">
            {secondaryCtaText}
          </PageButton>
        </div>
      </SectionContainer>
    </PageSection>
  );
}
